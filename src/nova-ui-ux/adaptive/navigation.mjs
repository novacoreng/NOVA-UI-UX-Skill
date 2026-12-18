// Original NOVA web implementation. Routing remains owned by the host application.
export function createScrollModel({ down = 30, up = 18, top = 12 } = {}) {
  let previous = 0, direction = 0, travel = 0, compact = false;
  return {
    reset(y = 0) {
      previous = Math.max(0, Number.isFinite(y) ? y : 0);
      direction = travel = 0; compact = false; return compact;
    },
    sample(y, locked = false) {
      if (!Number.isFinite(y)) return compact;
      y = Math.max(0, y);
      const delta = y - previous;
      previous = y;
      if (locked || y <= top) {
        direction = travel = 0; compact = false; return compact;
      }
      if (Math.abs(delta) < 1) return compact;
      const next = Math.sign(delta);
      // Require sustained movement in one direction rather than reacting to jitter.
      if (next !== direction) { direction = next; travel = 0; }
      travel += Math.abs(delta);
      if (direction > 0 && travel >= down) compact = true;
      if (direction < 0 && travel >= up) compact = false;
      return compact;
    }
  };
}

export function mountAdaptiveNav(nav, { scrollRoot = window, enabled = true } = {}) {
  const doc = nav.ownerDocument;
  const win = doc.defaultView;
  const reduced = win.matchMedia('(prefers-reduced-motion: reduce)');
  const wide = win.matchMedia('(min-width: 760px)');
  const model = createScrollModel();
  const controller = new win.AbortController();
  const opts = { signal: controller.signal };
  let frame = 0, pressed = null, manuallyExpanded = !enabled;
  const readY = () => scrollRoot === win
    ? Math.min(win.scrollY, Math.max(0, doc.documentElement.scrollHeight - win.innerHeight))
    : Math.min(scrollRoot.scrollTop, Math.max(0, scrollRoot.scrollHeight - scrollRoot.clientHeight));
  const locked = () => manuallyExpanded || reduced.matches || wide.matches ||
    (nav.contains(doc.activeElement) && doc.activeElement.matches(":focus-visible")) || Boolean(doc.querySelector('dialog[open]')) ||
    Boolean(doc.activeElement?.matches?.('textarea, input:not([type]), input:is([type="text"],[type="search"],[type="email"],[type="password"],[type="tel"],[type="url"],[type="number"]), [contenteditable="true"]'));
  const render = compact => { nav.dataset.compact = String(compact); };
  const reset = () => render(model.reset(readY()));
  const update = () => {
    frame = 0;
    if (pressed !== null) { model.reset(readY()); return; }
    render(model.sample(readY(), locked()));
  };
  const schedule = () => { if (!frame) frame = win.requestAnimationFrame(update); };
  scrollRoot.addEventListener('scroll', schedule, { ...opts, passive: true });
  nav.addEventListener('pointerdown', event => {
    if (pressed !== null || event.isPrimary === false) return;
    pressed = event.pointerId ?? 0;
    // Freeze the actual interpolated geometry if the user presses mid-transition.
    if (nav.style && win.getComputedStyle) {
      const computed = win.getComputedStyle(nav);
      for (const key of ['width', 'padding', 'gap']) nav.style.setProperty(key, computed[key]);
      nav.dataset.pressed = 'true';
    }
  }, opts);
  const release = event => {
    if (pressed === null || (event.pointerId != null && event.pointerId !== pressed)) return;
    pressed = null;
    if (nav.style) for (const key of ['width', 'padding', 'gap']) nav.style.removeProperty(key);
    delete nav.dataset.pressed;
    reset();
  };
  win.addEventListener('pointerup', release, opts);
  win.addEventListener('pointercancel', release, opts);
  win.addEventListener('blur', release, opts);
  // Keep the clicked target stationary until release, and don't morph during keyboard focus.
  nav.addEventListener('focusin', () => { if (pressed === null) reset(); }, opts);
  nav.addEventListener('focusout', schedule, opts);
  reduced.addEventListener('change', reset, opts);
  wide.addEventListener('change', reset, opts);
  reset();
  return {
    reset,
    setEnabled(value) { manuallyExpanded = !value; reset(); },
    destroy() {
      controller.abort();
      if (frame) win.cancelAnimationFrame(frame);
      if (pressed !== null) release({});
      delete nav.dataset.compact;
    }
  };
}
