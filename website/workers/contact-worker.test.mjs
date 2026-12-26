import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHtml, handleContactRequest, validateContactPayload } from './contact-worker.js';

const BASE_ENV = {
  RESEND_API_KEY: 're_test_placeholder_not_real',
  RESEND_FROM_EMAIL: 'Snatcho Labs <noreply@labs.snatchoindia.com>',
  ALLOWED_ORIGIN: 'https://labs.snatchoindia.com',
};

function makeRequest(body, options = {}) {
  const {
    method = 'POST',
    contentType = 'application/json',
    origin = 'https://labs.snatchoindia.com',
    ip = '203.0.113.10',
  } = options;

  const headers = new Headers();
  if (contentType) headers.set('Content-Type', contentType);
  if (origin) headers.set('Origin', origin);
  if (ip) headers.set('CF-Connecting-IP', ip);

  return new Request('https://labs.snatchoindia.com/api/contact', {
    method,
    headers,
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const VALID_BODY = {
  fullName: 'Aarav Mehta',
  email: 'aarav@example.com',
  company: 'Acme Tech',
  service: 'custom-software-mvp',
  description: 'We need an architecture review and custom web portal built for operations.',
  budget: 'growth-build',
  timeline: 'this-quarter',
  consent: true,
  companyWebsite: '',
};

test('escapeHtml escapes HTML injection characters', () => {
  assert.equal(
    escapeHtml('<script>alert("xss")</script> & \'test\''),
    '&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt; &amp; &#39;test&#39;'
  );
});

test('rejects non-POST methods with 405', async () => {
  const req = new Request('https://labs.snatchoindia.com/api/contact', { method: 'GET' });
  const res = await handleContactRequest(req, BASE_ENV);
  assert.equal(res.status, 405);
});

test('rejects disallowed Origin with 403', async () => {
  const req = makeRequest(VALID_BODY, { origin: 'https://evil.example' });
  const res = await handleContactRequest(req, BASE_ENV);
  assert.equal(res.status, 403);
});

test('rejects invalid Content-Type with 415', async () => {
  const req = makeRequest('hello=world', { contentType: 'text/plain' });
  const res = await handleContactRequest(req, BASE_ENV);
  assert.equal(res.status, 415);
});

test('rejects oversized payload with 413', async () => {
  const oversized = { ...VALID_BODY, description: 'a'.repeat(20000) };
  const req = makeRequest(oversized);
  const res = await handleContactRequest(req, BASE_ENV);
  assert.equal(res.status, 413);
});

test('validates required fields and blocks CRLF header injection', () => {
  const result = validateContactPayload({
    ...VALID_BODY,
    email: 'bad@example.com\r\nBcc: attacker@evil.com',
    consent: false,
    description: 'short',
  });
  assert.equal(result.valid, false);
  assert.ok(result.fieldErrors.email);
  assert.ok(result.fieldErrors.consent);
  assert.ok(result.fieldErrors.description);
});

test('honeypot returns 200 silently without invoking Resend', async () => {
  let called = 0;
  const req = makeRequest({ ...VALID_BODY, companyWebsite: 'https://spam.example' });
  const res = await handleContactRequest(req, BASE_ENV, {
    fetchImpl: async () => {
      called += 1;
      return new Response('{}', { status: 200 });
    },
  });
  assert.equal(res.status, 200);
  assert.equal(called, 0);
});

test('enforces Cloudflare rate limiter binding with 429', async () => {
  const env = {
    ...BASE_ENV,
    CONTACT_RATE_LIMITER: {
      limit: async () => ({ success: false }),
    },
  };
  const req = makeRequest(VALID_BODY);
  const res = await handleContactRequest(req, env);
  assert.equal(res.status, 429);
  assert.ok(res.headers.get('Retry-After'));
});

test('does NOT send customer acknowledgement if internal notification fails and hides provider error', async () => {
  const calls = [];
  const req = makeRequest(VALID_BODY);
  const res = await handleContactRequest(req, BASE_ENV, {
    fetchImpl: async (url, init) => {
      calls.push(JSON.parse(init.body));
      return new Response(JSON.stringify({ message: 'Internal secret error trace' }), {
        status: 500,
      });
    },
  });
  assert.equal(res.status, 502);
  assert.equal(calls.length, 1);
  const data = await res.json();
  assert.equal(data.ok, false);
  assert.ok(!data.message.includes('Internal secret error trace'));
});

test('sends escaped internal email to labs@snatchoindia.com and exact acknowledgement on success', async () => {
  const sentPayloads = [];
  const req = makeRequest({
    ...VALID_BODY,
    description: 'Need <img src=x onerror=alert(1)> sanitized before HTML rendering.',
  });

  const res = await handleContactRequest(req, BASE_ENV, {
    fetchImpl: async (_url, init) => {
      sentPayloads.push(JSON.parse(init.body));
      return new Response(JSON.stringify({ id: `msg_${sentPayloads.length}` }), { status: 200 });
    },
  });

  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.ok, true);
  assert.equal(sentPayloads.length, 2);

  const [internalEmail, ackEmail] = sentPayloads;
  assert.deepEqual(internalEmail.to, ['labs@snatchoindia.com']);
  assert.equal(internalEmail.reply_to, 'aarav@example.com');
  assert.equal(internalEmail.from, BASE_ENV.RESEND_FROM_EMAIL);
  assert.ok(internalEmail.html.includes('&lt;img src=x onerror=alert(1)&gt;'));

  assert.deepEqual(ackEmail.to, ['aarav@example.com']);
  assert.equal(ackEmail.subject, "We've received your enquiry | Snatcho Labs");
  assert.ok(ackEmail.text.includes('Thank you for reaching out to Snatcho Labs.'));
  assert.ok(ackEmail.text.includes('Snatcho Labs Team'));
  assert.ok(ackEmail.text.includes('labs@snatchoindia.com'));
});

test('passes AbortSignal timeout and returns safe 502 on upstream network abort', async () => {
  let receivedSignal = null;
  const req = makeRequest({
    fullName: 'Timeout User',
    email: 'timeout@example.com',
    service: 'web-saas',
    description: 'Testing timeout safeguard behavior when upstream fetch aborts cleanly.',
    consent: true,
  });

  const res = await handleContactRequest(req, BASE_ENV, {
    fetchImpl: async (_url, init) => {
      receivedSignal = init.signal;
      throw new DOMException('The operation aborted due to timeout', 'TimeoutError');
    },
  });

  assert.ok(receivedSignal instanceof AbortSignal);
  assert.equal(res.status, 502);
  const data = await res.json();
  assert.equal(data.ok, false);
  assert.ok(!data.message.includes('TimeoutError'));
});

test('worker root fetch returns hardened 404 headers on non-contact paths', async () => {
  const workerModule = await import('./contact-worker.js');
  const res = await workerModule.default.fetch(new Request('https://labs.snatchoindia.com/unknown'));
  assert.equal(res.status, 404);
  assert.equal(res.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(res.headers.get('Cache-Control'), 'no-store');
});
