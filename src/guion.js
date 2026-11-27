// Guion NARRADO del simulador (copia kennedy-video-guion): las frases del audio de la autora, cada una con su animación.
// El audio (public/guion_narrado.mp3, sin silencios) manda: main.js avanza a cada frase en su segundo (beat.s).
// Inicio de cada capítulo = pausas largas medidas en el audio; dentro del capítulo, tiempo proporcional al largo de cada frase.
// X = API (ui.js + mundo.js + main.js). Cifras = las del guion.

/* PITCH: cifra gigante a pantalla completa, destello de corte y Game Over enorme */
const MEGA = (X, id, txt, sub, cls = '') => X.bloque(id, '<div class="mega ' + cls + '">' + txt + '</div>' + (sub ? '<div class="mega-l">' + sub + '</div>' : ''), { cls: 'mega-w' });
const CORTE = (X) => { if (X.R.rapido) return; const c = document.createElement('div'); c.className = 'corte'; document.body.appendChild(c); X.gsap.fromTo(c, { opacity: 0.9 }, { opacity: 0, duration: 0.28, ease: 'power2.out', onComplete: () => c.remove() }); };
const GO = (X, anio, causa) => { X.temblor(); if (anio) MEGA(X, 'goM', 'GAME OVER', '<b>' + anio + '</b> · ' + (causa || ''), 'rojo med'); else X.gameover(); };
/* apertura: cortes rápidos de cifras antes del título */
const APERTURA = (X) => {
  const fin = () => MEGA(X, 'ap', 'Simulador <em>Kennedy</em>', 'consecuencias del modelo urbano-arquitectónico', 'med');
  if (X.R.rapido) return fin();
  const seq = [['3', 'macromodelos'], ['6', 'escenarios'], ['15', 'años simulados'], ['1', 'pregunta: <b>¿qué pasaría si…?</b>']];
  seq.forEach(([n, l], i) => X.gsap.delayedCall(i * 0.95, () => { CORTE(X); MEGA(X, 'ap', '<em>' + n + '</em>', l); }));
  X.gsap.delayedCall(seq.length * 0.95, () => { CORTE(X); X.temblor(); fin(); });
};
const sinGO = (X, l) => X.titulo('Sin *Game Over* · 15 años', { kick: l || 'con propuesta', cls: 'centro chico' });

export const CAPITULOS = [
  /* ===================================================================== INTRODUCCIÓN */
  {
    n: '00', nombre: 'El simulador', cam: 'alto', tr: 'vuelo', t0: 0,
    base: (X) => { X.gris(0.4, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'El simulador evalúa las consecuencias del modelo urbano-arquitectónico a partir de los tres macromodelos que orientaron la propuesta.', a: (X) => { APERTURA(X); X.capa('agentes'); } },
      { t: 'El principal es el ecocéntrico, que analiza las poblaciones de especies, sus interacciones, la conectividad ecológica y el índice de biodiversidad de Shannon.', a: (X) => { X.limpiar(); X.tarjeta('m1', { k: 'Macromodelo principal', t: 'Ecocéntrico', d: 'especies · interacciones · conectividad · índice de Shannon', left: 37, top: '24vh', cls: 'on' }); X.capa('especies'); X.corredor(1, 3); } },
      { t: 'El segundo es la circularidad de recursos, que evalúa la generación, acumulación y aprovechamiento de residuos orgánicos.', mantener: true, a: (X) => { X.marcar('m1', 'on', false); X.tarjeta('m2', { k: 'Segundo', t: 'Circularidad de recursos', d: 'generación · acumulación · aprovechamiento de residuos orgánicos', left: 7, top: '56vh', cls: 'on' }); X.estaciones(true); } },
      { t: 'Y el tercero es el comercio ecológico, que analiza la producción local, el abastecimiento y la capacidad de los mercados.', mantener: true, a: (X) => { X.marcar('m2', 'on', false); X.tarjeta('m3', { k: 'Tercero', t: 'Comercio ecológico', d: 'producción local · abastecimiento · capacidad de mercados', right: '7vw', top: '56vh', cls: 'on' }); X.mercados(true, 0.4); } },
      { t: 'Mediante sus gráficas se comparan seis escenarios con y sin propuesta durante quince años.', a: (X) => { X.limpiar(); X.mercados(false); MEGA(X, 'm615', '6 <em>×</em> 15', 'escenarios con y sin propuesta · <b>quince años</b>'); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 1 */
  {
    n: '01', nombre: 'Crecimiento poblacional y abastecimiento', cam: 'cora', tr: 'persiana', t0: 42.56,
    base: (X) => { X.gris(0.6, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'Simulación 1. Crecimiento poblacional y abastecimiento.', a: (X) => { MEGA(X, 'cab', '<em>01</em>', 'Abastecimiento · crecimiento poblacional'); X.capa('corabastos'); } },
      { t: 'En la primera simulación se evalúa qué pasaría si aumenta la población de Kennedy y, por ende, la demanda de alimentos.', a: (X) => { X.limpiar(); X.titulo('¿Qué pasaría si *aumenta la población*?', { kick: 'más demanda de alimentos', width: 50, cls: 'chico' }); X.capa('agentes'); } },
      { t: 'Se parte de datos de población, consumo por habitante, alimentos que ingresan a Corabastos y capacidad de sus bodegas.', a: (X) => { X.limpiar(); X.lista('in1', { left: 7, top: '26vh', items: ['Población', 'Consumo por habitante', 'Alimentos que ingresan a Corabastos', 'Capacidad de sus bodegas'] }); X.foco(X.LUG.corabastos, 1500, '#C7FF27', 2); } },
      { t: 'Al aumentar la población, aumentan los camiones, los residuos y los déficits alimentarios.', a: (X) => { X.limpiar(); X.lista('up1', { right: '7vw', top: '26vh', items: ['Camiones', 'Residuos', 'Déficits alimentarios'], n: ['↑', '↑', '↑'] }); X.capa('flujos'); X.aparecer('pA'); } },
      { t: 'Los Game Over ocurren cuando se saturan las capacidades de almacenamiento o no se logra cubrir la demanda alimentaria.', a: (X) => { X.limpiar(); X.tarjeta('g1a', { k: 'Game Over', t: 'Almacenamiento saturado', left: 8, top: '26vh' }); X.tarjeta('g1b', { k: 'Game Over', t: 'Demanda alimentaria sin cubrir', right: '8vw', top: '26vh', delay: 0.3 }); } },
      { t: 'Sin propuesta, el simulador alcanza un Game Over en el sexto año por exceso de residuos.', a: (X) => { X.limpiar(); X.gris(1, 0.4); GO(X, 'Sin propuesta · año 6', 'exceso de residuos'); } },
      { t: 'Con propuesta, aparecen huertas hidropónicas en edificios y parques. Los mercados barriales se distribuyen según la producción cercana y la población de cada sector.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.titulo('Con propuesta · *huertas y mercados*', { kick: 'hidroponía en edificios y parques · mercados por sector', width: 50, cls: 'chico' }); X.mercados(true, 0.5); } },
      { t: 'Cada mercado tiene un límite de almacenamiento e incorpora centros de compostaje, que tratan los residuos y recuperan nutrientes para las huertas. También se reduce un 50 % la capacidad de las bodegas de Corabastos, destinando a la ampliación del humedal.', a: (X) => { X.limpiar(); X.estaciones(true); MEGA(X, 'c50', '−50<em>%</em>', 'bodegas de Corabastos → <b>ampliación del humedal</b> · mercados con compostaje'); } },
      { t: 'Con propuesta no se alcanza ningún Game Over durante los quince años. La red logra abastecer la demanda alimentaria, disminuye la dependencia de Corabastos y evita la saturación de residuos.', a: (X) => { X.limpiar(); MEGA(X, 'sg1', '0 <em>Game Over</em>', 'con propuesta · <b>15 años</b> · abastece y sin saturación de residuos', 'med'); } },
      { t: 'Así, la propuesta responde al comercio ecológico y la circularidad de recursos.', a: (X) => { X.limpiar(); X.tarjeta('r1a', { k: 'responde a', t: 'Comercio ecológico', left: 14, top: '30vh', cls: 'on' }); X.tarjeta('r1b', { k: 'responde a', t: 'Circularidad de recursos', right: '14vw', top: '30vh', cls: 'on', delay: 0.3 }); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 2 */
  {
    n: '02', nombre: 'Cierre vial y abastecimiento', cam: 'alto', tr: 'recorte', t0: 120.09,
    base: (X) => { X.gris(0.6, 0); X.capa('agua', true, 0); X.capa('vias-prin', true, 0); },
    beats: [
      { t: 'Simulación 2. Cierre vial y abastecimiento.', a: (X) => { MEGA(X, 'cab', '<em>02</em>', 'Cierre vial · abastecimiento'); } },
      { t: 'En la segunda simulación se presenta el escenario de qué pasaría si se cierra la avenida de Las Américas.', a: (X) => { X.limpiar(); X.titulo('¿Qué pasaría si se cierra la *Av. de Las Américas*?', { width: 54, cls: 'chico' }); X.capa('flujos'); } },
      { t: 'Sin propuesta, los vehículos se desvían y la cobertura alimentaria del sector más afectado llega al 68,6 %. Se alcanza un Game Over en el año catorce por deterioro de los humedales, al perder más del 30 % de su capacidad funcional.', a: (X) => { X.limpiar(); X.gris(1, 0.4); X.dato('c686', { v: 68.6, dec: 1, suf: '%', l: 'cobertura del sector más afectado · sin propuesta', left: 7, top: '24vh' }); X.tarjeta('go2', { k: 'Game Over · año 14', t: 'Humedales: −30 % de capacidad funcional', right: '7vw', top: '24vh', delay: 0.5, cls: 'on' }); X.temblor(); } },
      { t: 'Con propuesta, los mercados barriales, las huertas y las conexiones peatonales reducen la dependencia de esta vía.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.mercados(true, 0.5); X.lista('p2', { left: 7, top: '26vh', items: ['Mercados barriales', 'Huertas', 'Conexiones peatonales'] }); } },
      { t: 'No se alcanza ningún Game Over y el abastecimiento del sector más afectado se mantiene en el 96,1 %.', a: (X) => { X.limpiar(); MEGA(X, 'c961', '96,1<em>%</em>', 'abastecimiento del sector más afectado · <b>con propuesta · sin Game Over</b>'); } },
      { t: 'Así se evalúa la respuesta del comercio ecológico y las conexiones urbanas.', a: (X) => { X.limpiar(); X.mercados(false); X.tarjeta('r2a', { k: 'evalúa', t: 'Comercio ecológico', left: 14, top: '30vh', cls: 'on' }); X.tarjeta('r2b', { k: 'evalúa', t: 'Conexiones urbanas', right: '14vw', top: '30vh', cls: 'on', delay: 0.3 }); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 3 */
  {
    n: '03', nombre: 'Aumento de residuos orgánicos', cam: 'mariapaz', tr: 'cubo', t0: 160.38,
    base: (X) => { X.gris(0.6, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'Simulación 3. Aumento de residuos orgánicos.', a: (X) => { MEGA(X, 'cab', '<em>03</em>', 'Residuos orgánicos'); } },
      { t: 'En la tercera simulación se evalúa qué pasaría si aumenta la generación de residuos orgánicos.', a: (X) => { X.limpiar(); X.titulo('¿Qué pasaría si *aumentan los residuos*?', { width: 50, cls: 'chico' }); X.aparecer('pC'); } },
      { t: 'Sin propuesta, aumenta la presión sobre los humedales y se alcanza un Game Over en el año catorce por pérdida de su capacidad funcional.', a: (X) => { X.limpiar(); X.gris(1, 0.4); GO(X, 'Sin propuesta · año 14', 'humedales sin capacidad funcional'); } },
      { t: 'Con propuesta, las Estaciones Circulares y centros de compostaje permiten recibir y tratar los residuos cerca de donde se generan.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.estaciones(true); X.tarjeta('ec', { k: 'con propuesta', t: 'Estaciones Circulares + compostaje', d: 'tratan los residuos cerca de donde se generan', left: 7, top: '26vh', cls: 'on' }); } },
      { t: 'No se alcanza ningún Game Over y las estaciones llegan solamente al 22 % de saturación, por debajo del límite del 100 %.', a: (X) => { X.limpiar(); MEGA(X, 's22', '22<em>%</em>', 'saturación de las estaciones · límite 100 % · <b>sin Game Over</b>'); } },
      { t: 'Esto muestra cómo las infraestructuras distribuidas permiten responder al macromodelo de circularidad de recursos.', a: (X) => { X.limpiar(); X.tarjeta('r3', { k: 'responde a', t: 'Circularidad de recursos', d: 'infraestructuras distribuidas', left: 37, top: '30vh', cls: 'on' }); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 4 */
  {
    n: '04', nombre: 'Migración de aves y biodiversidad', cam: 'humedal', tr: 'pliegue', t0: 199.67,
    base: (X) => { X.gris(0.5, 0); X.capa('agua', true, 0); X.capa('especies', true, 0); },
    beats: [
      { t: 'Simulación 4. Migración de aves y biodiversidad.', a: (X) => { MEGA(X, 'cab', '<em>04</em>', 'Biodiversidad · migración de aves'); } },
      { t: 'En la cuarta simulación se evalúa qué pasaría si aumenta masivamente la llegada de aves migratorias a los humedales de Kennedy.', a: (X) => { X.limpiar(); X.titulo('¿Qué pasaría si llegan *muchas más aves*?', { kick: 'humedales de Kennedy', width: 50, cls: 'chico' }); } },
      { t: 'Sin propuesta, las aves deben atravesar la avenida que divide los hábitats para desplazarse entre sus zonas de alimentación y descanso. Esto aumenta los atropellamientos y afecta su bienestar.', a: (X) => { X.limpiar(); X.gris(1, 0.4); X.capa('vias-prin'); X.aparecer('pD'); X.tarjeta('at', { k: 'sin propuesta', t: 'Cruzan la avenida', d: 'más atropellamientos', left: 7, top: '26vh' }); } },
      { t: 'Se establece un Game Over cuando más del 20 % de los intentos de cruce termina en atropellamiento. Para este escenario se plantea un colapso en el sexto año al superar ese límite.', a: (X) => { X.limpiar(); X.dato('a20', { v: 20, pre: '> ', suf: '%', l: 'cruces que terminan en atropellamiento', left: 8, top: '26vh' }); X.tarjeta('go4', { k: 'Game Over', t: 'Colapso en el año 6', right: '8vw', top: '26vh', delay: 0.5, cls: 'on' }); X.temblor(); } },
      { t: 'Con propuesta, un puente elevado de fauna conecta los dos lados del humedal, permitiendo que los animales crucen sin exponerse a los vehículos.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.corredor(1, 3); X.tarjeta('pf', { k: 'con propuesta', t: 'Puente elevado de fauna', d: 'conecta los dos lados del humedal', left: 7, top: '26vh', cls: 'on' }); } },
      { t: 'Además, los corredores vegetales conducen hacia el puente, mientras los árboles y refugios ofrecen espacios de alimentación y descanso.', mantener: true, a: (X) => { X.corredor(1, 4); X.lista('cv', { right: '7vw', top: '26vh', items: ['Corredores vegetales', 'Árboles', 'Refugios'] }); } },
      { t: 'Así se evalúa cómo estas intervenciones pueden reducir los atropellamientos y conservar las especies, respondiendo al macromodelo ecocéntrico.', a: (X) => { X.limpiar(); X.tarjeta('r4', { k: 'responde a', t: 'Macromodelo ecocéntrico', d: 'menos atropellamientos · especies conservadas', left: 37, top: '30vh', cls: 'on' }); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 5 */
  {
    n: '05', nombre: 'Presión inmobiliaria y transformación del suelo', cam: 'bav', tr: 'esquina', t0: 256.56,
    base: (X) => { X.gris(0.6, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'Simulación 5. Presión inmobiliaria y transformación del suelo.', a: (X) => { MEGA(X, 'cab', '<em>05</em>', 'Presión inmobiliaria · transformación del suelo'); } },
      { t: 'En la quinta simulación se evalúa qué pasaría si aumentan los precios del suelo y la presión inmobiliaria en Kennedy.', a: (X) => { X.limpiar(); X.titulo('¿Qué pasaría si *sube el precio del suelo*?', { width: 50, cls: 'chico' }); X.aparecer('pE'); } },
      { t: 'Sin propuesta, la valorización puede desplazar habitantes y transformar espacios verdes en nuevas construcciones, reduciendo la biodiversidad y fragmentando los hábitats.', a: (X) => { X.limpiar(); X.gris(1, 0.4); X.lista('d5', { left: 7, top: '26vh', items: ['Desplaza habitantes', 'Verde → construcciones', 'Menos biodiversidad', 'Hábitats fragmentados'] }); } },
      { t: 'Se plantean Game Over cuando el desplazamiento de hogares supera el límite establecido, se pierde más del 20 % del suelo ecológico o disminuye demasiado la conectividad de las áreas verdes.', a: (X) => { X.limpiar(); X.tarjeta('g5a', { k: 'Game Over', t: 'Desplazamiento sobre el límite', left: 6, top: '26vh' }); X.dato('g5b', { v: 20, pre: '> ', suf: '%', l: 'suelo ecológico perdido', left: 37, top: '24vh', chico: true }); X.tarjeta('g5c', { k: 'Game Over', t: 'Conectividad de áreas verdes', right: '6vw', top: '26vh', delay: 0.5 }); } },
      { t: 'Con propuesta, Bavaria Común reutiliza edificios industriales para incorporar equipamientos y servicios cercanos. También se protegen espacios productivos y se crean corredores vegetales que conectan los hábitats.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.cam('bavCerca', 2.4); X.tarjeta('bc', { k: 'con propuesta', t: 'Bavaria Común', d: 'reutiliza naves industriales · equipamientos y servicios cercanos', left: 7, top: '24vh', cls: 'on' }); X.corredor(1, 3); } },
      { t: 'La simulación compara los precios del suelo, el desplazamiento, la biodiversidad y la conectividad ecológica.', a: (X) => { X.limpiar(); X.lista('cmp5', { right: '7vw', top: '26vh', items: ['Precios del suelo', 'Desplazamiento', 'Biodiversidad', 'Conectividad ecológica'] }); } },
      { t: 'Sin embargo, con propuesta se alcanza un Game Over en el año quince, cuando el tráfico llega al 130,1 %, superando el límite del 130 %.', a: (X) => { X.limpiar(); X.cam('bav', 2); X.capa('flujos'); MEGA(X, 't1301', '130,1<em>%</em>', 'tráfico · límite 130 % · <b>Game Over año 15</b>', 'rojo'); X.temblor(); } },
      { t: 'Esto muestra que todavía es necesario controlar el crecimiento del tráfico.', a: (X) => { X.limpiar(); X.titulo('Falta *controlar el tráfico*', { cls: 'centro chico' }); } },
    ],
  },

  /* ===================================================================== SIMULACIÓN 6 */
  {
    n: '06', nombre: 'Participación comunitaria y gobernanza policéntrica', cam: 'alto', tr: 'escalera', t0: 326.11,
    base: (X) => { X.gris(0.5, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'Simulación 6. Participación comunitaria y gobernanza policéntrica.', a: (X) => { MEGA(X, 'cab', '<em>06</em>', 'Gobernanza policéntrica · participación comunitaria'); } },
      { t: 'Finalmente, se evalúa qué pasaría si se implementa una red de huertas comunitarias cuyo funcionamiento depende de la participación y coordinación de los habitantes.', a: (X) => { X.limpiar(); X.titulo('Red de *huertas comunitarias*', { kick: 'depende de la participación de los habitantes', width: 50, cls: 'chico' }); X.capa('agentes'); } },
      { t: 'Sin propuesta, las decisiones centralizadas dificultan la organización entre barrios y pueden dejar necesidades sin atender.', a: (X) => { X.limpiar(); X.gris(1, 0.4); X.tarjeta('cen', { k: 'sin propuesta', t: 'Decisiones centralizadas', d: 'necesidades sin atender', left: 7, top: '26vh' }); } },
      { t: 'Se plantean Game Over cuando la participación cae por debajo del mínimo establecido, una necesidad urgente permanece desatendida más de cuatro semanas o las huertas dejan de funcionar por falta de mantenimiento.', a: (X) => { X.limpiar(); X.tarjeta('g6a', { k: 'Game Over', t: 'Participación bajo el mínimo', left: 6, top: '26vh' }); X.dato('g6b', { v: 4, pre: '> ', l: 'semanas con una necesidad urgente desatendida', left: 37, top: '24vh', chico: true }); X.tarjeta('g6c', { k: 'Game Over', t: 'Huertas sin mantenimiento', right: '6vw', top: '26vh', delay: 0.5 }); } },
      { t: 'Con propuesta, las juntas de acción comunal forman una federación policéntrica, donde los habitantes participan en las decisiones y los representantes rotan periódicamente.', a: (X) => { X.limpiar(); X.gris(0.3, 1); X.capa('red6'); X.tarjeta('fed', { k: 'con propuesta', t: 'Federación policéntrica de juntas', d: 'decisiones compartidas · representantes que rotan', left: 7, top: '24vh', cls: 'on' }); } },
      { t: 'Los espacios comunitarios de Bavaria Común permiten coordinar las huertas, organizar su mantenimiento y distribuir los recursos según las necesidades de cada barrio.', a: (X) => { X.limpiar(); X.cam('bav', 2.4); X.lista('bc6', { right: '7vw', top: '26vh', items: ['Coordinar las huertas', 'Organizar el mantenimiento', 'Distribuir los recursos'] }); } },
      { t: 'Se comparan la participación, las necesidades atendidas y la continuidad de las huertas para comprobar si la federación permite mantener estas iniciativas.', a: (X) => { X.limpiar(); X.lista('c6', { left: 7, top: '26vh', items: ['Participación', 'Necesidades atendidas', 'Continuidad de las huertas'] }); } },
      { t: 'Con propuesta no se alcanza ningún Game Over durante los quince años.', a: (X) => { X.limpiar(); X.capa('red6', false); MEGA(X, 'sg6', '0 <em>Game Over</em>', 'con propuesta · <b>15 años</b>', 'med'); } },
      { t: 'Así se evalúa cómo la participación comunitaria puede sostener las intervenciones de los tres macromodelos.', a: (X) => { X.limpiar(); X.titulo('La participación *sostiene* los tres macromodelos', { cls: 'centro chico' }); } },
    ],
  },

  /* ===================================================================== CONCLUSIÓN */
  {
    n: '07', nombre: 'Conclusión · hallazgos y sostenibilidad', cam: 'alto', tr: 'vuelo', t0: 396.69,
    base: (X) => { X.gris(0.3, 0); X.capa('agua', true, 0); },
    beats: [
      { t: 'Conclusión. Hallazgos y sostenibilidad.', a: (X) => { MEGA(X, 'cab', 'Hallaz<em>gos</em>', 'conclusión · sostenibilidad', 'med'); } },
      { t: 'Los resultados muestran que los mercados y centros de compostaje permiten mantener el abastecimiento y gestionar los residuos, respondiendo al comercio ecológico y la circularidad de recursos.', a: (X) => { X.limpiar(); X.mercados(true, 0.4); X.estaciones(true); X.tarjeta('k1', { k: 'comercio ecológico · circularidad', t: 'Mercados y compostaje', d: 'abastecimiento · residuos gestionados', left: 7, top: '24vh', cls: 'on' }); } },
      { t: 'Desde el ecocentrismo, el puente de fauna y los corredores vegetales buscan conservar los hábitats y sus especies.', mantener: true, a: (X) => { X.marcar('k1', 'on', false); X.capa('especies'); X.corredor(1, 3); X.tarjeta('k2', { k: 'ecocentrismo', t: 'Puente de fauna y corredores', d: 'hábitats y especies', right: '7vw', top: '24vh', cls: 'on' }); } },
      { t: 'Sin embargo, la quinta simulación muestra que todavía existen límites frente al crecimiento del tráfico.', a: (X) => { X.limpiar(); X.mercados(false); X.capa('flujos'); X.titulo('Límite: *el tráfico*', { kick: 'simulación 5', cls: 'centro chico' }); } },
      { t: 'El principal hallazgo es que la arquitectura puede modificar las dinámicas del territorio, pero necesita funcionar como una red que conecte el abastecimiento, los residuos, las comunidades y los ecosistemas.', a: (X) => { X.limpiar(); X.cam('lejos', 6); X.capa('red6'); X.capa('agentes'); X.titulo('La arquitectura como *red*', { kick: 'abastecimiento · residuos · comunidades · ecosistemas', cls: 'centro' }); } },
    ],
  },
];

/* cortes rápidos: cada frase entra con un destello */
CAPITULOS.forEach((c) => c.beats.forEach((b) => { const a = b.a; b.a = (X) => { CORTE(X); a(X); }; }));

/* segundo de cada frase en el audio */
export const FIN_AUDIO = 487.95;
CAPITULOS.forEach((c, i) => {
  const t1 = i + 1 < CAPITULOS.length ? CAPITULOS[i + 1].t0 : FIN_AUDIO, tot = c.beats.reduce((a, b) => a + b.t.length, 0);
  let s = c.t0; c.beats.forEach((b) => { b.s = s; s += (t1 - c.t0) * b.t.length / tot; });
});
