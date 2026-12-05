import React, { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../config/site';
import { PROJECT_ENQUIRY_CATEGORIES } from '../config/services';
import { MODULE_SUPPORT_ENABLED, PRODUCTS_ENABLED } from '../config/featureFlags';
import { Link, useRouter } from '../context/RouterContext';
import { getAttribution } from '../utils/attribution';
import { trackEvent } from '../utils/analytics';
import { TurnstileWidget, isTurnstileConfigured } from './TurnstileWidget';
import {
  clearScopeBrief,
  loadScopeBrief,
  StoredScopeBrief,
} from '../config/scopeEstimator';
import {
  clearTcoBrief,
  formatUsd,
  loadTcoBrief,
  StoredTcoBrief,
} from '../config/erpTcoCalculator';
import { Send, CheckCircle2, AlertCircle, Mail, Clock, ShieldCheck, ArrowRight, Compass, Calculator, LifeBuoy, X } from 'lucide-react';

interface FormState {
  name: string;
  email: string;
  company: string;
  country: string;
  phone: string;
  service: string;
  description: string;
  budget: string;
  timeline: string;
  honeypot: string;
}

interface SubmittedSummary extends FormState {
  submittedAt: string;
  acknowledgementSent?: boolean;
}

const COMMON_COUNTRIES = [
  'India',
  'United Arab Emirates',
  'Saudi Arabia',
  'Qatar',
  'Oman',
  'Kuwait',
  'United Kingdom',
  'Germany',
  'Netherlands',
  'France',
  'Switzerland',
  'United States',
  'Canada',
  'Singapore',
  'Australia',
];

const initialFormState: FormState = {
  name: '',
  email: '',
  company: '',
  country: '',
  phone: '',
  service: '',
  description: '',
  budget: '',
  timeline: '',
  honeypot: '',
};

function mapIncomingCategory(categoryParam: string | null, serviceParam: string | null, productParam: string | null): string {
  if (productParam) {
    return PRODUCTS_ENABLED
      ? 'Technology Product Enquiry'
      : MODULE_SUPPORT_ENABLED
        ? 'Odoo Store Module Support / Enquiry'
        : 'System Integration';
  }

  const raw = (categoryParam || serviceParam || '').trim();
  if (!raw) return '';

  const exact = PROJECT_ENQUIRY_CATEGORIES.find(
    (cat) => cat.toLowerCase() === raw.toLowerCase()
  );
  if (exact) return exact;

  const lower = raw.toLowerCase();
  if (MODULE_SUPPORT_ENABLED && (lower.includes('module') || lower.includes('support'))) {
    return 'Odoo Store Module Support / Enquiry';
  }
  if (lower.includes('erp')) return 'Enterprise Software / ERP';
  if (lower.includes('odoo')) return 'Odoo Development';
  if (lower.includes('saas') || lower.includes('web')) return 'Web Application / SaaS';
  if (lower.includes('python') || lower.includes('django') || lower.includes('fastapi') || lower.includes('backend')) {
    return 'Backend / API Development';
  }
  if (lower.includes('integrat') || lower.includes('api') || lower.includes('connector')) {
    return 'System Integration';
  }
  if (lower.includes('cloud') || lower.includes('devops') || lower.includes('docker')) {
    return 'Cloud / DevOps';
  }
  if (lower.includes('automat') || lower.includes('workflow')) return 'Business Automation';
  if (lower.includes('team') || lower.includes('partner')) return 'Dedicated Development Team';
  if (lower.includes('custom')) return 'Custom Software';
  return 'Other';
}

export const EnquiryForm: React.FC = () => {
  const { currentSearch, currentPath } = useRouter();
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedData, setSubmittedData] = useState<SubmittedSummary | null>(null);
  const [attachedBrief, setAttachedBrief] = useState<StoredScopeBrief | null>(null);
  const [attachedTcoBrief, setAttachedTcoBrief] = useState<StoredTcoBrief | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileReset, setTurnstileReset] = useState<number>(0);
  const hasTrackedStartRef = useRef<boolean>(false);

  useEffect(() => {
    const params = new URLSearchParams(currentSearch || window.location.search);
    const categoryParam = params.get('category');
    const serviceParam = params.get('service');
    const productParam = params.get('product');
    const intentParam = params.get('intent');
    const timelineParam = params.get('timeline');
    const sourceParam = params.get('source');
    const countryParam = params.get('country')?.replace(/[\r\n]+/g, ' ').trim().slice(0, 80) || '';

    const storedBrief = sourceParam === 'scope-estimator' ? loadScopeBrief() : null;
    if (storedBrief) {
      setAttachedBrief(storedBrief);
    }

    const storedTco = sourceParam === 'tco-calculator' ? loadTcoBrief() : null;
    if (storedTco) {
      setAttachedTcoBrief(storedTco);
    }

    const mappedCategory = mapIncomingCategory(
      categoryParam || storedBrief?.enquiryCategory || storedTco?.enquiryCategory || null,
      serviceParam,
      productParam
    );

    if (
      mappedCategory ||
      productParam ||
      intentParam ||
      timelineParam ||
      countryParam ||
      storedBrief ||
      storedTco
    ) {
      setFormData((prev) => ({
        ...prev,
        country: prev.country || countryParam,
        service: mappedCategory || prev.service,
        timeline: timelineParam || storedBrief?.enquiryTimelineValue || prev.timeline,
        description:
          storedBrief && !prev.description
            ? storedBrief.summaryText
            : storedTco && !prev.description
              ? storedTco.summaryText
              : productParam && !prev.description
                ? `Product Inquiry / Early Access Request: ${productParam}\n\nTarget Odoo version & operational requirements:\n`
                : intentParam === 'partnership' && !prev.description
                  ? `Engineering Partnership Inquiry\n\nTarget tech stack, team model, and engagement timeline:\n`
                  : intentParam === 'architecture-walkthrough' && !prev.description
                    ? `Architecture Walkthrough Request\n\nRelevant system domain and operational goals:\n`
                    : prev.description,
      }));
    }
  }, [currentSearch]);

  const handleClearAttachedBrief = () => {
    clearScopeBrief();
    setAttachedBrief(null);
    setFormData((prev) => ({
      ...prev,
      description: prev.description.startsWith('[Karnexus Scope Estimator Summary]')
        ? ''
        : prev.description,
    }));
  };

  const handleClearAttachedTcoBrief = () => {
    clearTcoBrief();
    setAttachedTcoBrief(null);
    setFormData((prev) => ({
      ...prev,
      description: prev.description.startsWith('[Karnexus 3-Year ERP TCO Model]')
        ? ''
        : prev.description,
    }));
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    if (!hasTrackedStartRef.current && name !== 'honeypot') {
      hasTrackedStartRef.current = true;
      trackEvent('project_form_start', {
        form_type: 'project_enquiry',
        source_page: currentPath,
        category: formData.service || undefined,
      });
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid business email address.');
      return;
    }

    if (!formData.company.trim()) {
      setStatus('error');
      setErrorMessage('Please enter your company or organization name.');
      return;
    }

    if (!formData.country.trim()) {
      setStatus('error');
      setErrorMessage('Please enter or select your country.');
      return;
    }

    if (!formData.service) {
      setStatus('error');
      setErrorMessage('Please select a project type.');
      return;
    }

    if (!formData.description.trim() || formData.description.trim().length < 10) {
      setStatus('error');
      setErrorMessage('Please describe your project requirements (at least 10 characters).');
      return;
    }

    if (formData.honeypot) {
      return;
    }

    if (isTurnstileConfigured() && !turnstileToken) {
      setStatus('error');
      setErrorMessage('Please complete the human verification challenge before submitting.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    const attribution = getAttribution(currentPath);
    const submittedAt = new Date().toISOString();

    try {
      const apiBase = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || '';
      const endpoint = `${apiBase}/api/leads`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          submissionType: 'project_enquiry',
          name: formData.name.trim(),
          email: formData.email.trim(),
          company: formData.company.trim(),
          country: formData.country.trim(),
          phone: formData.phone.trim(),
          service: formData.service,
          budget: formData.budget,
          timeline: formData.timeline,
          description: formData.description.trim(),
          honeypot: formData.honeypot,
          turnstileToken: turnstileToken || undefined,
          submittedAt,
          sourcePage: attribution.sourcePage,
          landingPage: attribution.landingPage,
          referrer: attribution.referrer,
          utm: attribution.utm,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success) {
        // Count conversion strictly after backend acceptance (non-PII fields only)
        trackEvent('project_form_submit', {
          form_type: 'project_enquiry',
          category: formData.service,
          country: formData.country.trim(),
          source_page: attribution.sourcePage,
          utm_source: attribution.utm.source || undefined,
          utm_medium: attribution.utm.medium || undefined,
          utm_campaign: attribution.utm.campaign || undefined,
          acknowledgement_sent: Boolean(result.acknowledgementSent),
        });

        setSubmittedData({
          ...formData,
          submittedAt: result.submittedAt || submittedAt,
          acknowledgementSent: Boolean(result.acknowledgementSent),
        });
        setStatus('success');
        setFormData(initialFormState);
        setAttachedBrief(null);
        setAttachedTcoBrief(null);
        clearScopeBrief();
        clearTcoBrief();
        setTurnstileToken('');
        hasTrackedStartRef.current = false;
      } else if (response.status === 503 || result.configured === false) {
        setStatus('unconfigured');
        setTurnstileReset((n) => n + 1);
        setErrorMessage(
          result.error ||
            'Online enquiry dispatch is not currently configured on this server environment. Please contact us directly via email.'
        );
      } else {
        setStatus('error');
        setTurnstileReset((n) => n + 1);
        setErrorMessage(
          result.error || 'Unable to submit your enquiry at this moment. Please email us directly.'
        );
      }
    } catch (err: unknown) {
      console.error('Submission request failed:', err);
      setStatus('unconfigured');
      setTurnstileReset((n) => n + 1);
      setErrorMessage(
        'Online submission service is currently unreachable. Please send your project details directly via email.'
      );
    }
  };

  const generateMailtoUrl = () => {
    const attribution = getAttribution(currentPath);
    const subject = encodeURIComponent(
      `Project Enquiry: ${formData.service || 'Software Engineering'} - ${formData.name || 'New Client'} (${formData.company || 'Company'})`
    );
    const body = encodeURIComponent(
      `Hello Karnexus Team,\n\nI would like to discuss a project.\n\n` +
        `Name: ${formData.name}\n` +
        `Business Email: ${formData.email}\n` +
        `Company: ${formData.company || 'N/A'}\n` +
        `Country: ${formData.country || 'N/A'}\n` +
        `Phone / WhatsApp: ${formData.phone || 'N/A'}\n` +
        `Project Type: ${formData.service || 'N/A'}\n` +
        `Budget Range: ${formData.budget || 'N/A'}\n` +
        `Expected Timeline: ${formData.timeline || 'N/A'}\n` +
        `Source Page: ${attribution.sourcePage}\n\n` +
        `Project Description:\n${formData.description}\n\n` +
        `Best regards,\n${formData.name}`
    );
    return `mailto:${siteConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
      {/* Success State */}
      {status === 'success' && submittedData && (
        <div className="space-y-6 text-left py-4 animate-fade-in" role="status" aria-live="polite">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 shrink-0" />
            <div>
              <h3 className="font-display text-xl font-bold text-[#101B2D]">Enquiry Received</h3>
              <p className="text-sm text-slate-600">
                Thank you, {submittedData.name}. Your project brief has been received by the Karnexus engineering team.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F4F7FA] p-5 space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <span className="font-semibold text-[#101B2D]">Submission Summary</span>
              <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                {new Date(submittedData.submittedAt).toUTCString()}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <span className="text-slate-500">Project Type: </span>
                <span className="font-medium text-[#101B2D]">{submittedData.service}</span>
              </div>
              <div>
                <span className="text-slate-500">Business Email: </span>
                <span className="font-medium text-[#101B2D]">{submittedData.email}</span>
              </div>
              <div>
                <span className="text-slate-500">Company: </span>
                <span className="font-medium text-[#101B2D]">{submittedData.company}</span>
              </div>
              <div>
                <span className="text-slate-500">Country: </span>
                <span className="font-medium text-[#101B2D]">{submittedData.country}</span>
              </div>
              {submittedData.timeline && (
                <div>
                  <span className="text-slate-500">Expected Timeline: </span>
                  <span className="font-medium text-[#101B2D]">{submittedData.timeline}</span>
                </div>
              )}
              {submittedData.budget && (
                <div>
                  <span className="text-slate-500">Budget Range: </span>
                  <span className="font-medium text-[#101B2D]">{submittedData.budget}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-lg border border-[#176B87]/20 bg-[#176B87]/[0.06] p-4 text-xs text-[#101B2D] leading-relaxed">
            <Clock className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Next steps:</span>{' '}
              {submittedData.acknowledgementSent
                ? `We have sent an email acknowledgement to ${submittedData.email}. `
                : ''}
              Our engineering team will review your requirements and respond within 1 business day
              with clarifying questions or a consultation invitation.
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            Submit Another Enquiry
          </button>
        </div>
      )}

      {/* Unconfigured Fallback State */}
      {status === 'unconfigured' && (
        <div
          className="mb-6 rounded-xl border border-amber-200 bg-amber-50/90 p-5 text-amber-950 animate-fade-in"
          role="alert"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-3">
              <div>
                <h4 className="font-bold text-[#101B2D]">Online Submission Gateway Notice</h4>
                <p className="mt-1 text-xs text-slate-700 leading-relaxed">{errorMessage}</p>
              </div>

              <div className="rounded-lg bg-white/80 border border-amber-200/60 p-3 text-xs text-slate-800">
                <span className="font-semibold block mb-1">Send Directly via Email:</span>
                We have preserved your entered details. Click below to open your email client
                pre-filled with your brief:
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={generateMailtoUrl()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#101B2D] px-4 py-2 text-xs font-semibold text-white shadow hover:bg-[#176B87] transition"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send via Email Client ({siteConfig.contact.email})</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  Back to Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* General Error State */}
      {status === 'error' && errorMessage && (
        <div
          className="mb-6 flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900 animate-fade-in"
          role="alert"
        >
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold">Please check your submission: </span>
            {errorMessage}
          </div>
        </div>
      )}

      {/* Form */}
      {status !== 'success' && (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {attachedBrief && (
            <div className="rounded-xl border border-[#176B87]/30 bg-[#176B87]/[0.05] p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs text-[#101B2D]">
                <Compass className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold">
                    Scope Estimator Brief Attached · {attachedBrief.recommendedTrack}
                  </div>
                  <p className="text-slate-600">
                    Your architecture selections and indicative window (
                    {attachedBrief.indicativeDuration}) have been pre-filled below. Feel free to
                    edit or add details before sending.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClearAttachedBrief}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-white hover:text-[#101B2D] transition whitespace-nowrap shrink-0"
                aria-label="Clear attached scope brief"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}

          {attachedTcoBrief && (
            <div className="rounded-xl border border-[#176B87]/30 bg-[#176B87]/[0.05] p-4 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs text-[#101B2D]">
                <Calculator className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <div className="font-semibold">
                    3-Year ERP TCO Model Attached · {attachedTcoBrief.recommendedLabel}
                  </div>
                  <p className="text-slate-600 tabular-nums">
                    {attachedTcoBrief.initialUsers} → {attachedTcoBrief.year3Users} users (3-yr
                    indicative benchmark {formatUsd(attachedTcoBrief.threeYearRecommendedUsd)})
                    pre-filled below.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClearAttachedTcoBrief}
                className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-slate-500 hover:bg-white hover:text-[#101B2D] transition whitespace-nowrap shrink-0"
                aria-label="Clear attached TCO model"
              >
                <X className="h-3.5 w-3.5" />
                <span>Clear</span>
              </button>
            </div>
          )}

          {/* Honeypot */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="website_honeypot">Leave this blank</label>
            <input
              type="text"
              id="website_honeypot"
              name="honeypot"
              tabIndex={-1}
              autoComplete="off"
              value={formData.honeypot}
              onChange={handleChange}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                aria-required="true"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Priya Sharma"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Business Email <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                aria-required="true"
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. priya@company.com"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="company"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Company <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="company"
                name="company"
                required
                aria-required="true"
                value={formData.company}
                onChange={handleChange}
                placeholder="e.g. Apex Manufacturing Ltd"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
            </div>

            <div>
              <label
                htmlFor="country"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Country <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                id="country"
                name="country"
                list="karnexus-countries-list"
                required
                aria-required="true"
                value={formData.country}
                onChange={handleChange}
                placeholder="e.g. India, UAE, UK, Germany, USA"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
              <datalist id="karnexus-countries-list">
                {COMMON_COUNTRIES.map((country) => (
                  <option key={country} value={country} />
                ))}
              </datalist>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="service"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Project Type <span className="text-rose-500">*</span>
              </label>
              <select
                id="service"
                name="service"
                required
                aria-required="true"
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              >
                <option value="">Select a project category...</option>
                {PROJECT_ENQUIRY_CATEGORIES.filter((category) => {
                  if (!PRODUCTS_ENABLED && category === 'Technology Product Enquiry') return false;
                  if (!MODULE_SUPPORT_ENABLED && category === 'Odoo Store Module Support / Enquiry') {
                    return false;
                  }
                  return true;
                }).map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Phone / WhatsApp{' '}
                <span className="text-slate-400 font-normal lowercase">(optional)</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="e.g. +971 50 123 4567"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              />
            </div>
          </div>

          {MODULE_SUPPORT_ENABLED &&
            formData.service === 'Odoo Store Module Support / Enquiry' && (
              <div className="rounded-xl border border-[#176B87]/30 bg-[#176B87]/[0.05] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#101B2D]">
                <div className="flex items-start gap-2.5">
                  <LifeBuoy className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-slate-700 leading-relaxed">
                    <strong className="text-[#101B2D]">Reporting a module issue or traceback?</strong>{' '}
                    You can submit your enquiry right here, or use our dedicated Odoo Module Support
                    form for Odoo version, order reference, and traceback fields.
                  </p>
                </div>
                <Link
                  href="/odoo-module-support"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#101B2D] px-3.5 py-2 font-semibold text-white hover:bg-[#176B87] transition whitespace-nowrap shrink-0 self-start sm:self-auto"
                >
                  <span>Odoo Module Support</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="budget"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Budget Range{' '}
                <span className="text-slate-400 font-normal lowercase">(optional)</span>
              </label>
              <select
                id="budget"
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              >
                <option value="">Select an approximate range (USD)...</option>
                <option value="Under $5,000">Under $5,000</option>
                <option value="$5,000 – $15,000">$5,000 – $15,000</option>
                <option value="$15,000 – $40,000">$15,000 – $40,000</option>
                <option value="$40,000+">$40,000+</option>
                <option value="Monthly Engineering Partnership">
                  Monthly Engineering Partnership
                </option>
                <option value="To be discussed / Exploratory">To be discussed / Exploratory</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="timeline"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Expected Timeline{' '}
                <span className="text-slate-400 font-normal lowercase">(optional)</span>
              </label>
              <select
                id="timeline"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
              >
                <option value="">Select target start or delivery window...</option>
                <option value="Immediate / Urgent">Immediate / Urgent</option>
                <option value="Within 2-4 weeks">Within 2–4 weeks</option>
                <option value="1-3 months">1–3 months</option>
                <option value="3-6 months">3–6 months</option>
                <option value="Planning / Exploratory">Planning / Exploratory</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="description"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Project Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              rows={4}
              required
              aria-required="true"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe your operational goals, existing software/ERP stack, target integrations, or product requirements..."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#101B2D] shadow-xs transition placeholder:text-slate-400 focus:border-[#176B87] focus:outline-none focus:ring-2 focus:ring-[#176B87]/20"
            />
            <span className="mt-1 block text-xs text-slate-500">
              Helpful details: existing ERP/Odoo version, third-party CRMs or payment gateways, or
              target hosting setup.
            </span>
          </div>

          <TurnstileWidget
            onTokenChange={setTurnstileToken}
            resetSignal={turnstileReset}
            theme="light"
          />

          <div className="flex items-start gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-[#176B87] shrink-0 mt-0.5" />
            <span>
              Your enquiry goes directly to the Karnexus engineering team and triggers an automated
              email acknowledgement. We never share your contact details with third parties.
            </span>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#176B87] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#12546B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B87] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitting' ? (
                <>
                  <svg className="h-4 w-4 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v8H4z"
                    />
                  </svg>
                  <span>Submitting Project Enquiry...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Project Enquiry</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
