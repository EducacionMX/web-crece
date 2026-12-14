(() => {
  'use strict';
  const S = window.SIM;
  const $ = (s, r = document) => r.querySelector(s);
  const h = (tag, attrs = {}, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === 'on') for (const [ev, fn] of Object.entries(v)) el.addEventListener(ev, fn);
      else if (v !== false && v != null) el.setAttribute(k, v === true ? '' : v);
    }
    el.append(...kids.filter(k => k != null && k !== false));
    return el;
  };
  const svg = (tag, attrs) => {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };
  const SIGNOS = { ok: ['Congruente', '✓'], rev: ['Revisar', '!'], no: ['Incongruente', '✕'] };
  const N = S.estaciones.length;
  const estado = { ruta: null, paso: 0, elegidas: {}, primeras: {}, orden: {} };
  const zona = $('#sim-zona'), mapa = $('#sim-mapa'), aviso = $('#sim-aviso');

  const opciones = id => S.opciones[id].todas || S.opciones[id][estado.ruta];
  const barajar = n => {
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const signoDe = id => estado.elegidas[id] === undefined ? null : opciones(id)[estado.elegidas[id]][1];
  const ir = paso => { estado.paso = paso; pintar(); zona.focus({ preventScroll: true }); $('#sim').scrollIntoView({ block: 'start' }); };
  const reiniciar = () => { Object.assign(estado, { ruta: null, paso: 0, elegidas: {}, primeras: {}, orden: {} }); ir(0); };

  function pintarMapa() {
    mapa.replaceChildren();
    mapa.hidden = !estado.ruta;
    if (!estado.ruta) return;
    S.estaciones.forEach((e, i) => {
      const s = signoDe(e.id);
      const permitido = i === 0 || S.estaciones.slice(0, i).every(x => signoDe(x.id));
      mapa.append(h('li', { class: 'nodo ' + (s || '') + (i === estado.paso ? ' actual' : '') },
        h('button', { type: 'button', disabled: !permitido, 'aria-current': i === estado.paso ? 'step' : false,
          'aria-label': e.nombre + (s ? ', ' + SIGNOS[s][0] : ', pendiente'), on: { click: () => ir(i) } },
          h('span', { class: 'punto', 'aria-hidden': 'true' }, s ? SIGNOS[s][1] : String(i + 1)),
          h('span', { class: 'rotulo' }, e.nombre))));
    });
  }

  const chips = ids => h('div', { class: 'chips' }, h('span', {}, 'Notas relacionadas:'),
    ...ids.map(id => h('button', { type: 'button', class: 'chip', on: { click: () => abrirFicha(id) } }, S.fichas[id][0])));

  function pintarInicio() {
    zona.replaceChildren(
      h('h2', { class: 'h2' }, 'Elige tu pregunta'),
      h('p', { class: 'sim-caso' }, S.caso),
      h('div', { class: 'rutas' }, ...Object.entries(S.rutas).map(([k, r]) =>
        h('button', { type: 'button', class: 'ruta ruta-' + k, on: { click: () => { estado.ruta = k; estado.elegidas = {}; estado.primeras = {}; estado.orden = {}; ir(0); } } },
          h('small', {}, 'Ruta ' + r.nombre.toLowerCase()), h('strong', {}, r.pregunta), h('span', {}, 'Empezar →')))),
      chips(['pregunta']));
  }

  function pintarEstacion() {
    const e = S.estaciones[estado.paso], ops = opciones(e.id);
    if (!estado.orden[e.id]) estado.orden[e.id] = barajar(ops.length);
    const sel = estado.elegidas[e.id];
    const lista = h('div', { class: 'ops', role: 'group', 'aria-label': e.reto });
    estado.orden[e.id].forEach(i => {
      const [texto, signo] = ops[i];
      lista.append(h('button', { type: 'button', class: 'op' + (sel === i ? ' elegida ' + signo : ''), 'aria-pressed': String(sel === i),
        on: { click: () => elegir(e.id, i) } }, texto));
    });
    const fb = sel === undefined ? null : h('div', { class: 'retro ' + ops[sel][1] },
      h('b', {}, SIGNOS[ops[sel][1]][1] + ' ' + SIGNOS[ops[sel][1]][0]), h('p', {}, ops[sel][2]));
    zona.replaceChildren(
      h('p', { class: 'sim-ruta' }, 'Ruta ' + S.rutas[estado.ruta].nombre.toLowerCase() + ': ' + S.rutas[estado.ruta].pregunta),
      h('p', { class: 'ceja' }, 'Paso ' + (estado.paso + 1) + ' de ' + N + ' · ' + e.nombre),
      h('h2', { class: 'h2' }, e.reto), e.id === 'conclusion' ? h('p', { class: 'sim-caso' }, S.rutas[estado.ruta].supuesto) : null, lista, fb || '',
      h('div', { class: 'sim-botones' },
        h('button', { type: 'button', class: 'btn btn-2', on: { click: () => estado.paso ? ir(estado.paso - 1) : reiniciar() } }, estado.paso ? '← Anterior' : '← Cambiar pregunta'),
        h('button', { type: 'button', class: 'btn btn-1', disabled: sel === undefined, on: { click: () => ir(estado.paso + 1) } }, estado.paso === N - 1 ? 'Ver mi matriz' : 'Siguiente →')),
      chips(e.fichas));
  }

  function elegir(id, i) {
    const foco = opciones(id)[i];
    estado.elegidas[id] = i;
    if (estado.primeras[id] === undefined) estado.primeras[id] = foco[1];
    pintar();
    aviso.textContent = SIGNOS[foco[1]][0] + '. ' + foco[2];
    const b = $('.op.elegida', zona); if (b) b.focus({ preventScroll: true });
  }

  function pintarResultado() {
    const cuenta = { ok: 0, rev: 0, no: 0 };
    S.estaciones.forEach(e => cuenta[signoDe(e.id)]++);
    const alPrimero = S.estaciones.filter(e => estado.primeras[e.id] === 'ok').length;
    const filas = [['Pregunta', S.rutas[estado.ruta].pregunta, ''], ...S.estaciones.map(e => [e.nombre, opciones(e.id)[estado.elegidas[e.id]][0], signoDe(e.id)])];
    const titulo = cuenta.no ? 'Tu proyecto tiene piezas que no encajan' : cuenta.rev ? 'Va bien, con decisiones por justificar' : 'Proyecto congruente';
    const copiar = h('button', { type: 'button', class: 'btn btn-1', on: { click: async ev => {
      const t = filas.map(f => f[0] + ': ' + f[1] + (f[2] ? ' [' + SIGNOS[f[2]][0] + ']' : '')).join('\n');
      try { await navigator.clipboard.writeText(t); ev.target.textContent = 'Matriz copiada'; }
      catch { ev.target.textContent = 'No se pudo copiar, selecciona la tabla'; }
    } } }, 'Copiar mi matriz');
    zona.replaceChildren(
      h('p', { class: 'ceja' }, 'Resultado'), h('h2', { class: 'h2' }, titulo),
      h('div', { class: 'marcadores' },
        ...['ok', 'rev', 'no'].map(k => h('div', { class: 'marcador ' + k }, h('b', {}, String(cuenta[k])), h('span', {}, SIGNOS[k][0]))),
        h('div', { class: 'marcador' }, h('b', {}, alPrimero + '/' + N), h('span', {}, 'Aciertos al primer intento'))),
      h('div', { class: 'tabla' }, h('table', {}, h('caption', {}, 'Tu matriz de congruencia'),
        h('tbody', {}, ...filas.map(([n, t, s], i) => h('tr', {}, h('th', { scope: 'row' }, n), h('td', {}, t),
          h('td', {}, s ? h('button', { type: 'button', class: 'sello ' + s, on: { click: () => ir(i - 1) } }, SIGNOS[s][0]) : '')))))),
      h('div', { class: 'sim-botones' }, copiar,
        h('button', { type: 'button', class: 'btn btn-2', on: { click: () => window.print() } }, 'Imprimir o guardar en PDF'),
        h('button', { type: 'button', class: 'btn btn-2', on: { click: reiniciar } }, 'Probar otra ruta')));
  }

  function pintar() {
    pintarMapa();
    if (!estado.ruta) pintarInicio();
    else if (estado.paso >= N) pintarResultado();
    else pintarEstacion();
  }

  /* Red de notas conectadas */
  const red = $('#red-svg'), ficha = $('#red-ficha'), ids = Object.keys(S.fichas), pos = {};
  const W = 1000, H = 640;
  const orden = ['pregunta', 'objetivo', 'alcance', 'correlacion', 'causalidad', 'potencia', 'muestreo', 'generalizacion', 'saturacion', 'entrevista', 'tematico', 'credibilidad', 'estudio-caso', 'diseno', 'secuencial', 'integracion', 'no-experimental', 'escala', 'alfa', 'validez', 'consentimiento', 'registros'];
  orden.forEach((id, i) => {
    const a = (i / orden.length) * Math.PI * 2 - Math.PI / 2, k = i % 2 ? 0.66 : 1;
    pos[id] = [W / 2 + Math.cos(a) * 400 * k, H / 2 + Math.sin(a) * 280 * k];
  });
  const aristas = [];
  ids.forEach(a => S.fichas[a][3].forEach(b => {
    if (aristas.some(x => (x.a === a && x.b === b) || (x.a === b && x.b === a))) return;
    const el = svg('line', { x1: pos[a][0], y1: pos[a][1], x2: pos[b][0], y2: pos[b][1] });
    red.append(el); aristas.push({ a, b, el });
  }));
  const nodos = {};
  ids.forEach(id => {
    const g = svg('g', { class: 'n', tabindex: '0', role: 'button', 'aria-label': S.fichas[id][0], transform: `translate(${pos[id][0]} ${pos[id][1]})` });
    g.append(svg('circle', { r: 9 + S.fichas[id][3].length * 2 }));
    const t = svg('text', { y: 34, 'text-anchor': 'middle' }); t.textContent = S.fichas[id][0]; g.append(t);
    g.addEventListener('click', () => mostrarFicha(id));
    g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); mostrarFicha(id); } });
    red.append(g); nodos[id] = g;
  });
  const lista = $('#red-lista');
  lista.append(...ids.map(id => h('option', { value: id }, S.fichas[id][0])));
  lista.addEventListener('change', () => mostrarFicha(lista.value));

  const enlaces = (id, alPulsar) => h('div', { class: 'chips' }, h('span', {}, 'Conecta con:'),
    ...S.fichas[id][3].map(x => h('button', { type: 'button', class: 'chip', on: { click: () => alPulsar(x) } }, S.fichas[x][0])));
  const cuerpo = (id, alPulsar) => {
    const [nombre, def, ej, , fs] = S.fichas[id];
    return [h('h3', { tabindex: '-1' }, nombre), h('p', {}, def), h('p', { class: 'ejemplo' }, ej), enlaces(id, alPulsar),
      fs.length ? h('details', {}, h('summary', {}, 'Fuente base'), ...fs.map(n => h('p', { class: 'fuente' }, S.fuentes[n]))) : ''];
  };
  function mostrarFicha(id) {
    const vecinos = new Set([id, ...S.fichas[id][3]]);
    aristas.forEach(x => { const on = x.a === id || x.b === id; x.el.classList.toggle('on', on); if (on) { vecinos.add(x.a); vecinos.add(x.b); } });
    Object.entries(nodos).forEach(([k, g]) => { g.classList.toggle('on', k === id); g.classList.toggle('vecino', vecinos.has(k)); });
    red.classList.add('filtrada');
    lista.value = id;
    ficha.replaceChildren(...cuerpo(id, x => { mostrarFicha(x); $('h3', ficha).focus({ preventScroll: true }); }));
  }
  const dlg = $('#ficha-dlg'), dlgCuerpo = $('#ficha-dlg-cuerpo');
  function abrirFicha(id) {
    dlgCuerpo.replaceChildren(...cuerpo(id, abrirFicha));
    if (!dlg.open) dlg.showModal();
    else $('h3', dlgCuerpo).focus();
  }
  $('#ficha-cerrar').addEventListener('click', () => dlg.close());

  $('#fuentes-lista').append(...Object.values(S.fuentes).map(f => h('li', {}, f)));
  pintar();
  mostrarFicha('pregunta');
})();
