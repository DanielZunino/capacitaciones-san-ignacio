// Dibujos propios de los procedimientos (PTS): cada lámina muestra la máquina o la tarea de la que habla.
(function () {
  const R = (x, y, w, h, c, rx = 0, s = 'none', sw = 1.5, ex = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}" stroke="${s}" stroke-width="${sw}" ${ex}/>`;
  const C = (x, y, r, c, s = 'none', sw = 1.5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="${sw}"/>`;
  const Pa = (d, c = 'none', s = '#263238', sw = 2, ex = '') => `<path d="${d}" fill="${c}" stroke="${s}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" ${ex}/>`;
  const Z = g => sv(bg() + g);
  const ACERO = '#CFD8DC', BORDE = '#607D8B', CREMA = '#F3E5C3';
  // trabajador de la planta: cofia, mascarilla y ropa blanca
  const P = (x, y, o = {}) => W(x, y, Object.assign({ helmet: false, cofia: true, mask: true, shirt: '#FFFFFF', pants: '#ECEFF1' }, o));
  const tag = (x, y, t, c = '#1565C0', w) => { w = w || t.length * 6.4 + 16; x = Math.max(w / 2 + 4, Math.min(316 - w / 2, x)); return R(x - w / 2, y - 13, w, 19, c, 6) + txt(x, y + 1, t, 11, '#fff'); };
  const flecha = (x1, y1, x2, y2, c = '#2E7D32') => { const a = Math.atan2(y2 - y1, x2 - x1); return Pa(`M${x1},${y1} L${x2},${y2} M${x2 - 9 * Math.cos(a - .55)},${y2 - 9 * Math.sin(a - .55)} L${x2},${y2} L${x2 - 9 * Math.cos(a + .55)},${y2 - 9 * Math.sin(a + .55)}`, 'none', c, 4); };
  const mesa = (x, y, w) => R(x, y - 42, w, 6, ACERO, 2, BORDE) + R(x + 6, y - 36, 5, 36, '#78909C') + R(x + w - 11, y - 36, 5, 36, '#78909C');
  const queso = (x, y, w, h) => R(x, y - h, w, h, '#FFD54F', 3, '#C9A227');
  const estop = (x, y, r = 7) => R(x - r - 3, y - r - 3, 2 * r + 6, 2 * r + 6, '#FFC20E', 3, '#C79200') + C(x, y, r, '#D7262B', '#8E0000');
  const enchufe = (x, y) => R(x, y - 17, 30, 34, '#ECEFF1', 4, BORDE) + C(x + 10, y, 3, '#37474F') + C(x + 20, y, 3, '#37474F');
  // enchufe afuera: máquina desconectada
  const desenchufado = (mx, y) => enchufe(278, y) + Pa(`M${mx},${y + 40} q30,12 48,-12`, 'none', '#263238', 4) + R(mx + 44, y + 16, 18, 15, '#263238', 3) + Pa(`M${mx + 62},${y + 20} h7 M${mx + 62},${y + 27} h7`, 'none', '#90A4AE', 3) + tag(270, y - 30, 'Desenchufada', '#2E7D32');

  // Batidora de mantequilla de trompo (la misma de la charla didáctica)
  function batidora(x, y, o = {}) {
    let g = R(x, y - 30, 150, 30, '#9AA6BD', 2) + R(x + 66, y - 30, 16, 30, '#5E6A82');
    g += Pa(`M${x + 28},${y - 88} h14 l-12,60 h-22 z`, CREMA, '#C2AE82', 1.5);
    g += Pa(`M${x + 42},${y - 104} Q${x + 74},${y - 128} ${x + 108},${y - 104} v26 L${x + 90},${y - 46} H${x + 60} L${x + 42},${y - 78} z`, '#C3CCD9', BORDE, 2);
    g += Pa(`M${x + 64},${y - 115} L${x + 70},${y - 50} h10 L${x + 82},${y - 115} z`, '#EEF2F7', 'none', 0);
    g += C(x + 76, y - 84, 11, '#232C45', BORDE, 2) + R(x + 66, y - 51, 20, 9, '#AEB6C8', 2, BORDE);
    g += R(x + 116, y - 100, 32, 70, CREMA, 6, '#C2AE82') + R(x + 120, y - 93, 24, 12, '#232C45', 2) + C(x + 126, y - 62, 4.5, '#1B8F46') + C(x + 138, y - 62, 4.5, '#C62828');
    g += Pa(`M${x + 122},${y - 42} l-14,12`, 'none', '#455A64', 5) + C(x + 108, y - 30, 4, '#fff', BORDE);
    if (o.barrera !== false) g += Pa(`M${x + 6},${y - 62} L${x + 30},${y - 138} H${x + 118} L${x + 142},${y - 62}`, 'none', '#F9A825', 6) + Pa(`M${x + 6},${y - 62} V${y} M${x + 142},${y - 62} V${y}`, 'none', '#F9A825', 4);
    else g += Pa(`M${x + 6},${y - 62} L${x + 30},${y - 138} H${x + 118} L${x + 142},${y - 62}`, 'none', '#D7262B', 3, 'stroke-dasharray="7 6"');
    return g;
  }
  const giro = (x, y) => Pa(`M${x - 20},${y} a20,20 0 1 1 8,16`, 'none', '#D7262B', 4) + Pa(`M${x - 22},${y + 17} l11,0 l-2,-11`, 'none', '#D7262B', 4);

  // Laminadora (cortadora de queso con disco). guardas=false deja el disco a la vista
  function laminadora(x, y, o = {}) {
    let g = mesa(x, y, 132) + R(x + 10, y - 66, 112, 24, ACERO, 4, BORDE) + estop(x + 108, y - 54, 5);
    g += R(x + 12, y - 74, 58, 8, '#90A4AE', 2) + queso(x + 14, y - 74, 46, 20) + Pa(`M${x + 14},${y - 98} v-12 h18`, 'none', '#455A64', 5);
    g += C(x + 84, y - 92, 27, '#ECEFF1', BORDE, 2.5) + C(x + 84, y - 92, 6, BORDE);
    if (o.guardas === false) g += C(x + 84, y - 92, 31, 'none', '#D7262B', 3);
    else g += Pa(`M${x + 55},${y - 92} a29,29 0 0 1 58,0 v6 h-12 v-6 a17,17 0 0 0 -34,0 v6 h-12 z`, '#FFC20E', '#C79200', 2) + R(x + 60, y - 80, 50, 14, '#FFC20E', 4, '#C79200');
    for (let i = 0; i < 3; i++) g += R(x + 108 + i * 3, y - 72 - i * 4, 22, 3, '#FFE082', 1, '#C9A227', .6);
    return g;
  }
  // Laminadora automática: cabina con tapa transparente, cinta y botonera
  const automatica = (x, y) => R(x + 6, y - 20, 8, 20, '#78909C') + R(x + 140, y - 20, 8, 20, '#78909C') + R(x, y - 66, 156, 46, ACERO, 5, BORDE) + R(x + 14, y - 124, 92, 58, '#81D4FA', 8, '#0288D1', 2, 'fill-opacity=".35"') + C(x + 70, y - 94, 20, '#ECEFF1', BORDE, 2) + C(x + 70, y - 94, 4, BORDE) + queso(x + 22, y - 68, 30, 18) + R(x + 104, y - 74, 74, 8, '#455A64', 3) + [0, 1, 2].map(i => R(x + 118 + i * 16, y - 80, 12, 5, '#FFE082', 1, '#C9A227', .6)).join('') + R(x + 12, y - 56, 36, 22, '#263238', 3) + R(x + 16, y - 52, 28, 8, '#80CBC4') + estop(x + 128, y - 44);

  const bandeja = (x, y, w) => R(x, y - 6, w, 6, '#90A4AE', 2, BORDE) + [0, 1, 2].map(i => queso(x + 5 + i * (w - 10) / 3, y - 6, (w - 22) / 3, 14)).join('');
  const entreDos = (extra, ty) => Z(P(92, 182, { pose: 'carry', s: 1.25 }) + P(228, 182, { pose: 'carry', s: 1.25, flip: true }) + bandeja(108, ty || 118, 104) + extra);
  const canastillo = (x, y, c = '#1E88E5') => R(x, y - 13, 34, 12, c, 2, '#0D47A1', 1) + [0, 1, 2, 3].map(i => R(x + 4 + i * 8, y - 10, 4, 6, '#BBDEFB', 1)).join('');
  const columna = (x, y, n, lean = 0) => Array.from({ length: n }, (_, i) => canastillo(x + i * lean, y - i * 13)).join('');
  const lira = (x, y) => R(x - 2, y - 52, 4, 30, BORDE, 2) + R(x - 12, y - 56, 24, 6, BORDE, 3) + R(x - 14, y - 22, 28, 30, 'none', 2, BORDE, 2.5) + [0, 1, 2, 3, 4].map(i => Pa(`M${x - 9 + i * 4.5},${y - 20} v26`, 'none', '#90A4AE', 1)).join('');
  const tina = (x, y, w) => Pa(`M${x},${y - 56} h${w} v34 q0,10 -10,10 h${-(w - 20)} q-10,0 -10,-10 z`, ACERO, BORDE, 2) + R(x + 6, y - 52, w - 12, 8, '#FFF8E1', 2) + R(x + 14, y - 12, 7, 12, '#78909C') + R(x + w - 21, y - 12, 7, 12, '#78909C');
  const olla = (x, y, w, h) => Pa(`M${x},${y} h${w} v${h - 10} q0,10 -10,10 h${-(w - 20)} q-10,0 -10,-10 z`, ACERO, BORDE, 2) + R(x - 4, y - 5, w + 8, 7, '#90A4AE', 3) + Pa(`M${x},${y + 10} h-14 M${x + w},${y + 10} h14`, 'none', BORDE, 6);
  const bidonQ = (x, y, t, c) => R(x, y - 56, 44, 56, c, 6, '#263238') + R(x + 24, y - 64, 13, 10, '#263238', 2) + R(x + 5, y - 40, 34, 22, '#fff', 3) + txt(x + 22, y - 25, t, 9);

  const D = {
    // 01 Laboratorio
    '01:1': () => Z(mesa(24, 188, 150) + [0, 1, 2].map(i => R(60 + i * 20, 108, 9, 38, '#B3E5FC', 4, '#0288D1')).join('') + P(226, 184, { s: 1.5, glasses: true, gloves: '#3F51B5', apron: '#FFFFFF' }) + tag(266, 36, 'Lentes o careta') + tag(284, 96, 'Guantes') + tag(120, 36, 'Análisis Gerber', '#455A64')),
    '01:3': () => Z(mesa(40, 188, 240) + R(74, 80, 48, 66, '#FFE0B2', 8, '#8D6E63') + R(86, 66, 24, 14, '#455A64', 3) + Pa('M98,66 v-20 h46 v16', 'none', '#455A64', 6) + drop(144, 86, .6, '#FFB300') + R(130, 104, 28, 42, '#E1F5FE', 4, '#0288D1') + txt(98, 118, 'H₂SO₄', 12, '#B71C1C') + tag(236, 50, 'Con dosificador', '#2E7D32') + tag(236, 82, 'Nunca con la boca', '#D7262B')),
    '01:4': () => Z(mesa(20, 188, 130) + R(46, 122, 14, 24, '#B3E5FC', 3, '#0288D1') + Pa('M80,146 l10,-18 l6,10 l8,-14 l6,22 z', '#E1F5FE', '#0288D1', 1.5) + R(206, 110, 70, 78, '#FBC02D', 8, '#795548', 2) + R(200, 96, 82, 16, '#795548', 5) + txt(241, 146, 'VIDRIO', 13) + txt(241, 164, 'ROTO', 13) + flecha(110, 100, 196, 90) + tag(168, 44, 'Recipiente rígido con tapa', '#2E7D32')),
    '01:5': () => Z(Pa('M46,40 h46 v22', 'none', '#607D8B', 10) + drop(92, 90, .7) + R(78, 100, 28, 44, '#E1F5FE', 5, '#0288D1') + R(80, 122, 24, 20, '#81D4FA', 3) + txt(92, 168, 'Cloro y pH', 13) + R(212, 50, 16, 80, '#fff', 8, BORDE, 2) + R(216, 80, 8, 50, '#D7262B', 4) + C(220, 134, 15, '#D7262B', BORDE, 2) + txt(220, 168, 'Cámaras', 13) + txt(220, 184, '3 veces al día', 12, '#B71C1C')),
    // 02 / 03: lirado entre dos
    '02:3': () => Z(P(66, 180, { pose: 'carry', s: 1.2 }) + P(254, 180, { pose: 'carry', s: 1.2, flip: true }) + lira(128, 128) + lira(192, 128) + tina(62, 188, 196) + tag(160, 30, 'La cuajada se corta entre dos', '#2E7D32')),
    '03:1': () => Z(P(66, 180, { pose: 'carry', s: 1.2 }) + P(254, 180, { pose: 'carry', s: 1.2, flip: true }) + lira(128, 128) + lira(192, 128) + tina(62, 188, 196) + tag(160, 30, 'Mantecoso, gouda y chanco: lirar entre dos', '#2E7D32')),
    '03:3': () => Z(olla(46, 122, 108, 60) + Pa('M62,126 q18,-18 34,0 q18,-16 40,0', '#fff', '#90A4AE') + Pa('M76,104 q-6,-10 0,-20 M104,100 q-6,-10 0,-20 M132,104 q-6,-10 0,-20', 'none', '#B0BEC5', 3) + txt(100, 162, 'Soda cáustica', 12, '#B71C1C') + P(236, 184, { s: 1.45, glasses: true, gloves: '#2E7D32', apron: '#FFD54F' }) + tag(236, 30, 'Guantes, antiparras y mascarilla')),
    '03:4': () => Z(R(30, 40, 112, 10, '#90A4AE', 3, BORDE) + R(36, 50, 8, 138, '#78909C') + R(128, 50, 8, 138, '#78909C') + R(62, 50, 48, 34, '#1E88E5', 4) + R(80, 84, 12, 30, '#B0BEC5') + R(52, 114, 68, 10, '#546E7A', 2) + R(58, 124, 56, 26, '#ECEFF1', 3, '#90A4AE') + R(36, 150, 100, 8, ACERO, 2, BORDE) + tag(86, 30, 'No tocar en marcha', '#D7262B') + R(186, 178, 100, 10, '#A1887F', 2) + Array.from({ length: 8 }, (_, i) => R(204, 164 - i * 14, 62, 13, '#ECEFF1', 2, '#90A4AE')).join('') + tag(236, 40, 'Máximo 10 de alto', '#2E7D32')),
    // 05
    '05:5': () => Z(P(92, 184, { s: 1.4, pose: 'carry' }) + Pa('M118,104 L196,156', 'none', '#8D6E63', 7) + olla(164, 128, 104, 56) + C(200, 152, 9, 'none', BORDE, 3) + tag(100, 30, 'Espalda recta', '#2E7D32') + tag(238, 70, 'Movimientos suaves', '#2E7D32')),
    // 06 Laminado
    '06:1': () => Z(laminadora(8, 186, { guardas: false }) + laminadora(174, 186) + divider() + badge(140, 30, false, 14) + badge(298, 30, true, 14) + txt(72, 30, 'Sin protecciones', 12, '#B71C1C') + txt(230, 30, 'Con protecciones', 12, '#1B5E20')),
    '06:3': () => Z(laminadora(14, 186) + C(98, 94, 40, 'none', '#2E7D32', 3) + estop(174, 62, 13) + txt(174, 94, '1. Detenga', 12) + clock(250, 62, 20) + txt(250, 98, '2. Espere', 12) + P(288, 186, { flip: true, pose: 'stop', gloves: '#90A4AE' }) + tag(232, 30, 'Recién entonces retire el aserrín', '#2E7D32')),
    '06:4': () => Z(laminadora(16, 180) + desenchufado(120, 108) + tag(100, 30, 'Primero desenchufe', '#1565C0')),
    '06:5': () => entreDos(tag(160, 34, 'Bandeja de 36 kg: entre dos', '#2E7D32')),
    // 07 Envasado de ricotta
    '07:1': () => Z(R(66, 182, 130, 8, '#78909C', 3) + R(178, 58, 22, 124, ACERO, 4, BORDE) + R(104, 52, 92, 22, ACERO, 8, BORDE) + Pa('M130,74 v54 q-18,0 -18,18 M130,128 q18,0 18,18', 'none', '#546E7A', 5) + Pa('M84,120 h96 q-4,56 -48,60 q-44,-4 -48,-60 z', ACERO, BORDE, 2) + Pa('M90,120 q42,-20 84,0', '#FFFDE7', '#C9BE8A') + estop(188, 112, 6) + tag(258, 50, 'Manos fuera', '#D7262B') + tag(258, 82, 'Detener antes', '#2E7D32')),
    '07:2': () => Z(R(178, 0, 0, 0, 'none') + Pa('M44,120 h96 q-4,58 -48,62 q-44,-4 -48,-62 z', ACERO, BORDE, 2) + R(146, 60, 20, 122, ACERO, 4, BORDE) + R(76, 56, 90, 20, ACERO, 8, BORDE) + Pa('M100,76 v44', 'none', '#546E7A', 5) + desenchufado(166, 108) + tag(92, 30, 'Detenga y desenergice', '#1565C0')),
    '07:3': () => Z(mesa(30, 188, 260) + R(100, 124, 130, 22, '#1E88E5', 5, '#0D47A1') + R(104, 112, 122, 12, '#90A4AE', 3, BORDE) + Pa('M118,112 v-16 h94 v16', 'none', '#263238', 8) + R(140, 116, 50, 10, '#FF7043', 2) + Pa('M146,124 h38 l6,-26 h-50 z', '#E3F2FD', '#64B5F6', 1.5) + C(118, 96, 9, '#F6C9A0', '#C98F62') + C(212, 96, 9, '#F6C9A0', '#C98F62') + tag(165, 36, 'Selladora caliente: manos en las manillas', '#D7262B')),
    '07:4': () => Z(P(78, 182, { pose: 'carry', s: 1.3 }) + P(242, 182, { pose: 'carry', s: 1.3, flip: true }) + olla(116, 112, 88, 50) + tag(160, 34, 'La olla se toma entre dos', '#2E7D32')),
    // 09 Lavado
    '09:3': () => Z(R(30, 74, 196, 94, ACERO, 8, BORDE, 2) + R(56, 96, 120, 56, '#37474F', 4) + [0, 1, 2, 3, 4, 5].map(i => R(58 + i * 20, 96, 14, 44, '#81D4FA', 2, 'none', 0, 'fill-opacity=".55"')).join('') + R(8, 150, 250, 8, '#455A64', 3) + canastillo(14, 150) + canastillo(186, 150) + R(186, 82, 32, 34, '#263238', 3) + C(195, 93, 4, '#4CAF50') + estop(206, 106, 4) + drop(84, 66, .5) + drop(146, 62, .5) + P(276, 188, { flip: true, pose: 'point', glasses: true, gloves: '#2E7D32', apron: '#FFD54F' }) + tag(118, 40, 'Lavadora de moldes', '#455A64')),
    '09:5': () => Z(columna(26, 180, 10, 2.5) + badge(122, 34, false, 15) + divider() + columna(196, 180, 7) + columna(234, 180, 7) + badge(298, 34, true, 15) + tag(218, 34, 'Máximo 10', '#2E7D32') + txt(76, 196, 'Muy alto, se cae', 12, '#B71C1C')),
    // 10 y 11 Cámaras y despacho
    '10:2': () => entreDos(tag(160, 30, 'Barras: una persona pasa y otra posiciona', '#1565C0', 250)),
    '10:3': () => Z([0, 1, 2, 3].map(i => R(26, 56 + i * 40, 130, 6, '#8D6E63') + [0, 1, 2].map(j => queso(34 + j * 40, 56 + i * 40, 32, 18)).join('')).join('') + R(26, 36, 6, 152, '#6D4C41') + R(150, 36, 6, 152, '#6D4C41') + Pa('M188,188 L218,62 M250,188 L228,62', 'none', '#F9A825', 6) + [0, 1, 2, 3, 4].map(i => Pa(`M${194 + i * 5.5},${166 - i * 23} H${244 - i * 3}`, 'none', '#F9A825', 5)).join('') + P(216, 120, { pose: 'walk', s: .95 }) + tag(262, 36, 'Usar la escalera', '#2E7D32')),
    '11:1': () => Z(P(160, 188, { s: 1.6, vest: true, shirt: '#283593', pants: '#1A237E', gloves: '#455A64' }) + tag(64, 56, 'Chaqueta térmica') + tag(262, 56, 'Chaleco reflectante', '#EF6C00') + tag(64, 122, 'Guantes') + tag(262, 150, 'Botas de seguridad')),
    // 13 Mantequilla
    '13:1': () => Z(batidora(166, 188, { barrera: false }) + P(30, 186, { pose: 'carry' }) + P(84, 186, { pose: 'carry' }) + P(140, 186, { pose: 'lift2' }) + R(38, 108, 110, 28, '#ECEFF1', 6, BORDE, 2) + R(44, 112, 98, 9, '#FFF3C4', 3) + flecha(150, 112, 208, 92) + tag(94, 34, 'La crema se carga entre tres', '#1565C0') + txt(96, 58, 'Barrera antes de partir', 12, '#B71C1C')),
    '13:2': () => Z(batidora(84, 188) + clock(50, 74, 24) + txt(50, 120, 'Espere', 13) + Pa('M150,142 v20', 'none', '#FFF3C4', 7) + olla(128, 166, 44, 22) + tag(160, 28, 'Abrir la llave solo cuando dejó de girar', '#1565C0', 240)),
    '13:3': () => Z(R(58, 178, 150, 10, '#78909C', 3) + R(70, 106, 112, 72, ACERO, 8, BORDE, 2) + Pa('M76,62 h100 l-18,44 h-64 z', ACERO, BORDE, 2) + R(96, 70, 60, 14, '#FFE082', 4) + C(108, 128, 14, '#90A4AE', BORDE, 2) + C(142, 128, 14, '#90A4AE', BORDE, 2) + R(182, 142, 100, 8, '#455A64', 3) + [0, 1, 2].map(i => queso(190 + i * 30, 142, 24, 14)).join('') + estop(162, 162, 6) + tag(250, 46, 'Guardas puestas', '#2E7D32') + tag(250, 78, 'Riesgo: atrapamiento', '#D7262B')),
    // 14 Laminadora automática
    '14:1': () => Z(automatica(44, 184) + tag(248, 40, 'Parada de emergencia', '#D7262B') + flecha(238, 52, 180, 132, '#D7262B') + tag(108, 32, 'Protecciones puestas', '#2E7D32')),
    '14:2': () => Z(automatica(20, 184) + P(252, 186, { flip: true, pose: 'stand' }) + tag(100, 30, 'Barras solo en la zona de carga', '#1565C0') + tag(254, 60, 'Manos fuera', '#D7262B')),
    '14:3': () => Z(automatica(20, 184) + Pa('M172,62 l10,12 l-12,4 l12,14', 'none', '#D7262B', 4) + estop(232, 96, 16) + P(276, 186, { flip: true, pose: 'point', face: 'worried' }) + tag(122, 30, 'Atasco o ruido: parada de emergencia', '#D7262B')),
    '14:4': () => Z(automatica(14, 184) + desenchufado(152, 108) + tag(92, 30, 'Apague y desconecte', '#1565C0')),
    '14:5': () => entreDos(tag(160, 34, 'Bandeja de 36 kg: entre dos', '#2E7D32')),
    // 15 Batidora de mantequilla
    '15:1': () => Z(batidora(2, 186, { barrera: false }) + batidora(166, 186) + divider() + badge(20, 24, false, 13) + badge(300, 24, true, 13) + txt(84, 20, 'Sin barrera', 12, '#B71C1C') + txt(236, 20, 'Con barrera', 12, '#1B5E20')),
    '15:2': () => Z(batidora(132, 188) + P(20, 186, { pose: 'carry' }) + P(64, 186, { pose: 'carry' }) + P(112, 186, { pose: 'carry' }) + R(26, 112, 108, 26, ACERO, 6, BORDE, 2) + R(32, 115, 96, 8, '#FFF3C4', 3) + tag(94, 30, 'Cargar entre tres', '#1565C0') + txt(94, 54, 'Máximo 1.600 litros', 12, '#B71C1C')),
    '15:3': () => Z(batidora(96, 188) + giro(266, 70) + P(42, 186, { pose: 'stop' }) + tag(160, 24, 'Detenida antes de cambiar marcha o drenar', '#D7262B', 256)),
    '15:4': () => Z(batidora(10, 186) + desenchufado(150, 110) + tag(90, 24, 'Detenga y desconecte', '#1565C0'))
  };
  (window.SI_CONT ? window.SI_CONT.temas : []).forEach(t => {
    const m = /^pts_lsi_(\d\d)$/.exec(t.id); if (!m) return;
    t.learn.forEach((l, i) => {
      const k = m[1] + ':' + (i + 1); if (!D[k]) return;
      const viejo = l.s, nuevo = 'pts_d_' + m[1] + '_' + (i + 1);
      S[nuevo] = D[k]; l.s = nuevo;
      t.quiz.forEach(q => { if (q.s === viejo) q.s = nuevo; });
      if (t.thumb === viejo) t.thumb = nuevo;
    });
  });
})();
