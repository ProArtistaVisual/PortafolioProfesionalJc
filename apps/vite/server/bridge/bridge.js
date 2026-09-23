/**
 * Sakura Bridge — injected into the target iframe via a Vite plugin.
 * Enables element selection and live style preview from VibeCoding.
 */
(function () {
  'use strict';

  let selectMode = false;
  let hoveredEl = null;
  let selectedEl = null;
  // nodeId assigned by the parent on the first sakura:set-select-mode message so this
  // iframe can filter sakura:preview-style messages intended for other webview frames.
  let ownNodeId = null;

  // ── Styles ──────────────────────────────────────────────────────────────────
  const style = document.createElement('style');
  style.textContent = `
    [data-sakura-hover] { outline: 2px solid #7c3aed !important; outline-offset: 1px; cursor: crosshair !important; }
    [data-sakura-selected] { outline: 2px solid #f59e0b !important; outline-offset: 1px; }
  `;
  document.head.appendChild(style);

  // ── Selector builder ────────────────────────────────────────────────────────
  function buildSelector(el) {
    if (el.id) return '#' + CSS.escape(el.id);
    const parts = [];
    let cur = el;
    while (cur && cur !== document.body) {
      let part = cur.tagName.toLowerCase();
      if (cur.id) { part = '#' + CSS.escape(cur.id); parts.unshift(part); break; }
      if (cur.className) {
        const cls = Array.from(cur.classList).slice(0, 3).map((c) => '.' + CSS.escape(c)).join('');
        part += cls;
      }
      parts.unshift(part);
      cur = cur.parentElement;
      if (parts.length >= 4) break;
    }
    return parts.join(' > ');
  }

  // ── Mouse events ────────────────────────────────────────────────────────────
  function onMouseOver(e) {
    if (!selectMode) return;
    if (hoveredEl && hoveredEl !== e.target) hoveredEl.removeAttribute('data-sakura-hover');
    hoveredEl = e.target;
    if (hoveredEl) hoveredEl.setAttribute('data-sakura-hover', '');
  }

  function onMouseOut(e) {
    if (!selectMode) return;
    if (e.target === hoveredEl) {
      e.target.removeAttribute('data-sakura-hover');
      hoveredEl = null;
    }
  }

  function onClick(e) {
    if (!selectMode) return;
    e.preventDefault();
    e.stopPropagation();

    const el = e.target;
    if (selectedEl) selectedEl.removeAttribute('data-sakura-selected');
    selectedEl = el;
    el.setAttribute('data-sakura-selected', '');
    el.removeAttribute('data-sakura-hover');
    hoveredEl = null;

    const cs = window.getComputedStyle(el);
    const rect = el.getBoundingClientRect();

    const payload = {
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      classes: el.className || '',
      text: (el.innerText || '').slice(0, 200),
      selector: buildSelector(el),
      rect: { top: rect.top, left: rect.left, width: rect.width, height: rect.height },
      styles: {
        color: cs.color,
        backgroundColor: cs.backgroundColor,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        borderRadius: cs.borderRadius,
        padding: cs.padding,
      },
    };

    window.parent.postMessage({ type: 'sakura:element-selected', payload }, parentOrigin);
  }

  document.addEventListener('mouseover', onMouseOver, true);
  document.addEventListener('mouseout', onMouseOut, true);
  document.addEventListener('click', onClick, true);

  // ── Messages from VibeCoding ─────────────────────────────────────────────────
  // Capture parent origin on first trusted message so outbound postMessages use a specific target.
  let parentOrigin = '';

  window.addEventListener('message', (e) => {
    // Only accept messages from the direct parent frame.
    // e.source check prevents sibling iframes on the same origin from spoofing commands.
    // Allow localhost (dev) and any HTTPS origin (production, e.g. mercury.illustrator.adobe.com).
    if (e.source !== window.parent) return;
    if (
      !e.origin.startsWith('http://localhost') &&
      !e.origin.startsWith('http://127.0.0.1') &&
      !e.origin.startsWith('https://')
    ) return;
    if (!parentOrigin) parentOrigin = e.origin;
    if (!e.data?.type) return;

    if (e.data.type === 'sakura:set-select-mode') {
      if (e.data.nodeId) ownNodeId = e.data.nodeId;
      selectMode = !!e.data.enabled;
      if (!selectMode) {
        if (hoveredEl) { hoveredEl.removeAttribute('data-sakura-hover'); hoveredEl = null; }
        if (selectedEl) { selectedEl.removeAttribute('data-sakura-selected'); selectedEl = null; }
      }
    }

    if (e.data.type === 'sakura:preview-style') {
      // Ignore messages intended for a different webview frame
      if (ownNodeId && e.data.nodeId && e.data.nodeId !== ownNodeId) return;
      // Allowlist guards against arbitrary style key injection (e.g. cssText, __proto__).
      const ALLOWED_PROPS = new Set(['color', 'backgroundColor', 'fontSize', 'fontWeight', 'borderRadius', 'padding', 'margin', 'opacity', 'border', 'borderColor']);
      if (selectedEl && ALLOWED_PROPS.has(e.data.property) && e.data.value != null) {
        selectedEl.style[e.data.property] = e.data.value;
      }
    }
  });

  // Announce bridge is ready — use document.referrer as target origin since parentOrigin isn't set yet.
  const initOrigin = document.referrer ? new URL(document.referrer).origin : '*';
  window.parent.postMessage({ type: 'sakura:bridge-ready' }, initOrigin);
})();
