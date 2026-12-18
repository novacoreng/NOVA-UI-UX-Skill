// Native dialog supplies modality, Escape and focus containment. Drag is optional.
export function mountSheet(dialog, { handle, closeButton } = {}) {
  const win = dialog.ownerDocument.defaultView;
  const ctl = new win.AbortController();
  const opts = { signal: ctl.signal };
  let opener = null, start = null;
  function close() { if (dialog.open) dialog.close(); }
  function open() {
    if (dialog.open) return;
    opener = dialog.ownerDocument.activeElement;
    dialog.showModal();
  }
  closeButton?.addEventListener('click', close, opts);
  dialog.addEventListener('close', () => {
    start = null;
    if (opener?.isConnected) opener.focus();
    opener = null;
  }, opts);
  handle?.addEventListener('pointerdown', e => {
    if (!e.isPrimary || e.button !== 0) return;
    start = { y: e.clientY, x: e.clientX, id: e.pointerId };
    handle.setPointerCapture(e.pointerId);
  }, opts);
  handle?.addEventListener('pointerup', e => {
    if (start?.id === e.pointerId && e.clientY - start.y > 72 &&
        Math.abs(e.clientX - start.x) < 40) close();
    start = null;
  }, opts);
  for (const event of ['pointercancel', 'lostpointercapture']) {
    handle?.addEventListener(event, () => { start = null; }, opts);
  }
  return { open, close, destroy() { close(); if (opener?.isConnected) opener.focus(); ctl.abort(); } };
}
