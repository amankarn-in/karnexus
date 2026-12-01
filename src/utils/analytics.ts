/**
 * Provider-agnostic conversion analytics bridge for Karnexus.
 * Supports GA4 (`window.gtag`), Google Tag Manager (`window.dataLayer`),
 * and optional env-gated GA4 initialization (`VITE_GA_MEASUREMENT_ID`).
 *
 * Strictly non-PII: never transmit email addresses, names, phone numbers,
 * or free-text descriptions into analytics payloads.
 */

import { hasAnalyticsConsent } from './consent';

export type ConversionEventName =
  | 'project_form_start'
  | 'project_form_submit'
  | 'service_cta_click'
  | 'product_demo_request'
  | 'case_study_view'
  | 'resource_download'
  | 'contact_email_click'
  | 'contact_whatsapp_click';

export interface AnalyticsEventParams {
  category?: string;
  country?: string;
  source_page?: string;
  destination?: string;
  cta_label?: string;
  product_slug?: string;
  blueprint_id?: string;
  resource_slug?: string;
  form_type?: 'project_enquiry' | 'odoo_module_support';
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  acknowledgement_sent?: boolean;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
    __knxAnalyticsBootstrapped?: boolean;
  }
}

function getMeasurementId(): string {
  const raw = (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '';
  const trimmed = raw.trim();
  // Validate standard GA4 Measurement ID format (G-XXXXXXXXXX) before injecting script
  return /^G-[A-Z0-9]{6,16}$/i.test(trimmed) ? trimmed : '';
}

export function initAnalytics(): boolean {
  if (typeof window === 'undefined') return false;
  // Strictly enforce EU/GDPR opt-in consent before loading third-party analytics
  if (!hasAnalyticsConsent()) return false;
  if (window.__knxAnalyticsBootstrapped) return true;

  window.__knxAnalyticsBootstrapped = true;
  window.dataLayer = window.dataLayer || [];

  const measurementId = getMeasurementId();
  if (!measurementId) return true;

  if (typeof window.gtag !== 'function') {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
  }

  // Load gtag.js lazily only after explicit consent AND explicit VITE_GA_MEASUREMENT_ID config
  if (!document.querySelector(`script[data-knx-ga="${measurementId}"]`)) {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    script.setAttribute('data-knx-ga', measurementId);
    document.head.appendChild(script);
  }

  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    send_page_view: false,
    anonymize_ip: true,
  });

  return true;
}

function cleanParams(params: AnalyticsEventParams): Record<string, string | boolean> {
  const cleaned: Record<string, string | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      cleaned[key] = value;
    }
  }
  return cleaned;
}

export function trackPageView(pathname: string, title: string): void {
  if (typeof window === 'undefined') return;
  if (!initAnalytics()) return;

  const payload = {
    page_path: pathname,
    page_title: title,
    page_location: window.location.href,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: 'page_view', ...payload });

  if (typeof window.gtag === 'function') {
    window.gtag('event', 'page_view', payload);
  }
}

export function trackEvent(
  eventName: ConversionEventName,
  params: AnalyticsEventParams = {}
): void {
  if (typeof window === 'undefined') return;
  if (!initAnalytics()) return;

  const safeParams = cleanParams(params);

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...safeParams,
  });

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, safeParams);
  }
}
