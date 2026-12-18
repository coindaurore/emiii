// Same-site history when available; direct-entry links use their explicit fallback.
(() => {
  const back = document.querySelector('[data-studio-back]');
  const home = document.querySelector('[data-studio-home]');
  if (!back || !home || window.__studioPreview) return;
  back.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!document.referrer || history.length <= 1) return;
    try {
      const previous = new URL(document.referrer);
      const homeURL = new URL(home.href);
      const base = new URL('.', homeURL);
      // Avoid sending direct entrants to an unrelated website.
      if (previous.origin === base.origin && previous.protocol === base.protocol &&
          previous.pathname.startsWith(base.pathname) && previous.href !== location.href) {
        event.preventDefault();
        history.back();
      }
    } catch (_) { /* use the fallback link */ }
  });
})();
