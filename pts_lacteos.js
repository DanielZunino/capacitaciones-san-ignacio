// Capacitaciones de los 14 Procedimientos de Trabajo Seguro (PTS) de Lácteos San Ignacio · Revisión 2026 (23-11-2026).
// Cada pregunta se responde en una lámina de su misma charla. Cada pregunta tiene 3 versiones.
(function () {
  window.SI_CONT = window.SI_CONT || { temas: [] };
  const L = a => '<ul>' + a.map(x => '<li>' + x + '</li>').join('') + '</ul>';
  // versión de pregunta: [pregunta, correcta, mala, mala, explicación]  ·  verdadero/falso: [afirmación, true|false, explicación]
  const V = v => v.length === 3 ? { q: v[0], vf: v[1], w: v[2] } : { q: v[0], o: [v[1], v[2], v[3]], w: v[4] };
  const P = (n, titulo, slides, preguntas) => {
    const id = 'pts_lsi_' + n;
    if (SI_CONT.temas.some(t => t.id === id)) return;
    SI_CONT.temas.push({ id, sec: 'pts', emp: ['lacteos'], title: 'PTS ' + n + ' · ' + titulo, thumb: slides[0][0], mins: 15,
      learn: slides.map(s => ({ s: s[0], t: s[1], x: Array.isArray(s[2]) ? L(s[2]) : s[2] })),
      quiz: preguntas.map(p => ({ s: p[0], v: p.slice(1).map(V) })) });
  };
  const PDF = f => '<p><a href="procedimientos/lacteos/' + encodeURIComponent(f) + '" target="_blank" rel="noopener">📄 Ver el procedimiento en PDF</a></p>';
  const ACC = 'Ante cualquier accidente o malestar: <b>detenga la tarea</b>, avise de inmediato a su jefatura o al Jefe de Planta y reciba primeros auxilios.';

  // ---------- 01 Laboratorio
  P('01', 'Laboratorio', [
    ['si_lq_qui_epp', 'Su protección en el laboratorio', 'Use botas de seguridad blancas, guantes de nitrilo, antiparras, cofia y mascarilla. En el análisis de grasa (<b>Gerber</b>) son obligatorios los <b>lentes o careta y las manguillas</b>.' + PDF('PTS L.S.I. 01 Laboratorio Revision 2026.pdf')],
    ['si_lq_hig_manos', 'Antes de partir', ['Deje el lugar limpio y ordenado.', 'Desinfecte mesones, pesas e implementos.', 'Lave sus manos. Entre muestra y muestra, sanitice con <b>alcohol al 70%</b>.', 'En el laboratorio <b>no se come ni se bebe</b>.']],
    ['si_lq_qui_hds', 'Ácido sulfúrico: mucho cuidado', ['Se dispensa con <b>dosificador o propipeta</b>, nunca con la boca.', 'En lugar ventilado y con la HDS a la mano.', 'Si toca la piel o los ojos: <b>abundante agua por 20 minutos</b> y aviso inmediato.']],
    ['si_lq_cor_cuchillo', 'Vidrio y elementos cortantes', ['Revise el material de vidrio antes de usarlo.', 'El vidrio trizado se desecha en un <b>contenedor rígido con tapa</b>.', 'Los vidrios pequeños se retiran <b>con papel</b>, nunca con esponja ni escobilla.']],
    ['si_lq_fr_camara', 'Sus controles del día', ['Cloro y pH del agua, desde dos llaves de salida.', 'Análisis de leche y control de pH y humedad de la producción.', 'Temperatura de las cámaras: <b>tres veces al día</b>.', ACC]]
  ], [
    ['si_lq_qui_epp', ['¿Qué debe usar para el análisis de grasa (Gerber)?', 'Lentes o careta y manguillas', 'Solo la cofia', 'Guantes de lana', 'El Gerber usa ácido: ojos y brazos deben ir protegidos.'],
      ['Va a hacer un Gerber y no tiene lentes ni careta. ¿Qué hace?', 'No lo hago hasta tener la protección', 'Lo hago rápido', 'Lo hago mirando de lado', 'Sin protección de ojos no se trabaja con ácido.'],
      ['Para el Gerber basta con la mascarilla.', false, 'Falso. Se exigen lentes o careta y manguillas.']],
    ['si_lq_hig_manos', ['¿Con qué sanitiza sus manos entre una muestra y otra?', 'Con alcohol al 70%', 'Con un paño seco', 'Con suero', 'Así no contamina la muestra siguiente.'],
      ['¿Se puede comer dentro del laboratorio?', 'No, nunca', 'Sí, lejos de las muestras', 'Sí, fuera de horario de análisis', 'Hay químicos y muestras: no se come ni se bebe.'],
      ['Antes de partir se desinfectan mesones, pesas e implementos.', true, 'Verdadero.']],
    ['si_lq_qui_hds', ['¿Cómo se mide el ácido sulfúrico?', 'Con dosificador o propipeta', 'Aspirando con la boca', 'Vaciando directo del envase', 'Nunca con la boca ni directo del envase.'],
      ['Le salta ácido a la piel. ¿Qué hace primero?', 'Lavo con abundante agua 20 minutos y aviso', 'Seco con un paño y sigo', 'Me pongo crema', 'El agua abundante frena la quemadura.'],
      ['El ácido se puede medir aspirando con la boca si se tiene cuidado.', false, 'Falso. Nunca con la boca.']],
    ['si_lq_cor_cuchillo', ['Encuentra un tubo de vidrio trizado. ¿Qué hace?', 'Lo desecho en un contenedor rígido con tapa', 'Lo uso hasta que se rompa', 'Lo boto a la basura común', 'El vidrio trizado corta: va a contenedor rígido.'],
      ['¿Cómo retira vidrios pequeños del mesón?', 'Con papel', 'Con la mano', 'Con la esponja de lavado', 'La esponja guarda los trozos y corta a otra persona.'],
      ['El material de vidrio se revisa antes de usarlo.', true, 'Verdadero.']],
    ['si_lq_fr_camara', ['¿Cuántas veces al día se revisa la temperatura de las cámaras?', 'Tres', 'Una', 'Solo si hay un reclamo', 'El procedimiento pide tres controles diarios.'],
      ['¿De cuántas llaves se toma la muestra de cloro del agua?', 'De dos llaves de salida', 'De una cualquiera', 'Del estanque de suero', 'Se muestrean dos llaves según planilla.'],
      ['La temperatura de las cámaras se revisa una vez por semana.', false, 'Falso. Tres veces al día.']]
  ]);

  // ---------- 02 Elaboración de queso fresco
  P('02', 'Elaboración de queso fresco', [
    ['si_lq_hig_ropa', 'Vístase para la tarea', 'Botas de seguridad blancas, pechera impermeable, cofia, mascarilla y cotona. Guantes térmicos para la pasteurización, y antiparras con guantes de nitrilo para los químicos. Protección auditiva cuando el ruido lo requiera.' + PDF('PTS L.S.I. 02 Elaboracion de Queso Fresco Revision 2026.pdf')],
    ['si_lq_qui_dilucion', 'Antes de llenar la tina', ['Desinfecte cañerías, tina, liras, paletas y mesones con ácido peracético: <b>1 ml por litro de agua</b>.', 'Revise que los moldes no estén <b>saltados ni con esquinas filudas</b>.', 'Agregue los insumos <b>sin inhalar el polvo</b>.']],
    ['si_lq_cor_lira', 'Lirado entre dos', ['El cuajo actúa <b>30 a 40 minutos</b>.', 'La cuajada se corta con la lira <b>entre dos personas</b>, una en cada extremo.', 'A paso controlado, sin doblar el tronco ni forzar.']],
    ['si_lq_pis_nocorrer', 'Moldeo: piso con suero', ['Los moldes filtran suero: camine con cuidado, sin correr.', 'Mangueras enrolladas y pasillos despejados.', 'Desuere cada molde <b>con las dos manos</b> y una rejilla.']],
    ['si_lq_ele_manos', 'Bombas y selladora', ['No manipule cables, enchufes ni paneles <b>con las manos mojadas</b>.', 'No use alargadores ni cables en mal estado.', 'Avise de inmediato cualquier falla. ' + ACC]]
  ], [
    ['si_lq_hig_ropa', ['¿Qué guantes usa en la pasteurización?', 'Guantes térmicos', 'Guantes de lana', 'Ninguno', 'Hay superficies y líquidos calientes.'],
      ['¿Qué EPP protege sus pies en la sala de queso?', 'Botas de seguridad blancas antideslizantes', 'Zapatillas', 'Zuecos abiertos', 'El piso está mojado y hay golpes.'],
      ['La pechera impermeable es parte del EPP de esta tarea.', true, 'Verdadero.']],
    ['si_lq_qui_dilucion', ['¿Cuánto ácido peracético se usa para desinfectar la tina?', '1 ml por litro de agua', '1 litro por litro de agua', 'Al ojo', 'La dosis es 1 ml por litro.'],
      ['Ve un molde saltado con un borde filudo. ¿Qué hace?', 'Lo retiro y no lo uso', 'Lo uso con cuidado', 'Lo pongo al final', 'Un molde en mal estado corta.'],
      ['Los insumos en polvo se agregan cuidando no inhalarlos.', true, 'Verdadero. Irritan vías respiratorias.']],
    ['si_lq_cor_lira', ['¿Cuántas personas cortan la cuajada con la lira?', 'Dos, una en cada extremo', 'Una sola, rápido', 'Las que quieran', 'Entre dos se evita el sobreesfuerzo.'],
      ['¿Cuánto actúa el cuajo antes de cortar?', '30 a 40 minutos', '5 minutos', 'Toda la jornada', 'El procedimiento indica 30 a 40 minutos.'],
      ['Si está apurado, puede lirar solo.', false, 'Falso. Se lira entre dos.']],
    ['si_lq_pis_nocorrer', ['Hay suero en el piso durante el moldeo. ¿Cómo se mueve?', 'Caminando con cuidado, sin correr', 'Corriendo para terminar antes', 'Saltando los charcos', 'El suero deja el piso resbaloso.'],
      ['¿Qué hace con las mangueras después de usarlas?', 'Las enrollo', 'Las dejo en el pasillo', 'Las amarro a la tina', 'Una manguera suelta obstaculiza el paso.'],
      ['Cada molde se desuera con las dos manos.', true, 'Verdadero.']],
    ['si_lq_ele_manos', ['Tiene las manos mojadas y debe encender la bomba. ¿Qué hace?', 'Me seco las manos primero', 'La enciendo igual', 'Uso un alargador', 'Agua y electricidad no se juntan.'],
      ['El cable de la bomba está pelado. ¿Qué hace?', 'No la uso y aviso', 'Le pongo cinta y sigo', 'Lo muevo con el pie', 'Lo repara personal autorizado.'],
      ['Está permitido usar alargadores junto a las tinas.', false, 'Falso. No se usan alargadores.']]
  ]);

  // ---------- 03 Quesos maduros
  P('03', 'Elaboración de quesos maduros', [
    ['si_lq_cor_lira', 'La tina: mantecoso, gouda y chanco', 'Llene la tina, agregue los insumos sin inhalar el polvo, deje actuar el cuajo <b>30 a 40 minutos</b> y lire <b>entre dos personas</b>. Use botas, pechera impermeable, cofia y mascarilla.' + PDF('PTS L.S.I. 03 Elaboracion de Quesos Maduros Revision 2026.pdf')],
    ['si_lq_cal_manguera', 'Lavado de la cuajada: agua caliente', ['El agua está entre <b>52 y 62 °C</b>: quema.', 'Use guantes térmicos y pechera impermeable.', 'Cierre las llaves al terminar.', 'Si se quema: agua fría abundante y no cubrir.']],
    ['si_lq_qui_epp', 'Soda cáustica en los paños', ['Los paños se lavan con solución caliente de <b>soda cáustica</b>.', 'Obligatorio: <b>guantes, antiparras y mascarilla</b>.', 'Nunca mezcle productos.']],
    ['si_lq_des_apilamiento', 'Prensado y moldes', ['No manipule la prensa cuando esté en funcionamiento.', 'Moldes vacíos en pallet: <b>máximo 10 de altura</b>.', 'Cargue los sacos de insumos de a uno.']],
    ['si_lq_des_transpaleta', 'Traslado a maduración', ['Peso máximo a mano: <b>25 kg hombres y 20 kg mujeres</b>.', 'Si pesa más, use transpaleta o pida ayuda.', 'No trepe por las repisas. ' + ACC]]
  ], [
    ['si_lq_cor_lira', ['¿Cuánto actúa el cuajo?', '30 a 40 minutos', '2 minutos', '3 horas', 'Son 30 a 40 minutos.'],
      ['¿Entre cuántas personas se corta la cuajada?', 'Dos', 'Una', 'Cuatro', 'Entre dos, sin sobreesfuerzo.'],
      ['Los insumos en polvo se agregan cuidando no inhalarlos.', true, 'Verdadero.']],
    ['si_lq_cal_manguera', ['¿A qué temperatura está el agua del lavado de cuajada?', 'Entre 52 y 62 °C, quema', 'Fría', 'Tibia, sin riesgo', 'A esa temperatura hay quemaduras.'],
      ['Se quema con agua caliente. ¿Qué hace?', 'Mojo con abundante agua fría y aviso', 'Me pongo una crema casera', 'Cubro bien y sigo', 'Agua fría y sin cubrir.'],
      ['Al terminar, las llaves de agua caliente quedan cerradas.', true, 'Verdadero.']],
    ['si_lq_qui_epp', ['¿Qué usa para lavar paños con soda cáustica?', 'Guantes, antiparras y mascarilla', 'Solo cofia', 'Las manos limpias', 'La soda cáustica quema piel y ojos.'],
      ['¿Puede mezclar soda cáustica con otro detergente?', 'No, nunca se mezclan', 'Sí, limpia mejor', 'Sí, si es poco', 'La mezcla puede generar gases peligrosos.'],
      ['La soda cáustica se puede manipular sin antiparras si es un momento.', false, 'Falso. Siempre con antiparras.']],
    ['si_lq_des_apilamiento', ['¿Hasta cuántos moldes de altura se apilan?', '10', '25', 'Lo que aguante', 'Máximo 10 moldes.'],
      ['La prensa está funcionando y hay un molde torcido. ¿Qué hace?', 'No meto las manos mientras funciona', 'Lo acomodo rápido', 'Lo empujo con el pie', 'No se interviene la prensa en funcionamiento.'],
      ['Los sacos de insumos se cargan de a uno.', true, 'Verdadero.']],
    ['si_lq_des_transpaleta', ['¿Cuál es el peso máximo a mano para un hombre?', '25 kg', '50 kg', '40 kg', '25 kg hombres y 20 kg mujeres.'],
      ['¿Cuál es el peso máximo a mano para una mujer?', '20 kg', '25 kg', '30 kg', '20 kg mujeres y 25 kg hombres.'],
      ['Está permitido trepar por las repisas para alcanzar un queso.', false, 'Falso. Nunca se trepa por las repisas.']]
  ]);

  // ---------- 04 Envasado de queso fresco
  P('04', 'Envasado de queso fresco', [
    ['si_lq_maq_linea', 'Prepare su estación', 'Desinfecte mesones, pesas e implementos (1 ml de ácido peracético por litro). Solo el <b>operador de máquina</b> enciende la Flow pack, instala el film y revisa la codificación.' + PDF('PTS L.S.I. 04 Envasado de Queso Fresco Revision 2026.pdf')],
    ['si_lq_des_transpaleta', 'Traer el pallet', ['El pallet se trae con transpaleta, <b>entre dos personas</b>.', 'Opere la transpaleta <b>solo si fue capacitado</b>.', 'Pasillos libres.']],
    ['si_lq_cor_direccion', 'Cuchillo y puruña', ['Corte siempre <b>alejando el filo del cuerpo</b>.', 'Use guante anticorte.', 'Si un utensilio tiene aristas filudas, repárelo o deséchelo.']],
    ['si_lq_maq_nointerv', 'Flow pack y selladora', ['No meta las manos en la máquina en movimiento.', 'No toque el panel con las manos mojadas.', 'Selladora manual: <b>con las dos manos</b>.', 'Si falla, avise de inmediato.']],
    ['si_lq_tm_pausas', 'Cuide muñecas y espalda', ['Haga las <b>pausas activas</b>.', 'De pie mucho rato: alterne la posición de los pies.', 'Máximo 25 kg hombres y 20 kg mujeres.', ACC]]
  ], [
    ['si_lq_maq_linea', ['¿Quién enciende y prepara la máquina Flow pack?', 'El operador de máquina', 'Cualquiera que llegue primero', 'Una visita', 'Solo el operador.'],
      ['¿Con qué dilución desinfecta mesones y pesas?', '1 ml de ácido peracético por litro', 'Cloro puro', 'Solo agua', 'Es la dilución del procedimiento.'],
      ['Los mesones se desinfectan antes de envasar.', true, 'Verdadero.']],
    ['si_lq_des_transpaleta', ['¿Cómo se trae el pallet desde la cámara?', 'Con transpaleta, entre dos personas', 'A pulso', 'Arrastrándolo solo', 'Así se evita golpes y sobreesfuerzo.'],
      ['No ha sido capacitado en la transpaleta. ¿Qué hace?', 'No la opero y aviso', 'La uso despacio', 'La uso solo un tramo', 'Solo la opera personal capacitado.'],
      ['Un pallet cargado se mueve entre dos personas.', true, 'Verdadero.']],
    ['si_lq_cor_direccion', ['¿Hacia dónde corta con el cuchillo?', 'Alejando el filo del cuerpo', 'Hacia el abdomen', 'Hacia la otra mano', 'Si resbala, no lo alcanza.'],
      ['¿Qué guante protege su mano al cortar?', 'El guante anticorte', 'El de lana', 'Ninguno', 'El anticorte reduce el daño.'],
      ['Un pote o utensilio con bordes filosos se sigue usando.', false, 'Falso. Se repara o se desecha.']],
    ['si_lq_maq_nointerv', ['El film se enreda con la máquina andando. ¿Qué hace?', 'No meto la mano; la detiene el operador', 'Lo saco rápido', 'Lo corto en movimiento', 'No se interviene en movimiento.'],
      ['¿Cómo se sella en la selladora manual?', 'Con las dos manos', 'Con una mano y la otra en la mordaza', 'Con el codo', 'Las dos manos afuera de la mordaza.'],
      ['El panel de la selladora se puede tocar con las manos mojadas.', false, 'Falso. Riesgo eléctrico.']],
    ['si_lq_tm_pausas', ['¿Para qué son las pausas activas?', 'Para cuidar muñecas, hombros y espalda', 'Para usar el celular', 'Para salir de la planta', 'El envasado repite movimientos.'],
      ['Lleva mucho rato de pie. ¿Qué conviene?', 'Alternar la posición de los pies', 'Cruzar las piernas y apoyarme en la máquina', 'Nada', 'Cambiar el apoyo descansa piernas y espalda.'],
      ['Si le hormiguea la mano, avisa a su jefatura.', true, 'Verdadero.']]
  ]);

  // ---------- 05 Ricotta
  P('05', 'Elaboración de ricotta', [
    ['si_lq_cal_ricotta', 'La olla: hasta 90 °C', 'El suero se calienta con vapor hasta <b>65 °C</b> (ahí entran sal y leche) y luego hasta <b>90 °C</b> (ahí entra el ácido cítrico). Use guantes térmicos, pechera impermeable y botas.' + PDF('PTS L.S.I. 05 Elaboracion de Ricotta Revision 2026.pdf')],
    ['si_lq_cal_vapor', 'Manguera de vapor', ['Revise mangueras y uniones <b>antes</b> de usarlas.', 'No trabaje sin verificar la conexión.', 'Mantenga distancia al liberar vapor.', 'Cierre las llaves al terminar.']],
    ['si_lq_qui_epp', 'Soda cáustica para el pH', ['El pH del suero se baja hasta <b>5,0</b> con soda cáustica.', 'Obligatorio: <b>guantes y antiparras</b>.', 'No mezcle productos químicos.']],
    ['si_lq_cal_quemadura', 'Si se quema', ['Enfríe con <b>abundante agua</b>.', 'No cubra la zona ni ponga cremas caseras.', ACC]],
    ['si_lq_tm_postura', 'Revolver y retirar', ['Alterne tareas y no doble el tronco al revolver.', 'Saque la ricotta con colador, con movimientos suaves.', 'Piso limpio de suero.', 'Ollas: lavado después de cada lote.']]
  ], [
    ['si_lq_cal_ricotta', ['¿Hasta qué temperatura se calienta el suero?', '90 °C', '30 °C', '45 °C', 'A 90 °C se agrega el ácido cítrico.'],
      ['¿Cuándo se agregan la sal y la leche?', 'A los 65 °C', 'Con el suero frío', 'Al final, en los moldes', 'A 65 °C.'],
      ['El suero de la olla puede causar quemaduras graves.', true, 'Verdadero.']],
    ['si_lq_cal_vapor', ['¿Qué hace antes de usar la manguera de vapor?', 'Reviso mangueras y uniones', 'Abro la llave al máximo', 'La apunto al piso sin mirar', 'Una unión suelta libera vapor.'],
      ['Ve una fuga de vapor en la unión. ¿Qué hace?', 'Me alejo y aviso', 'La aprieto con la mano', 'La envuelvo con un paño y sigo', 'El vapor quema de inmediato.'],
      ['Las llaves de vapor quedan cerradas al terminar.', true, 'Verdadero.']],
    ['si_lq_qui_epp', ['¿Qué usa al agregar soda cáustica?', 'Guantes y antiparras', 'Solo mascarilla de tela', 'Nada, es poca', 'Quema piel y ojos.'],
      ['¿Hasta qué pH se baja el suero?', '5,0', '12', 'No importa', 'El procedimiento indica pH 5,0.'],
      ['La soda cáustica se puede mezclar con otros químicos.', false, 'Falso. Nunca se mezclan.']],
    ['si_lq_cal_quemadura', ['¿Qué se hace primero ante una quemadura?', 'Enfriar con abundante agua', 'Poner pasta dental', 'Reventar las ampollas', 'El agua detiene el daño.'],
      ['¿Se debe cubrir la quemadura o ponerle crema casera?', 'No', 'Sí, con aceite', 'Sí, con un paño apretado', 'No se cubre ni se ponen cremas.'],
      ['Toda quemadura se avisa, aunque parezca pequeña.', true, 'Verdadero.']],
    ['si_lq_tm_postura', ['¿Cómo cuida la espalda al revolver?', 'No doblo el tronco y alterno tareas', 'Me agacho sobre la olla', 'Revuelvo con una mano estirada', 'Así se evita el sobreesfuerzo.'],
      ['¿Cómo se retira la ricotta?', 'Con colador y movimientos suaves', 'Con la mano', 'Volcando la olla', 'Evita salpicaduras calientes.'],
      ['Las ollas se lavan una vez al mes.', false, 'Falso. Después de cada lote.']]
  ]);

  // ---------- 06 Laminado manual
  P('06', 'Laminado de queso', [
    ['si_lq_maq_resguardo', 'Revise antes de laminar', 'Máquina bien armada y estable, con las <b>guías y protecciones superior e inferior del disco</b> puestas, enchufes en buen estado y piso limpio. Sin ellas no se trabaja.' + PDF('PTS L.S.I. 06 Laminado de Queso Revision 2026.pdf')],
    ['si_lq_cor_guante', 'Guante de malla de acero', ['Obligatorio en la <b>mano de apoyo</b>, con su sujetador.', 'Abra el envase con el filo <b>hacia afuera del cuerpo</b>.', 'Concentrado: <b>sin música, celular ni audífonos</b>.']],
    ['si_lq_maq_nointerv', 'Retiro de aserrín: 5 pasos', ['1. Brazo de empuje a la posición de inicio.', '2. Detenga la máquina con el botón.', '3. Espere que el disco <b>se detenga por completo</b>.', '4. Retire con la mano del guante de acero.', '5. Déjelo en una bolsa plástica.']],
    ['si_lq_maq_bloqueo', 'Aseo de la máquina', ['<b>Desenchufe</b> antes de limpiar.', 'No moje el motor ni partes eléctricas.', 'Use guantes de nitrilo secos.']],
    ['si_lq_des_transpaleta', 'Barras y postura', ['Una bandeja de 12 barras pesa <b>36 kg</b>: ayuda mecánica o dos personas.', 'Rote de puesto al terminar el laminado.', ACC]]
  ], [
    ['si_lq_maq_resguardo', ['Falta la protección del disco. ¿Qué hace?', 'No lamino y aviso', 'Lamino con más cuidado', 'Pongo un cartón', 'Sin protecciones no se opera.'],
      ['¿Qué revisa antes de encender?', 'Armado, protecciones, enchufes y piso', 'Solo que encienda', 'Nada, ya se usó ayer', 'Se revisa cada vez.'],
      ['Las protecciones del disco se pueden sacar para ir más rápido.', false, 'Falso. Nunca.']],
    ['si_lq_cor_guante', ['¿Qué guante usa para laminar?', 'Malla de acero en la mano de apoyo', 'Látex', 'Ninguno', 'Es la mano más cercana al disco.'],
      ['¿Puede laminar escuchando música con audífonos?', 'No, sin audífonos ni celular', 'Sí, con uno puesto', 'Sí, si es baja', 'La distracción corta.'],
      ['El envase se abre con el filo hacia afuera del cuerpo.', true, 'Verdadero.']],
    ['si_lq_maq_nointerv', ['¿Qué hace antes de retirar el aserrín?', 'Detengo y espero que el disco pare por completo', 'Lo saco con el disco girando', 'Lo soplo', 'El disco sigue girando tras apagar.'],
      ['¿Con qué mano retira el aserrín?', 'Con la del guante de acero', 'Con la mano desnuda', 'Con el cuchillo y el disco andando', 'Es la mano protegida.'],
      ['Apenas presiona el botón ya puede acercar la mano al disco.', false, 'Falso. Hay que esperar que se detenga.']],
    ['si_lq_maq_bloqueo', ['¿Qué hace antes de limpiar la laminadora?', 'La desenchufo', 'La dejo en velocidad baja', 'Le tiro agua', 'Sin energía no puede partir.'],
      ['¿Se puede mojar el motor al lavar?', 'No', 'Sí, con manguera', 'Sí, si está caliente', 'Riesgo eléctrico y daño.'],
      ['El espesor se deja en 0 al terminar y se desenchufa para el aseo.', true, 'Verdadero.']],
    ['si_lq_des_transpaleta', ['¿Cómo mueve una bandeja de 36 kg?', 'Con ayuda mecánica o entre dos', 'Solo, rápido', 'Solo, contra el pecho', 'Supera el peso máximo de una persona.'],
      ['¿Por qué se rota de puesto?', 'Para no repetir el mismo movimiento todo el día', 'Para descansar del EPP', 'No tiene motivo', 'Reduce lesiones por repetición.'],
      ['Una persona sola puede cargar 36 kg.', false, 'Falso. Máximo 25 kg hombres y 20 kg mujeres.']]
  ]);

  // ---------- 07 Envasado de ricotta
  P('07', 'Envasado de ricotta', [
    ['si_lq_maq_puntos', 'Batidora de ricotta', 'Antes de echar la ricotta, verifique que la batidora <b>no esté funcionando</b>. Bata 10 a 20 minutos y <b>deténgala antes de retirar el revolvedor</b>. No exponga las manos al bajar la tapa.' + PDF('PTS L.S.I. 07 Envasado de Ricotta Revision 2026.pdf')],
    ['si_lq_maq_bloqueo', 'Limpieza del equipo', ['<b>Detenga y desenergice</b> antes de limpiar.', 'Mantenga las guardas instaladas.', 'Nunca meta las manos con el equipo en marcha.']],
    ['si_lq_maq_linea', 'Selladoras', ['Las selladoras están <b>calientes</b>.', 'Tómelas desde la manilla.', 'Bolsa de 1 kg: sellar con las dos manos.', 'Pote 200 g: soltar el botón y girar antes de retirar.']],
    ['si_lq_tm_envasado', 'La olla y los canastillos', ['La olla con producto se toma <b>entre dos personas</b>.', 'Déjela a una altura cómoda.', 'Haga pausas activas.']],
    ['si_lq_des_transpaleta', 'A cámara de despacho', ['Pallets con transpaleta.', 'Máximo 25 kg hombres y 20 kg mujeres.', 'Calzado antideslizante y pasillos libres.', ACC]]
  ], [
    ['si_lq_maq_puntos', ['Antes de echar la ricotta a la batidora, ¿qué verifica?', 'Que no esté funcionando', 'Que gire a máxima velocidad', 'Nada', 'Con el equipo andando puede atrapar.'],
      ['¿Cuándo retira el revolvedor?', 'Con la batidora detenida', 'Mientras gira', 'Con una sola mano y andando', 'Primero se detiene.'],
      ['Se puede emparejar la ricotta con la mano mientras bate.', false, 'Falso. Nunca con el equipo en marcha.']],
    ['si_lq_maq_bloqueo', ['¿Qué hace antes de limpiar la batidora?', 'La detengo y la desenergizo', 'La limpio andando', 'La tapo con un paño', 'Sin energía no parte.'],
      ['Falta una guarda del equipo. ¿Qué hace?', 'No lo uso y aviso', 'Lo uso igual', 'La reemplazo con cartón', 'Las guardas son obligatorias.'],
      ['Las guardas se mantienen instaladas.', true, 'Verdadero.']],
    ['si_lq_maq_linea', ['¿Por dónde toma la selladora?', 'Por la manilla', 'Por la barra que sella', 'Por cualquier parte', 'La zona de sellado quema.'],
      ['¿Cómo sella la bolsa de 1 kg?', 'Con las dos manos y sin restos en el borde', 'Con una mano dentro de la mordaza', 'Soplando la bolsa', 'Manos fuera de la mordaza.'],
      ['La selladora puede quemar.', true, 'Verdadero.']],
    ['si_lq_tm_envasado', ['¿Cómo se toma la olla con ricotta?', 'Entre dos personas', 'Una sola', 'Arrastrándola por el piso', 'Pesa mucho para una persona.'],
      ['¿Dónde se deja la olla para envasar?', 'A una altura que facilite el envasado', 'En el piso', 'Al borde de un mesón', 'Evita doblar la espalda.'],
      ['Envasar mucho rato seguido no afecta las muñecas.', false, 'Falso. Por eso hay pausas activas.']],
    ['si_lq_des_transpaleta', ['¿Con qué lleva los pallets a despacho?', 'Con transpaleta', 'A pulso', 'En los brazos entre tres', 'La transpaleta evita el sobreesfuerzo.'],
      ['¿Peso máximo a mano para una mujer?', '20 kg', '35 kg', '25 kg', '20 kg mujeres, 25 kg hombres.'],
      ['Los pasillos deben quedar libres.', true, 'Verdadero.']]
  ]);

  // ---------- 09 Sala de lavado
  P('09', 'Lavado de moldes y canastillos', [
    ['si_lq_qui_epp', 'Protección completa', 'Botas, pechera impermeable, guantes y <b>mascarilla para gases durante todo el lavado con máquina</b>. En el lavado ácido, además, <b>careta o lentes de seguridad</b>.' + PDF('PTS L.S.I. 09 Sala de Lavado de Moldes y Canastillos Revision 2026.pdf')],
    ['si_lq_qui_dilucion', 'Preparar las soluciones', ['El producto se añade <b>al agua, nunca el agua al producto</b>.', 'No deje restos de detergente en el piso.', 'Lavaojos y HDS siempre disponibles.']],
    ['si_lq_ele_tablero', 'La máquina lavadora', ['Se enciende desde el tablero.', 'Revise enchufes y conductores e informe de inmediato cualquier falla.', 'No toque el panel con las manos mojadas.', 'Un operador ingresa al inicio y otro recibe al final.']],
    ['si_lq_qui_piel', 'Salpicaduras de ácido', ['Saque los moldes de la solución <b>sin salpicar</b>.', 'Si cae a los ojos o la piel: <b>agua abundante por 20 minutos</b> y aviso.', ACC]],
    ['si_lq_des_apilamiento', 'Apilado y orden', ['Columnas de canastillos de <b>hasta 10</b>.', 'Sin canastillos en los pasillos.', 'Molde con arista cortante: se desecha o repara.', 'Para cargas pesadas, pida ayuda.']]
  ], [
    ['si_lq_qui_epp', ['¿Qué usa además en el lavado ácido?', 'Careta o lentes de seguridad', 'Gorro de lana', 'Nada más', 'El ácido puede saltar al rostro.'],
      ['¿Cuándo usa la mascarilla para gases en la lavadora?', 'Durante todo el lavado', 'Solo al final', 'Solo si hay olor muy fuerte', 'Los vapores se acumulan.'],
      ['La pechera impermeable protege de agua caliente y químicos.', true, 'Verdadero.']],
    ['si_lq_qui_dilucion', ['¿Cómo se prepara una solución química?', 'Añadiendo el producto al agua', 'Echando agua sobre el producto puro', 'Mezclando dos productos', 'Al revés puede salpicar.'],
      ['¿Qué hace con detergente derramado en el piso?', 'Lo limpio de inmediato', 'Lo dejo secar', 'Lo cubro con un canastillo', 'Deja el piso resbaloso.'],
      ['Las HDS deben estar disponibles donde se usan los químicos.', true, 'Verdadero.']],
    ['si_lq_ele_tablero', ['La lavadora hace una falla eléctrica. ¿Qué hace?', 'Aviso de inmediato', 'Abro el tablero', 'La golpeo', 'La revisa personal autorizado.'],
      ['¿Puede tocar el panel con las manos mojadas?', 'No', 'Sí, con cuidado', 'Sí, con guantes mojados', 'Riesgo eléctrico.'],
      ['Antes de usar la máquina se revisan enchufes y conductores.', true, 'Verdadero.']],
    ['si_lq_qui_piel', ['Le salta solución ácida al ojo. ¿Qué hace?', 'Lavaojos con abundante agua 20 minutos y aviso', 'Me froto el ojo', 'Sigo y lo veo al salir', 'El enjuague largo evita el daño.'],
      ['¿Cómo se sacan los moldes de la solución ácida?', 'Con cuidado, sin salpicar', 'Tirándolos al mesón', 'Sacudiéndolos', 'Las salpicaduras queman.'],
      ['Con 10 segundos de enjuague basta.', false, 'Falso. Son 20 minutos.']],
    ['si_lq_des_apilamiento', ['¿Hasta cuántos canastillos por columna se reciben?', 'Hasta 10', 'Hasta 30', 'Sin límite', 'Columnas más altas se vienen abajo.'],
      ['Hay un molde con arista cortante. ¿Qué hace?', 'Lo separo para desechar o reparar', 'Lo lavo sin guantes', 'Lo devuelvo a producción', 'Puede cortar a otra persona.'],
      ['Se pueden dejar canastillos en el pasillo por un rato.', false, 'Falso. Los pasillos quedan libres.']]
  ]);

  // ---------- 10 Bodega de maduración
  P('10', 'Bodega de maduración', [
    ['si_lq_fr_ropa', 'Abríguese para la cámara', 'Chaqueta térmica, guantes, botas de seguridad y cofia. Revise que las barras traigan identificación, fecha y número de tina.' + PDF('PTS L.S.I. 10 Bodega de Maduracion Revision 2026.pdf')],
    ['si_lq_tm_moldeo', 'Subir y bajar barras', ['Entre <b>dos personas</b>: una pasa y otra posiciona.', 'Coordinen antes de subir o bajar.', 'Las bandejas llegan a pesar 36 kg.']],
    ['si_lq_fr_camara', 'Escalera, nunca las repisas', ['Use la escalera en buen estado y asegurada.', 'Suba <b>de a una persona y con tres puntos de apoyo</b>.', '<b>Nunca</b> trepe por las repisas.']],
    ['si_lq_fr_tiempo', 'El frío', ['Limite el tiempo dentro y haga pausas fuera.', 'Avise ante cualquier malestar.', 'Abra las puertas desde las manillas.']],
    ['si_lq_fr_pallets', 'Orden en la bodega', ['Sin canastillos ni elementos en los pasillos.', 'Lo más antiguo sale primero.', ACC]]
  ], [
    ['si_lq_fr_ropa', ['¿Qué usa para trabajar en la cámara?', 'Chaqueta térmica y guantes', 'Polera', 'Solo pechera', 'Protege del frío.'],
      ['¿Qué datos deben traer las barras?', 'Identificación, fecha y número de tina', 'Solo el color', 'Ninguno', 'Se revisan al recibirlas.'],
      ['La chaqueta térmica es parte del EPP de la bodega.', true, 'Verdadero.']],
    ['si_lq_tm_moldeo', ['¿Cómo se suben las barras?', 'Entre dos: una pasa y otra posiciona', 'Lanzándolas', 'Una sola persona con la bandeja completa', 'Evita golpes y sobreesfuerzo.'],
      ['¿Qué hacen antes de subir juntos una bandeja?', 'Coordinarse', 'Apurarse', 'Nada', 'Sin coordinación la carga se suelta.'],
      ['Una bandeja de 36 kg la sube una sola persona.', false, 'Falso. Entre dos.']],
    ['si_lq_fr_camara', ['Necesita alcanzar una repisa alta. ¿Qué usa?', 'La escalera asegurada', 'Las repisas como peldaños', 'Un canastillo invertido', 'Nunca se trepa.'],
      ['¿Cuántas personas suben a la vez por la escalera?', 'Una', 'Dos', 'Tres', 'De a una y con tres puntos de apoyo.'],
      ['Trepar por las repisas está permitido si son firmes.', false, 'Falso. Nunca.']],
    ['si_lq_fr_tiempo', ['Siente mucho frío y manos dormidas. ¿Qué hace?', 'Salgo y aviso', 'Aguanto hasta terminar', 'Me saco los guantes', 'El frío reduce fuerza y atención.'],
      ['¿Desde dónde abre la puerta de la cámara?', 'Desde la manilla', 'Desde el borde', 'Con el pie', 'En el borde se aprietan las manos.'],
      ['Conviene hacer pausas fuera de la cámara.', true, 'Verdadero.']],
    ['si_lq_fr_pallets', ['¿Qué barras salen primero?', 'Las más antiguas', 'Las más nuevas', 'Cualquiera', 'Orden por fecha.'],
      ['¿Qué hace con un canastillo en medio del pasillo?', 'Lo retiro a su lugar', 'Lo salto', 'Lo dejo para el otro turno', 'El paso debe estar libre.'],
      ['Los pasillos de la bodega se mantienen libres.', true, 'Verdadero.']]
  ]);

  // ---------- 11 Bodega de despacho
  P('11', 'Bodega de despacho', [
    ['si_lq_fr_ropa', 'Su protección en despacho', 'Chaqueta térmica, guantes, botas de seguridad y, donde circulan camiones, <b>chaleco reflectante</b>.' + PDF('PTS L.S.I. 11 Bodega de Despacho Revision 2026.pdf')],
    ['si_lq_des_apilamiento', 'Orden FIFO y pedidos', ['Cuente y revise con la guía de producción.', 'Lo más antiguo sale primero.', 'Queso chacra 450 g: <b>máximo 10 cajas de altura</b>.', 'Cada pallet se envuelve con film.']],
    ['si_lq_des_transpaleta', 'Transpaleta', ['Úsela <b>solo si fue capacitado</b>.', 'Cuidado con golpes y atrapamientos.', 'Pasillos libres.']],
    ['si_lq_des_retroceso', 'Camiones', ['<b>No pase detrás</b> del camión en maniobra.', 'Camine por las vías peatonales.', 'Use chaleco reflectante.']],
    ['si_lq_fr_tiempo', 'Frío y orden', ['Limite el tiempo en cámara y avise ante cualquier malestar.', 'Máximo 25 kg hombres y 20 kg mujeres.', ACC]]
  ], [
    ['si_lq_fr_ropa', ['¿Qué usa donde circulan camiones?', 'Chaleco reflectante', 'Audífonos', 'Delantal de tela', 'El conductor debe verlo.'],
      ['¿Qué lo protege del frío de la cámara?', 'La chaqueta térmica', 'La mascarilla', 'Las antiparras', 'Es el EPP para frío.'],
      ['El calzado de seguridad se usa en despacho.', true, 'Verdadero.']],
    ['si_lq_des_apilamiento', ['¿Altura máxima de cajas de queso chacra 450 g?', '10 cajas', '20 cajas', 'Sin límite', 'Más alto se desarma.'],
      ['¿Qué producto despacha primero?', 'El más antiguo (FIFO)', 'El más nuevo', 'El que esté más cerca', 'Primero en entrar, primero en salir.'],
      ['Cada pallet se envuelve con film antes de cargarlo.', true, 'Verdadero.']],
    ['si_lq_des_transpaleta', ['¿Quién puede usar la transpaleta?', 'Quien fue capacitado', 'Cualquiera', 'El chofer de la visita', 'Requiere capacitación.'],
      ['¿Qué riesgo tiene la transpaleta?', 'Golpes y atrapamientos', 'Ninguno', 'Solo ruido', 'Por eso se opera con cuidado.'],
      ['Sin capacitación se puede usar para tramos cortos.', false, 'Falso.']],
    ['si_lq_des_retroceso', ['Un camión está retrocediendo. ¿Qué hace?', 'No paso por detrás y espero', 'Paso rápido por detrás', 'Me paro detrás para guiarlo sin que me vea', 'El conductor no ve atrás.'],
      ['¿Por dónde camina en el área de carga?', 'Por las vías peatonales', 'Por donde sea más corto', 'Entre el camión y el andén', 'Peatones separados de vehículos.'],
      ['Se puede pasar detrás del camión si va lento.', false, 'Falso. Nunca en maniobra.']],
    ['si_lq_fr_tiempo', ['Se siente mal dentro de la cámara. ¿Qué hace?', 'Salgo y aviso', 'Sigo trabajando', 'Me siento adentro a esperar', 'Se avisa de inmediato.'],
      ['¿Peso máximo a mano para un hombre?', '25 kg', '45 kg', '60 kg', '25 kg hombres y 20 kg mujeres.'],
      ['Se limita el tiempo de permanencia en cámara.', true, 'Verdadero.']]
  ]);

  // ---------- 12 Cuchillos
  P('12', 'Uso y manejo de cuchillos', [
    ['si_lq_cor_cuchillo', 'Antes de usarlo', 'Revise el cuchillo: filo y mango en buen estado. Úselo <b>solo para lo que fue hecho</b>, no para raspar. Use guante anticorte cuando las manos queden expuestas.' + PDF('PTS L.S.I. 12 Uso y Manejo de Cuchillos Revision 2026.pdf')],
    ['si_lq_cor_direccion', 'Al cortar', ['En dirección <b>contraria al cuerpo</b>, sin tirones.', 'Sujete firme el cuchillo y la pieza.', 'Vista en el punto de corte: si lo llaman, <b>detenga el trabajo</b>.', 'Distancia con los compañeros.']],
    ['si_lq_cor_cae', 'Si se cae', 'No intente atraparlo. Retire manos y pies y déjelo caer.'],
    ['si_lq_cor_funda', 'Guardar, pasar y trasladar', ['Para entregarlo, <b>déjelo sobre la mesa</b> más cercana.', 'Guárdelo en su estuche.', 'En la mesa, ni mango ni punta sobresalen.', 'Al trasladarlo: punta abajo, filo atrás, <b>nunca en el bolsillo</b>.']],
    ['si_lq_cor_herida', 'Si se corta', ACC]
  ], [
    ['si_lq_cor_cuchillo', ['¿Qué hace antes de usar el cuchillo?', 'Lo reviso', 'Lo pruebo en mi dedo', 'Nada', 'Filo y mango en buen estado.'],
      ['¿Se puede raspar con el filo?', 'No', 'Sí, siempre', 'Sí, si es rápido', 'No es para lo que fue hecho.'],
      ['El guante anticorte se usa cuando las manos quedan expuestas.', true, 'Verdadero.']],
    ['si_lq_cor_direccion', ['Lo llaman mientras corta. ¿Qué hace?', 'Detengo el corte y luego atiendo', 'Contesto mirando para otro lado', 'Corto más rápido', 'La vista va en el corte.'],
      ['¿Hacia dónde corta?', 'Contrario al cuerpo', 'Hacia usted', 'Hacia el compañero', 'Si resbala, no alcanza a nadie.'],
      ['Cortar dando tirones da más control.', false, 'Falso. Sin tirones.']],
    ['si_lq_cor_cae', ['Se le cae el cuchillo. ¿Qué hace?', 'Lo dejo caer y retiro manos y pies', 'Lo atrapo en el aire', 'Lo freno con el pie', 'Atraparlo corta la mano.'],
      ['¿Cuándo recoge un cuchillo caído?', 'Cuando está quieto, desde el mango', 'Mientras rebota', 'Desde la hoja', 'Nunca en movimiento.'],
      ['Conviene atrapar el cuchillo antes de que toque el piso.', false, 'Falso.']],
    ['si_lq_cor_funda', ['¿Cómo le pasa el cuchillo a un compañero?', 'Lo dejo en la mesa y él lo toma', 'Con la punta hacia él', 'Lanzándolo suave', 'No se pasa de mano en mano.'],
      ['¿Cómo lo traslada?', 'Punta abajo y filo atrás', 'En el bolsillo de la pechera', 'Con la punta al frente', 'Nunca en el bolsillo.'],
      ['Cuando no se usa, se guarda en su estuche.', true, 'Verdadero.']],
    ['si_lq_cor_herida', ['Se corta un dedo, poco. ¿Qué hace?', 'Aviso de inmediato y recibo primeros auxilios', 'Me pongo cinta y sigo', 'Lo cuento al otro día', 'Todo corte se avisa.'],
      ['¿A quién avisa primero?', 'A mi jefatura o al Jefe de Planta', 'A nadie', 'A una visita', 'Ellos gestionan la atención.'],
      ['Con una herida abierta se puede seguir manipulando queso.', false, 'Falso. Primero la atención y la protección de la herida.']]
  ]);

  // ---------- 13 Mantequilla
  P('13', 'Elaboración de mantequilla', [
    ['si_lq_tm_moldeo', 'Cargar la crema: entre tres', 'La crema se trae con transpaleta y se carga en la mantequillera entre <b>tres operadores</b>: uno sostiene atrás, otro al centro y otro vierte. Ponga la <b>barrera de seguridad</b> antes de partir.' + PDF('PTS L.S.I. 13 Elaboracion de Mantequilla Revision 2026.pdf')],
    ['si_lq_maq_descrem', 'Batido y drenaje', ['Detenga y <b>espere que deje de girar</b> antes de abrir la llave de despiche.', 'No use ropa suelta ni accesorios.', 'No toque el panel con las manos mojadas.']],
    ['si_lq_cor_guante', 'Panificadora', ['Tiene cuchillas y rodillos: riesgo de <b>atrapamiento y amputación</b>.', 'Guardas siempre instaladas.', 'Guante anticorte al manipular cuchillas.', 'Se lava <b>apagada y desarmada</b>.']],
    ['si_lq_pis_derrame', 'Masa y suero en el piso', ['Seque o señalice de inmediato.', 'Mantenga el tránsito despejado.']],
    ['si_lq_fr_tiempo', 'Manos, frío y aviso', ['Descanse las manos 2 minutos si lo necesita.', 'Más de una hora en cámara: abríguese y salga.', ACC]]
  ], [
    ['si_lq_tm_moldeo', ['¿Cuántos operadores cargan la crema?', 'Tres', 'Uno', 'Los que estén libres, sin orden', 'Uno atrás, uno al centro y uno vierte.'],
      ['¿Qué se coloca antes de dar inicio a la mantequillera?', 'La barrera de seguridad', 'Un canastillo', 'Nada', 'Sin barrera no se opera.'],
      ['Una persona sola puede vaciar el contenedor de crema.', false, 'Falso. Entre tres.']],
    ['si_lq_maq_descrem', ['¿Cuándo abre la llave de despiche?', 'Cuando dejó de girar', 'Mientras gira', 'Antes de partir a toda velocidad', 'Primero se detiene por completo.'],
      ['¿Puede trabajar con mangas o ropa suelta?', 'No', 'Sí', 'Sí, si está lejos un poco', 'La ropa suelta se engancha.'],
      ['El panel no se toca con las manos mojadas.', true, 'Verdadero.']],
    ['si_lq_cor_guante', ['¿Cómo se lava la panificadora?', 'Apagada y desarmada', 'En marcha', 'Encendida pero detenida', 'Sin energía no puede partir.'],
      ['¿Cuál es el principal riesgo de la panificadora?', 'Atrapamiento y corte profundo', 'Ruido solamente', 'Ninguno', 'Tiene rodillos y cuchillas.'],
      ['Las guardas se sacan para envasar más rápido.', false, 'Falso. Nunca.']],
    ['si_lq_pis_derrame', ['Cae mantequilla al piso. ¿Qué hace?', 'La retiro o señalizo de inmediato', 'La esquivo', 'La dejo hasta el final del turno', 'El piso queda resbaloso.'],
      ['¿Qué pasa si hay masa en el piso?', 'Cualquiera puede resbalar', 'Nada', 'Mejora el agarre', 'Por eso se limpia al momento.'],
      ['La zona húmeda se señaliza de inmediato.', true, 'Verdadero.']],
    ['si_lq_fr_tiempo', ['Lleva más de una hora en la cámara. ¿Qué hace?', 'Me abrigo y salgo', 'Sigo hasta terminar', 'Me saco la chaqueta', 'El exceso de frío afecta el cuerpo.'],
      ['Se le cansan las manos al envasar. ¿Qué hace?', 'Las descanso 2 minutos', 'Aprieto más fuerte', 'Me aguanto todo el turno', 'El procedimiento lo permite.'],
      ['El dolor en las manos se avisa a la jefatura.', true, 'Verdadero.']]
  ]);

  // ---------- 14 Laminadora automática
  P('14', 'Laminadora automática de queso', [
    ['si_lq_maq_estop', 'Revisión previa', 'Máquina limpia, fija y estable, con <b>protecciones superiores e inferiores</b> y <b>botón de parada de emergencia</b>. Revise cables y que el piso esté seco.' + PDF('PTS L.S.I. 14 Operacion de Laminadora Automatica de Queso Revision 2026.pdf')],
    ['si_lq_maq_autorizado', 'Operación', ['Barras solo en la <b>zona de carga habilitada</b>.', 'Manos fuera de las zonas de corte y partes móviles.', 'Supervise desde una posición segura, sin celular ni audífonos.', 'Retire el producto <b>solo cuando terminó el ciclo</b>.']],
    ['si_lq_maq_reporta', 'Ruido, vibración o atasco', ['Presione la <b>parada de emergencia</b>.', 'Avise de inmediato.', 'No intente destrabar con la máquina en funcionamiento.']],
    ['si_lq_maq_bloqueo', 'Aseo', ['Apague y <b>desconecte</b>.', 'Confirme que el corte esté totalmente detenido.', 'Guante de malla en la zona del cuchillo.', 'No moje motor ni panel, ni desmonte protecciones.']],
    ['si_lq_des_transpaleta', 'Barras', ['Bandeja de 12 barras: <b>36 kg</b>. Ayuda mecánica o dos personas.', 'Abra el envase cortando lejos del cuerpo.', ACC]]
  ], [
    ['si_lq_maq_estop', ['¿Qué botón debe revisar antes de operar?', 'El de parada de emergencia', 'Ninguno', 'El de la luz', 'Debe funcionar antes de partir.'],
      ['La máquina se mueve o tiene holguras. ¿Qué hace?', 'No la opero y aviso', 'La sujeto con la mano', 'La uso más lento', 'Debe estar fija y estable.'],
      ['Las protecciones del sistema de corte deben estar instaladas.', true, 'Verdadero.']],
    ['si_lq_maq_autorizado', ['¿Cuándo retira el queso laminado?', 'Cuando terminó el ciclo de corte', 'Mientras corta', 'En cualquier momento', 'Con el ciclo activo hay corte.'],
      ['¿Dónde se ponen las barras?', 'En la zona de carga habilitada', 'Junto al cuchillo', 'Por donde salga más rápido', 'Así las manos quedan lejos del corte.'],
      ['Puede operar la máquina mirando el celular.', false, 'Falso.']],
    ['si_lq_maq_reporta', ['La máquina se atasca. ¿Qué hace primero?', 'Parada de emergencia y aviso', 'Meto la mano', 'Empujo con otra barra', 'Primero se detiene.'],
      ['Escucha un ruido raro. ¿Qué corresponde?', 'Detener y avisar', 'Subir la velocidad', 'Seguir hasta terminar', 'Un ruido anormal indica falla.'],
      ['Se puede destrabar con la máquina andando si es con cuidado.', false, 'Falso. Nunca.']],
    ['si_lq_maq_bloqueo', ['¿Qué hace antes de limpiarla?', 'La apago y la desconecto', 'La dejo en pausa', 'Le saco las protecciones andando', 'Sin energía no puede partir.'],
      ['¿Qué guante usa al limpiar la zona del cuchillo?', 'El de malla anticorte', 'Ninguno', 'Uno de tela', 'El cuchillo corta aun detenido.'],
      ['El motor y el panel no se mojan.', true, 'Verdadero.']],
    ['si_lq_des_transpaleta', ['¿Cómo mueve una bandeja de 36 kg?', 'Con ayuda mecánica o entre dos', 'Solo', 'Arrastrándola', 'Supera el máximo por persona.'],
      ['¿Cómo abre el envase del queso?', 'Cortando lejos del cuerpo', 'Cortando hacia el abdomen', 'Con la cuchilla de la máquina', 'El filo va hacia afuera.'],
      ['36 kg es un peso permitido para una sola persona.', false, 'Falso.']]
  ]);

  // ---------- 15 Batidora de mantequilla
  P('15', 'Batidora de mantequilla', [
    ['si_lq_maq_resguardo', 'Sin barrera no se opera', 'Antes de usar la batidora de trompo (1.600 litros) revise la <b>barrera de seguridad</b>, las palancas, la botonera, la tapa de la caja de engranajes y que el cable no cruce el paso.<p><a href="procedimientos/lacteos/Charla%20Batidora%20de%20Mantequilla.html" target="_blank" rel="noopener">🎮 Ver la máquina en la charla didáctica</a></p>' + PDF('PTS L.S.I. 15 Operacion de Batidora de Mantequilla Revision 2026.pdf')],
    ['si_lq_maq_puntos', 'Carga y partida', ['Carguen la crema <b>entre tres</b>, sin pasar de 1.600 litros.', 'Nunca meta manos ni herramientas al trompo.', 'Tapa cerrada con seguros y <b>barrera abajo</b> antes de partir.', 'Verde parte, rojo detiene.']],
    ['si_lq_maq_descrem', 'Cambiar velocidad y drenar', ['<b>Pare la máquina antes de cambiar la marcha.</b>', 'Nadie dentro del giro del trompo ni apoyado en la barrera.', 'Para drenar o descargar: detenida por completo.']],
    ['si_lq_maq_bloqueo', 'Lavado', ['<b>Detenga y desconecte</b> antes de lavar.', 'No introduzca manos ni cuerpo si otra persona puede accionar la botonera.', 'Guantes, antiparras y pechera con detergentes.']],
    ['si_lq_pis_derrame', 'Piso y canaleta', ['Seque de inmediato suero y agua.', 'Rejilla del desagüe en su lugar.', ACC]]
  ], [
    ['si_lq_maq_resguardo', ['La barrera de seguridad no está. ¿Qué hace?', 'No opero la máquina y aviso', 'La uso a baja velocidad', 'Pongo una cinta', 'Sin barrera no se opera.'],
      ['¿Cómo debe quedar el cable eléctrico?', 'Fuera de la zona de tránsito', 'Cruzando el pasillo', 'En el desagüe', 'Evita tropiezos y contacto con agua.'],
      ['La barrera se puede dejar arriba mientras el trompo gira.', false, 'Falso. Va abajo antes de partir.']],
    ['si_lq_maq_puntos', ['¿Qué hace antes de presionar el botón verde?', 'Cierro la tapa y bajo la barrera', 'Meto la mano a revisar la crema', 'Nada', 'Primero se cierra y protege.'],
      ['¿Qué botón detiene la máquina?', 'El rojo', 'El verde', 'Ninguno, se desenchufa siempre', 'Verde parte, rojo detiene.'],
      ['Se puede revolver la crema con una paleta mientras gira.', false, 'Falso. Nada entra al trompo.']],
    ['si_lq_maq_descrem', ['Quiere cambiar de velocidad. ¿Qué hace?', 'Detengo la máquina por completo y luego muevo las palancas', 'Muevo las palancas girando', 'Freno el trompo con la mano', 'Lo indica la placa de la máquina.'],
      ['¿Cuándo descarga la mantequilla?', 'Con la máquina detenida', 'Con el trompo girando lento', 'Con la barrera abajo y girando', 'Siempre detenida.'],
      ['Puede apoyarse en la barrera mientras el trompo gira.', false, 'Falso.']],
    ['si_lq_maq_bloqueo', ['¿Qué hace antes de lavar la batidora?', 'La detengo y la desconecto', 'La lavo girando', 'La dejo conectada por si acaso', 'Así nadie la puede accionar.'],
      ['¿Qué usa al lavar con detergente ácido?', 'Guantes, antiparras y pechera', 'Solo cofia', 'Nada', 'El ácido quema.'],
      ['Se puede entrar al trompo aunque esté conectada si alguien cuida la botonera.', false, 'Falso. Debe estar desconectada.']],
    ['si_lq_pis_derrame', ['Cae suero al piso al drenar. ¿Qué hace?', 'Lo seco de inmediato', 'Lo dejo correr hasta el final', 'Camino por encima', 'El piso queda resbaloso.'],
      ['¿Cómo debe estar la rejilla del desagüe?', 'En su lugar', 'Sacada para que escurra', 'Apoyada a un lado', 'La canaleta abierta es un peligro.'],
      ['Ante un atrapamiento o golpe se detiene la tarea y se avisa.', true, 'Verdadero.']]
  ]);
})();
