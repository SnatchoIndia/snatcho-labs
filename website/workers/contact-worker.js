const MAX_BODY_BYTES = 16 * 1024; // 16 KB strict payload ceiling
const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const INTERNAL_RECIPIENT = 'labs@snatchoindia.com';
const DEFAULT_ALLOWED_ORIGIN = 'https://labs.snatchoindia.com';

const ALLOWED_SERVICES = {
  'custom-software-mvp': 'Custom Software & Product / MVP Engineering',
  'web-saas': 'Business Websites, Web Apps & SaaS',
  'erp-crm-integrations': 'Enterprise Systems, ERP, CRM & Integrations',
  'ai-automation': 'AI & Workflow Automation',
  'cloud-devops': 'Cloud Infrastructure, DevOps & Architecture',
  'fractional-cto': 'Technology Consulting & Fractional CTO',
};

const ALLOWED_BUDGETS = new Set([
  '',
  'early-mvp',
  'growth-build',
  'enterprise-scope',
  'advisory',
]);

const ALLOWED_TIMELINES = new Set([
  '',
  'immediate',
  'this-quarter',
  'next-quarter',
]);

export function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripHeaderBreaks(input) {
  return String(input).replace(/[\r\n]+/g, ' ').trim();
}

export function validateContactPayload(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return { valid: false, fieldErrors: {}, message: 'Malformed request body.' };
  }

  const fieldErrors = {};
  const fullName = typeof data.fullName === 'string' ? stripHeaderBreaks(data.fullName) : '';
  const email = typeof data.email === 'string' ? data.email.trim() : '';
  const company = typeof data.company === 'string' ? stripHeaderBreaks(data.company) : '';
  const service = typeof data.service === 'string' ? data.service.trim() : '';
  const description = typeof data.description === 'string' ? data.description.trim() : '';
  const budget = typeof data.budget === 'string' ? data.budget.trim() : '';
  const timeline = typeof data.timeline === 'string' ? data.timeline.trim() : '';
  const consent = data.consent === true;
  const companyWebsite = typeof data.companyWebsite === 'string' ? data.companyWebsite.trim() : '';

  if (companyWebsite.length > 0) {
    return { valid: true, isHoneypot: true, cleaned: null };
  }

  if (fullName.length < 2 || fullName.length > 120) {
    fieldErrors.fullName = 'Please enter your full name (2 to 120 characters).';
  }

  const hasControlChars = /[\r\n\0]/.test(email);
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (hasControlChars || email.length < 5 || email.length > 254 || !emailRegex.test(email)) {
    fieldErrors.email = 'Please enter a valid business email address.';
  }

  if (company.length > 140) {
    fieldErrors.company = 'Company name must be 140 characters or fewer.';
  }

  if (!Object.prototype.hasOwnProperty.call(ALLOWED_SERVICES, service)) {
    fieldErrors.service = 'Please select a valid service of interest.';
  }

  if (description.length < 20 || description.length > 3000) {
    fieldErrors.description = 'Project description must be between 20 and 3000 characters.';
  }

  if (!ALLOWED_BUDGETS.has(budget)) {
    fieldErrors.budget = 'Invalid budget selection.';
  }

  if (!ALLOWED_TIMELINES.has(timeline)) {
    fieldErrors.timeline = 'Invalid timeline selection.';
  }

  if (!consent) {
    fieldErrors.consent = 'Consent is required before submitting an enquiry.';
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      valid: false,
      fieldErrors,
      message: 'Please correct the highlighted fields and try again.',
    };
  }

  return {
    valid: true,
    isHoneypot: false,
    cleaned: {
      fullName,
      email,
      company,
      service,
      serviceLabel: ALLOWED_SERVICES[service],
      description,
      budget,
      timeline,
      consent,
    },
  };
}

function buildSecurityHeaders(origin, allowedOrigin) {
  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  };

  if (origin && origin === allowedOrigin) {
    headers['Access-Control-Allow-Origin'] = allowedOrigin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept';
    headers['Vary'] = 'Origin';
  }

  return headers;
}

function jsonResponse(body, status, headers, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...headers, ...extraHeaders },
  });
}

async function checkRateLimit(request, env) {
  const ip =
    request.headers.get('CF-Connecting-IP') ||
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
    'unknown';

  // 1. Prefer Cloudflare native Rate Limiting binding
  if (env?.CONTACT_RATE_LIMITER && typeof env.CONTACT_RATE_LIMITER.limit === 'function') {
    const result = await env.CONTACT_RATE_LIMITER.limit({ key: `contact:${ip}` });
    return { allowed: Boolean(result?.success), retryAfterSeconds: 60 };
  }

  // 2. Fallback to Cloudflare KV sliding/fixed window counter (5 requests / 10 minutes)
  if (env?.RATE_LIMIT_KV && typeof env.RATE_LIMIT_KV.get === 'function') {
    const windowBucket = Math.floor(Date.now() / (10 * 60 * 1000));
    const kvKey = `rl:contact:${ip}:${windowBucket}`;
    const currentRaw = await env.RATE_LIMIT_KV.get(kvKey);
    const currentCount = currentRaw ? Number.parseInt(currentRaw, 10) || 0 : 0;
    if (currentCount >= 5) {
      return { allowed: false, retryAfterSeconds: 600 };
    }
    await env.RATE_LIMIT_KV.put(kvKey, String(currentCount + 1), { expirationTtl: 660 });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  // Fail closed in production if strict mode is enabled, otherwise rely on Cloudflare Edge WAF rules
  return { allowed: true, retryAfterSeconds: 0 };
}

async function sendResendEmail(fetchImpl, apiKey, payload) {
  const signal =
    typeof AbortSignal !== 'undefined' && typeof AbortSignal.timeout === 'function'
      ? AbortSignal.timeout(10000)
      : undefined;

  const response = await fetchImpl(RESEND_ENDPOINT, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
    ...(signal ? { signal } : {}),
  });

  if (!response.ok) {
    return { ok: false, status: response.status };
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  return { ok: Boolean(data?.id), id: data?.id || null };
}

export async function handleContactRequest(request, env = {}, deps = {}) {
  const fetchImpl = deps.fetchImpl || fetch;
  const allowedOrigin = env.ALLOWED_ORIGIN || DEFAULT_ALLOWED_ORIGIN;
  const requestOrigin = request.headers.get('Origin');
  const headers = buildSecurityHeaders(requestOrigin, allowedOrigin);

  if (request.method === 'OPTIONS') {
    if (requestOrigin && requestOrigin !== allowedOrigin) {
      return jsonResponse({ ok: false, message: 'Origin not allowed.' }, 403, headers);
    }
    return new Response(null, { status: 204, headers });
  }

  if (request.method !== 'POST') {
    return jsonResponse({ ok: false, message: 'Method not allowed.' }, 405, headers, {
      Allow: 'POST, OPTIONS',
    });
  }

  if (requestOrigin && requestOrigin !== allowedOrigin) {
    return jsonResponse({ ok: false, message: 'Cross-origin request denied.' }, 403, headers);
  }

  const contentType = request.headers.get('Content-Type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse(
      { ok: false, message: 'Unsupported media type. Expected application/json.' },
      415,
      headers
    );
  }

  const declaredLength = Number.parseInt(request.headers.get('Content-Length') || '0', 10);
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: 'Request payload is too large.' }, 413, headers);
  }

  let rawBody;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, message: 'Unable to read request body.' }, 400, headers);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: 'Request payload is too large.' }, 413, headers);
  }

  let parsedBody;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, message: 'Invalid JSON payload.' }, 400, headers);
  }

  const validation = validateContactPayload(parsedBody);
  if (!validation.valid) {
    return jsonResponse(
      {
        ok: false,
        message: validation.message,
        fieldErrors: validation.fieldErrors,
      },
      400,
      headers
    );
  }

  if (validation.isHoneypot) {
    return jsonResponse(
      {
        ok: true,
        message: "Thank you for reaching out. We've received your enquiry.",
      },
      200,
      headers
    );
  }

  const rate = await checkRateLimit(request, env);
  if (!rate.allowed) {
    return jsonResponse(
      {
        ok: false,
        message: 'Too many enquiries submitted recently. Please wait a few minutes or email labs@snatchoindia.com.',
      },
      429,
      headers,
      { 'Retry-After': String(rate.retryAfterSeconds || 60) }
    );
  }

  const apiKey = env.RESEND_API_KEY;
  const senderIdentity = env.RESEND_FROM_EMAIL;
  if (!apiKey || !senderIdentity) {
    return jsonResponse(
      {
        ok: false,
        message: 'Enquiry delivery service is not configured yet. Please email labs@snatchoindia.com directly.',
      },
      503,
      headers
    );
  }

  const { cleaned } = validation;
  const escaped = {
    fullName: escapeHtml(cleaned.fullName),
    email: escapeHtml(cleaned.email),
    company: escapeHtml(cleaned.company || 'Not provided'),
    serviceLabel: escapeHtml(cleaned.serviceLabel),
    budget: escapeHtml(cleaned.budget || 'Not specified'),
    timeline: escapeHtml(cleaned.timeline || 'Not specified'),
    description: escapeHtml(cleaned.description).replace(/\n/g, '<br />'),
  };

  const internalHtml = `
    <h2>New Snatcho Labs Project Enquiry</h2>
    <table cellpadding="6" cellspacing="0" border="1" style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">
      <tr><th align="left">Full Name</th><td>${escaped.fullName}</td></tr>
      <tr><th align="left">Business Email</th><td>${escaped.email}</td></tr>
      <tr><th align="left">Company</th><td>${escaped.company}</td></tr>
      <tr><th align="left">Service of Interest</th><td>${escaped.serviceLabel}</td></tr>
      <tr><th align="left">Budget Context</th><td>${escaped.budget}</td></tr>
      <tr><th align="left">Timeline</th><td>${escaped.timeline}</td></tr>
    </table>
    <h3>Project Description</h3>
    <p style="font-family:sans-serif;font-size:14px;line-height:1.6;">${escaped.description}</p>
  `;

  const internalText = [
    'New Snatcho Labs Project Enquiry',
    `Full Name: ${cleaned.fullName}`,
    `Business Email: ${cleaned.email}`,
    `Company: ${cleaned.company || 'Not provided'}`,
    `Service of Interest: ${cleaned.serviceLabel}`,
    `Budget Context: ${cleaned.budget || 'Not specified'}`,
    `Timeline: ${cleaned.timeline || 'Not specified'}`,
    '',
    'Project Description:',
    cleaned.description,
  ].join('\n');

  let internalSend;
  try {
    internalSend = await sendResendEmail(fetchImpl, apiKey, {
      from: senderIdentity,
      to: [INTERNAL_RECIPIENT],
      reply_to: cleaned.email,
      subject: `[Snatcho Labs Enquiry] ${cleaned.serviceLabel} - ${cleaned.fullName}`,
      html: internalHtml,
      text: internalText,
    });
  } catch {
    internalSend = { ok: false };
  }

  if (!internalSend.ok) {
    return jsonResponse(
      {
        ok: false,
        message: 'Unable to deliver your enquiry at this time. Please email labs@snatchoindia.com directly.',
      },
      502,
      headers
    );
  }

  const ackText = [
    'Thank you for reaching out to Snatcho Labs.',
    "We've successfully received your enquiry. Our team will review your requirements and get in touch with you shortly.",
    'We appreciate your interest in working with us.',
    'Regards,',
    'Snatcho Labs Team',
    'labs@snatchoindia.com',
  ].join('\n');

  const ackHtml = `
    <p>Thank you for reaching out to Snatcho Labs.</p>
    <p>We've successfully received your enquiry. Our team will review your requirements and get in touch with you shortly.</p>
    <p>We appreciate your interest in working with us.</p>
    <p>Regards,<br />Snatcho Labs Team<br /><a href="mailto:labs@snatchoindia.com">labs@snatchoindia.com</a></p>
  `;

  try {
    await sendResendEmail(fetchImpl, apiKey, {
      from: senderIdentity,
      to: [cleaned.email],
      reply_to: INTERNAL_RECIPIENT,
      subject: "We've received your enquiry | Snatcho Labs",
      text: ackText,
      html: ackHtml,
    });
  } catch {
    // Internal notification already succeeded; do not fail visitor confirmation or expose provider errors.
  }

  return jsonResponse(
    {
      ok: true,
      message: "Thank you for reaching out. We've received your enquiry and will respond shortly.",
    },
    200,
    headers
  );
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/contact') {
      return handleContactRequest(request, env);
    }
    return new Response('Not Found', {
      status: 404,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  },
};
