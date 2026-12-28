// Registro de entrega: en la carpeta del trabajador queda el PROCEDIMIENTO COMPLETO, con su hoja 1 llenada y firmada,
// seguido de la prueba respondida. Aplica a las capacitaciones PTS de Lácteos (pts_lsi_NN).
(function () {
  if (window.__siRegPts) return; window.__siRegPts = true;
  const LIB = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js', DIR = 'procedimientos/lacteos/';
  let lib = null, datos = null; const pdfs = {};
  const cargarLib = () => lib || (lib = new Promise((ok, no) => { if (window.PDFLib) return ok(window.PDFLib); const s = document.createElement('script'); s.src = LIB; s.onload = () => ok(window.PDFLib); s.onerror = () => { lib = null; no(new Error('pdf-lib')); }; document.head.appendChild(s); }));
  const numero = id => (String(id || '').match(/^pts_lsi_(\d\d)$/) || [])[1];
  const procedimiento = n => pdfs[n] || (pdfs[n] = (async () => {
    datos = datos || await fetch(DIR + 'datos.json').then(r => r.json());
    const x = datos.find(d => d.codigo === 'PTS-LSI-' + n); if (!x) throw new Error('sin PTS ' + n);
    const r = await fetch(DIR + encodeURIComponent(x.pdf)); if (!r.ok) throw new Error('PDF ' + r.status);
    return r.arrayBuffer();
  })().catch(e => { delete pdfs[n]; throw e; }));
  const fechaCL = d => String(d.getDate()).padStart(2, '0') + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + d.getFullYear();
  // se descarga antes, mientras hace la prueba
  if (typeof startQuiz === 'function') { const SQ = startQuiz; startQuiz = function () { try { const n = numero(st.topic.id); if (n) { cargarLib().catch(() => {}); procedimiento(n).catch(() => {}); } } catch (e) {} return SQ.apply(this, arguments); }; }

  async function armar(d, n, prueba) {
    const L = await cargarLib(), doc = await L.PDFDocument.load(await procedimiento(n)), pg = doc.getPage(0);
    const F = await doc.embedFont(L.StandardFonts.Helvetica), H = pg.getHeight(), off = n === '14' ? 26 : 0;
    const limpio = t => String(t || '').replace(/[^\x20-\x7E\u00A0-\u00FF]/g, ' ').trim();
    const texto = (t, x, top, w) => { t = limpio(t); if (!t) return; let s = 9.5; while (s > 5.5 && F.widthOfTextAtSize(t, s) > w) s -= 0.25; pg.drawText(t, { x, y: H - top - off, size: s, font: F, color: L.rgb(0.05, 0.05, 0.1) }); };
    const firma = async (src, x, top, w, h) => { const im = await doc.embedPng(src), k = Math.min(w / im.width, h / im.height); pg.drawImage(im, { x: x + (w - im.width * k) / 2, y: H - top - off - h + (h - im.height * k) / 2, width: im.width * k, height: im.height * k }); };
    const p = (typeof RUTA !== 'undefined' && RUTA && RUTA.persona) || {}, ind = typeof RUTA !== 'undefined' && RUTA && RUTA.aprob && RUTA.aprob.induccion;
    const relator = d.dirige || 'Daniel Zunino Urrutia';
    texto(d.nombre, 137, 438, 160); texto(d.rut, 400, 438, 160);
    texto(p.emp && p.emp !== 'lacteos' && /VILLABLANCA|\bPINO\b/i.test(d.nombre) ? 'Operario de Planta · Planta Bulnes' : [p.cargo, p.sucursal].filter(Boolean).join(' · '), 137, 462, 160); texto(fechaCL(st.date || new Date()), 400, 462, 160);
    texto(ind ? ind.fecha : '', 137, 487, 160); texto(relator, 400, 487, 160);
    await firma(_sig.toDataURL('image/png'), 60, 538, 220, 36);
    if (/ZUNINO/i.test(relator)) await firma(FIRMA_RELATOR, 322, 538, 220, 36);
    texto('Entregado y firmado en el portal de capacitaciones · Diploma ' + d.codigo, 44, 718, 520);
    await firma(FIRMA_RELATOR, 75, 656, 130, 34);   // elaborado por
    if (prueba) { const q = await L.PDFDocument.load(prueba); (await doc.copyPages(q, q.getPageIndices())).forEach(x => doc.addPage(x)); }
    return doc.saveAsBase64();
  }

  const F0 = window.fetch;
  window.fetch = function (u, op) {
    let d = null, n = null;
    try {
      if (op && op.method === 'POST' && typeof op.body === 'string' && String(u) === String(SCRIPT_URL) && op.body.indexOf('"diploma"') >= 0) {
        d = JSON.parse(op.body); n = !d.accion && !d.prueba && numero(d.tema_id);
      }
    } catch (e) {}
    if (!n) return F0.apply(this, arguments);
    const self = this, M = window.MJ_EVAL;
    let prueba = null, intentos = 0;
    try { const p = M && M.pdfPrueba(); if (p) prueba = p.output('arraybuffer'); } catch (e) {}
    try { intentos = M.log.leer().intentos.length; } catch (e) {}
    const tope = new Promise((_, no) => setTimeout(() => no(new Error('tiempo')), 15000));
    return Promise.race([armar(d, n, prueba), tope]).then(b64 => {
      d.prueba = b64; d.archivo_prueba = 'Registro De Entrega PTS ' + n + ' ' + d.nombre + ' ' + fechaCL(st.date || new Date()) + '.pdf';
      if (intentos) d.intentos = intentos;
      try { M.log.borrar(); } catch (e) {}
      return F0.call(self, u, Object.assign({}, op, { body: JSON.stringify(d) }));
    }, e => { console.error('registro de entrega', e); return F0.call(self, u, op); });
  };
})();
