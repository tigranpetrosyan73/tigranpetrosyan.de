(function () {
  const GA_ID = 'G-B0JTRMD4FN';
  const STORAGE_KEY = 'ga_consent_status';

  function loadGoogleAnalytics() {
    if (window.__gaLoaded) return;
    window.__gaLoaded = true;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }

  function showBanner() {
    const banner = document.createElement('div');
    banner.id = 'cookie-banner';
    banner.style.cssText = [
      'position: fixed',
      'bottom: 16px',
      'right: 16px',
      'left: 16px',
      'max-width: 420px',
      'margin-left: auto',
      'background: #18181b',
      'color: #f4f4f5',
      'border: 1px solid #27272a',
      'border-radius: 10px',
      'padding: 16px',
      'font-family: system-ui, -apple-system, sans-serif',
      'font-size: 14px',
      'line-height: 1.5',
      'box-shadow: 0 10px 30px rgba(0,0,0,0.45)',
      'z-index: 9999'
    ].join(';');

    banner.innerHTML =
      '<p style="margin: 0 0 12px 0;">' +
      'Diese Website möchte <strong>Google Analytics</strong> nutzen, um Besuche anonymisiert auszuwerten. ' +
      'Mehr Infos findest du in der <a href="/datenschutz.html" style="color: #93c5fd; text-decoration: underline;">Datenschutzerklärung</a>.' +
      '</p>' +
      '<div style="display: flex; gap: 8px; justify-content: flex-end;">' +
      '<button id="cb-decline" type="button" style="padding: 8px 14px; border-radius: 6px; border: 1px solid #3f3f46; background: #27272a; color: #f4f4f5; cursor: pointer; font-size: 13px;">Ablehnen</button>' +
      '<button id="cb-accept" type="button" style="padding: 8px 14px; border-radius: 6px; border: 1px solid #3f3f46; background: #27272a; color: #f4f4f5; cursor: pointer; font-size: 13px;">Akzeptieren</button>' +
      '</div>';

    document.body.appendChild(banner);

    document.getElementById('cb-accept').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'granted');
      banner.remove();
      loadGoogleAnalytics();
    });

    document.getElementById('cb-decline').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'denied');
      banner.remove();
    });
  }

  // Entscheidung prüfen
  const status = localStorage.getItem(STORAGE_KEY);
  if (status === 'granted') {
    loadGoogleAnalytics();
  } else if (status !== 'denied') {
    if (document.body) {
      showBanner();
    } else {
      document.addEventListener('DOMContentLoaded', showBanner);
    }
  }

  // Optional: Ermöglicht späteren Widerruf über einen Link im Footer
  window.resetCookieConsent = function () {
    localStorage.removeItem(STORAGE_KEY);
    if (!document.getElementById('cookie-banner')) showBanner();
  };
})();
