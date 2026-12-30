/**
 * Privacy-safe Google Tag Manager dataLayer helper for Snatcho Labs.
 *
 * Rules:
 * - GTM container (GTM-KRZHBK2G) is loaded ONCE globally in index.html.
 * - GA4 Measurement ID (G-...) MUST be configured inside GTM, never invented here.
 * - NEVER pass PII (names, emails, phones), uploaded filenames, workbook contents,
 *   or financial figures into any event parameter.
 */

export function pushEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...params,
  });
}

export function trackPageView(pathname, pageTitle) {
  pushEvent('page_view', {
    page_path: pathname,
    page_title: pageTitle || document.title,
  });
  if (pathname === '/products/analytics') {
    pushEvent('mis_tool_view', { page_path: pathname });
  }
}

export function trackMisInteraction(action, details = {}) {
  pushEvent('mis_tool_interaction', {
    mis_action: action,
    ...details,
  });
}

export function trackCtaClick(label, location) {
  pushEvent('cta_click', {
    cta_label: label,
    cta_location: location,
  });
}

export function trackFormStart(formName) {
  pushEvent('form_start', { form_name: formName });
}

export function trackGenerateLead(serviceTrack) {
  pushEvent('generate_lead', {
    service_track: serviceTrack || 'general',
  });
}
