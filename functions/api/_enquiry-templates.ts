/**
 * Shared edge-compatible validation, CRM-ready lead normalization,
 * and email template builders for Karnexus `/api/enquire`.
 * Used across Cloudflare Worker, Cloudflare Pages Functions, and Express dev server.
 */

import type { NormalizedLeadRecord } from './_crm-adapter';

export interface SupportMeta {
  ticketId?: string;
  moduleName?: string;
  odooVersion?: string;
  odooEdition?: string;
  hosting?: string;
  requestType?: string;
  orderRef?: string;
  subjectSummary?: string;
  traceback?: string;
}

export interface UtmMeta {
  source?: string;
  medium?: string;
  campaign?: string;
  term?: string;
  content?: string;
}

export interface EnquiryPayload {
  submissionType?: 'project_enquiry' | 'odoo_module_support';
  name?: string;
  email?: string;
  company?: string;
  country?: string;
  phone?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  description?: string;
  honeypot?: string;
  turnstileToken?: string;
  submittedAt?: string;
  sourcePage?: string;
  landingPage?: string;
  referrer?: string;
  utm?: UtmMeta;
  supportMeta?: SupportMeta;
}

export interface EmailMessage {
  subject: string;
  text: string;
  html: string;
}

export interface PreparedEnquiry {
  isModuleSupport: boolean;
  submittedAt: string;
  prospectEmail: string;
  prospectName: string;
  leadRecord: NormalizedLeadRecord;
  internalEmail: EmailMessage;
  acknowledgementEmail: EmailMessage;
}

export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function cleanSingleLine(val: unknown, maxLen = 200): string {
  if (typeof val !== 'string') return '';
  // Strip CR/LF control characters to prevent email header injection
  return val.replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

function cleanMultiLine(val: unknown, maxLen = 10000): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function validateAndPrepareEnquiry(
  payload: EnquiryPayload
): { ok: true; data: PreparedEnquiry } | { ok: false; error: string } {
  const honeypot = cleanSingleLine(payload.honeypot, 100);
  if (honeypot.length > 0) {
    return { ok: false, error: 'Invalid submission detected.' };
  }

  const name = cleanSingleLine(payload.name, 120);
  if (!name) {
    return { ok: false, error: 'Please provide your full name.' };
  }

  const email = cleanSingleLine(payload.email, 180);
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: 'Please provide a valid business email address.' };
  }

  const service = cleanSingleLine(payload.service, 160);
  if (!service) {
    return { ok: false, error: 'Please select a project type or service.' };
  }

  const description = cleanMultiLine(payload.description, 8000);
  if (description.length < 10) {
    return {
      ok: false,
      error: 'Please provide a brief description of your requirements (at least 10 characters).',
    };
  }

  const isModuleSupport =
    payload.submissionType === 'odoo_module_support' && Boolean(payload.supportMeta);

  const company = cleanSingleLine(payload.company, 140);
  const country = cleanSingleLine(payload.country, 100);
  const phone = cleanSingleLine(payload.phone, 60);
  const budget = cleanSingleLine(payload.budget, 80);
  const timeline = cleanSingleLine(payload.timeline, 80);

  if (!isModuleSupport) {
    if (!company) {
      return { ok: false, error: 'Please provide your company or organization name.' };
    }
    if (!country) {
      return { ok: false, error: 'Please provide your country.' };
    }
  }

  const submittedAt = new Date().toISOString();
  const sourcePage = cleanSingleLine(payload.sourcePage, 200) || '/contact';
  const landingPage = cleanSingleLine(payload.landingPage, 200) || '/';
  const referrer = cleanSingleLine(payload.referrer, 240) || 'Direct';

  const utm: Required<UtmMeta> = {
    source: cleanSingleLine(payload.utm?.source, 100),
    medium: cleanSingleLine(payload.utm?.medium, 100),
    campaign: cleanSingleLine(payload.utm?.campaign, 120),
    term: cleanSingleLine(payload.utm?.term, 100),
    content: cleanSingleLine(payload.utm?.content, 100),
  };

  const utmParts = [
    utm.source && `source=${utm.source}`,
    utm.medium && `medium=${utm.medium}`,
    utm.campaign && `campaign=${utm.campaign}`,
    utm.term && `term=${utm.term}`,
    utm.content && `content=${utm.content}`,
  ].filter(Boolean);
  const utmSummary = utmParts.length > 0 ? utmParts.join(' | ') : 'None';

  if (isModuleSupport && payload.supportMeta) {
    const meta = payload.supportMeta;
    const ticketId = cleanSingleLine(meta.ticketId, 40) || 'KNX-SUP';
    const moduleName = cleanSingleLine(meta.moduleName, 140) || service;
    const odooVersion = cleanSingleLine(meta.odooVersion, 40) || 'Not specified';
    const odooEdition = cleanSingleLine(meta.odooEdition, 40) || 'Not specified';
    const hosting = cleanSingleLine(meta.hosting, 80) || 'Not specified';
    const requestType = cleanSingleLine(meta.requestType, 80) || 'Module Support';
    const orderRef = cleanSingleLine(meta.orderRef, 80) || 'Not specified';
    const subjectSummary = cleanSingleLine(meta.subjectSummary, 160) || 'Module Support Query';
    const traceback = cleanMultiLine(meta.traceback, 12000);

    const internalEmail: EmailMessage = {
      subject: `[Odoo Support][${odooVersion}] ${moduleName} — ${requestType} (${ticketId})`,
      text: `
New Odoo Module Support Request - Karnexus
------------------------------------------
Ticket Reference: ${ticketId}
Request Type: ${requestType}
Module: ${moduleName}
Odoo Version: ${odooVersion}
Odoo Edition: ${odooEdition}
Hosting Environment: ${hosting}
Apps Store Order Ref: ${orderRef}

Customer Name: ${name}
Business Email: ${email}
Company: ${company || 'Not specified'}

Subject: ${subjectSummary}

Query Details:
${description}
${traceback ? `\nError Traceback / Server Log:\n${traceback}\n` : ''}
Submitted At: ${submittedAt}
`.trim(),
      html: `
      <div style="font-family: Arial, sans-serif; max-width: 640px; line-height: 1.6; color: #101B2D;">
        <h2 style="color: #176B87; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">Odoo Module Support Request (${escapeHtml(ticketId)})</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
          <tr><td style="padding: 8px; font-weight: bold; width: 170px;">Ticket Ref:</td><td style="padding: 8px; font-family: monospace;">${escapeHtml(ticketId)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Request Type:</td><td style="padding: 8px;">${escapeHtml(requestType)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Module:</td><td style="padding: 8px; font-family: monospace;">${escapeHtml(moduleName)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Odoo Version:</td><td style="padding: 8px;">Odoo ${escapeHtml(odooVersion)} (${escapeHtml(odooEdition)})</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Hosting:</td><td style="padding: 8px;">${escapeHtml(hosting)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Apps Order Ref:</td><td style="padding: 8px;">${escapeHtml(orderRef)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Customer Name:</td><td style="padding: 8px;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Business Email:</td><td style="padding: 8px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Company:</td><td style="padding: 8px;">${escapeHtml(company || 'Not specified')}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Subject:</td><td style="padding: 8px;"><strong>${escapeHtml(subjectSummary)}</strong></td></tr>
        </table>
        <h3 style="color: #101B2D; margin-top: 24px;">Query Details:</h3>
        <div style="background-color: #F4F7FA; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; white-space: pre-wrap;">${escapeHtml(description)}</div>
        ${
          traceback
            ? `<h3 style="color: #101B2D; margin-top: 24px;">Error Traceback / Server Log:</h3>
               <pre style="background-color: #101B2D; color: #f8fafc; border-radius: 6px; padding: 16px; overflow-x: auto; font-size: 12px; line-height: 1.5; white-space: pre-wrap;">${escapeHtml(traceback)}</pre>`
            : ''
        }
        <p style="margin-top: 20px; font-size: 12px; color: #64748B;">Submitted at ${escapeHtml(submittedAt)}</p>
      </div>`,
    };

    const acknowledgementEmail: EmailMessage = {
      subject: `Support Ticket Received (${ticketId}) – Karnexus`,
      text: `Hello ${name},

Thank you for contacting Karnexus Product Support. We have received your support ticket for ${moduleName} (Odoo ${odooVersion}).

Ticket Reference: ${ticketId}
Request Type: ${requestType}
Submitted At: ${submittedAt}

Our engineering team reviews support tickets directly and typically responds within 1 business day. If you need to add follow-up information, reply directly to this email or write to contact@karnexus.com referencing ${ticketId}.

Best regards,
Karnexus Engineering Team
https://karnexus.com`,
      html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; line-height: 1.6; color: #101B2D;">
        <h2 style="color: #101B2D; border-bottom: 2px solid #176B87; padding-bottom: 8px;">Karnexus Product Support — Ticket Received</h2>
        <p>Hello ${escapeHtml(name)},</p>
        <p>Thank you for reaching out. We have logged your support request for <strong>${escapeHtml(moduleName)}</strong> (Odoo ${escapeHtml(odooVersion)}).</p>
        <div style="background-color: #F4F7FA; border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; font-size: 13px; margin: 16px 0;">
          <div><strong>Ticket Reference:</strong> <span style="font-family: monospace;">${escapeHtml(ticketId)}</span></div>
          <div><strong>Request Type:</strong> ${escapeHtml(requestType)}</div>
          <div><strong>Submitted At:</strong> ${escapeHtml(submittedAt)}</div>
        </div>
        <p>Our engineering team typically responds within 1 business day. To share additional context, write to <a href="mailto:contact@karnexus.com" style="color: #176B87;">contact@karnexus.com</a> referencing your ticket ID.</p>
        <p style="margin-top: 24px; font-size: 13px; color: #475569;">Best regards,<br/><strong>Karnexus Engineering Team</strong></p>
      </div>`,
    };

    const leadRecord: NormalizedLeadRecord = {
      submissionType: 'odoo_module_support',
      submittedAt,
      contact: {
        name,
        email,
        company,
        country,
        phone,
      },
      project: {
        category: service,
        budget,
        timeline,
        description,
      },
      attribution: {
        sourcePage,
        landingPage,
        referrer,
        utm,
      },
      support: {
        ticketId,
        moduleName,
        odooVersion,
        odooEdition,
        hosting,
        requestType,
        orderRef,
        subjectSummary,
      },
    };

    return {
      ok: true,
      data: {
        isModuleSupport: true,
        submittedAt,
        prospectEmail: email,
        prospectName: name,
        leadRecord,
        internalEmail,
        acknowledgementEmail,
      },
    };
  }

  // Standard Project Enquiry (CRM-ready internal brief + prospect acknowledgement)
  const internalEmail: EmailMessage = {
    subject: `[Project Enquiry] ${service} – ${company} (${country})`,
    text: `
New Project Enquiry - Karnexus
------------------------------
Name: ${name}
Business Email: ${email}
Company: ${company}
Country: ${country}
Phone / WhatsApp: ${phone || 'Not provided'}
Project Type: ${service}
Budget Range: ${budget || 'Not specified'}
Expected Timeline: ${timeline || 'Not specified'}

Project Description:
${description}

Attribution & Lead Metadata:
- Source Page: ${sourcePage}
- Landing Page: ${landingPage}
- Referrer: ${referrer}
- UTM Parameters: ${utmSummary}
- Submitted At: ${submittedAt}
`.trim(),
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 640px; line-height: 1.6; color: #101B2D;">
      <h2 style="color: #176B87; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px;">New Project Enquiry — Karnexus</h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 14px;">
        <tr><td style="padding: 8px; font-weight: bold; width: 160px;">Name:</td><td style="padding: 8px;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Business Email:</td><td style="padding: 8px;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Company:</td><td style="padding: 8px;">${escapeHtml(company)}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Country:</td><td style="padding: 8px;">${escapeHtml(country)}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Phone / WhatsApp:</td><td style="padding: 8px;">${escapeHtml(phone || 'Not provided')}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Project Type:</td><td style="padding: 8px;"><strong>${escapeHtml(service)}</strong></td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Budget Range:</td><td style="padding: 8px;">${escapeHtml(budget || 'Not specified')}</td></tr>
        <tr><td style="padding: 8px; font-weight: bold;">Expected Timeline:</td><td style="padding: 8px;">${escapeHtml(timeline || 'Not specified')}</td></tr>
      </table>

      <h3 style="color: #101B2D; margin-top: 24px;">Project Description:</h3>
      <div style="background-color: #F4F7FA; border: 1px solid #e2e8f0; border-radius: 6px; padding: 16px; white-space: pre-wrap;">${escapeHtml(description)}</div>

      <h3 style="color: #101B2D; margin-top: 24px; font-size: 14px;">Attribution &amp; Metadata</h3>
      <table style="width: 100%; border-collapse: collapse; font-size: 12px; color: #475569; background-color: #F8FAFC; border: 1px solid #e2e8f0;">
        <tr><td style="padding: 6px 10px; font-weight: bold; width: 150px;">Source Page:</td><td style="padding: 6px 10px; font-family: monospace;">${escapeHtml(sourcePage)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Landing Page:</td><td style="padding: 6px 10px; font-family: monospace;">${escapeHtml(landingPage)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Referrer:</td><td style="padding: 6px 10px;">${escapeHtml(referrer)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">UTM Attribution:</td><td style="padding: 6px 10px; font-family: monospace;">${escapeHtml(utmSummary)}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold;">Submitted At:</td><td style="padding: 6px 10px; font-family: monospace;">${escapeHtml(submittedAt)}</td></tr>
      </table>
    </div>`,
  };

  const acknowledgementEmail: EmailMessage = {
    subject: `We received your project enquiry – Karnexus`,
    text: `Hello ${name},

Thank you for contacting Karnexus regarding ${service}.

We have received your project brief for ${company} (${country}) at ${submittedAt}. Our software and ERP engineering team reviews every enquiry directly and typically responds within 1 business day with clarifying questions or an initial consultation invitation.

If you would like to share additional documents or architectural notes before we reply, feel free to email contact@karnexus.com.

Best regards,
Karnexus Engineering Team
Engineering Business Systems. Building Connected Enterprises.
https://karnexus.com`,
    html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; line-height: 1.6; color: #101B2D;">
      <h2 style="color: #101B2D; border-bottom: 2px solid #176B87; padding-bottom: 8px;">Thank You for Contacting Karnexus</h2>
      <p>Hello ${escapeHtml(name)},</p>
      <p>We have received your project enquiry regarding <strong>${escapeHtml(service)}</strong> for <strong>${escapeHtml(company)}</strong>.</p>
      <div style="background-color: #F4F7FA; border: 1px solid #e2e8f0; border-radius: 6px; padding: 14px; font-size: 13px; margin: 16px 0;">
        <div><strong>Project Type:</strong> ${escapeHtml(service)}</div>
        <div><strong>Company:</strong> ${escapeHtml(company)} (${escapeHtml(country)})</div>
        <div><strong>Received At:</strong> ${escapeHtml(submittedAt)}</div>
      </div>
      <p>Our engineering team reviews every brief directly and typically responds within 1 business day with clarifying questions or a consultation invitation.</p>
      <p>If you wish to share additional context, reach us anytime at <a href="mailto:contact@karnexus.com" style="color: #176B87;">contact@karnexus.com</a>.</p>
      <p style="margin-top: 24px; font-size: 13px; color: #475569;">Best regards,<br/><strong>Karnexus Engineering Team</strong><br/><span style="color: #64748B;">Engineering Business Systems. Building Connected Enterprises.</span></p>
    </div>`,
  };

  const leadRecord: NormalizedLeadRecord = {
    submissionType: 'project_enquiry',
    submittedAt,
    contact: {
      name,
      email,
      company,
      country,
      phone,
    },
    project: {
      category: service,
      budget,
      timeline,
      description,
    },
    attribution: {
      sourcePage,
      landingPage,
      referrer,
      utm,
    },
  };

  return {
    ok: true,
    data: {
      isModuleSupport: false,
      submittedAt,
      prospectEmail: email,
      prospectName: name,
      leadRecord,
      internalEmail,
      acknowledgementEmail,
    },
  };
}
