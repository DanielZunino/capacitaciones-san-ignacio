// Item "Procedimientos de trabajo" en el inicio del portal (solo Lácteos San Ignacio por ahora)
(function () {
  if (window.__siProc) return; window.__siProc = true;
  const css = document.createElement('style');
  css.textContent = 'body:not(.siIn) #siProc{display:none!important}#siProc{display:flex;align-items:center;gap:12px;background:#fff;border-radius:16px;padding:14px;margin:0 0 14px;box-shadow:0 2px 8px rgba(0,0,0,.12);border-left:8px solid #12357F;text-decoration:none;color:#12357F;font-weight:bold;font-size:17px}#siProc small{display:block;font-weight:normal;color:#5A6472;font-size:13px;margin-top:2px}#siProc .ic{font-size:30px}';
  document.head.appendChild(css);
  const poner = () => {
    const old = document.getElementById('siProc'); if (old) old.remove();
    const sec = document.getElementById('secciones'); if (!sec) return;
    const e = (window.__siVista && window.__siVista()) || window.SI_EMP;
    if (e !== 'lacteos') return;
    const a = document.createElement('a'); a.id = 'siProc'; a.href = 'procedimientos.html';
    a.innerHTML = '<span class="ic">📋</span><span>Procedimientos de trabajo<small>14 procedimientos de Lácteos: pasos, EPP, riesgos y PDF</small></span>';
    sec.parentNode.insertBefore(a, sec);
  };
  if (typeof renderHome === 'function') { const R = renderHome; renderHome = function () { const r = R.apply(this, arguments); try { poner(); } catch (e) {} return r; }; }
  try { poner(); } catch (e) {}
})();
