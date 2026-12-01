/* Demo de hotel — Bymax. Sitio estático: todas las funciones (reservas,
   login, panel) guardan datos falsos en el navegador (localStorage). */
{
/* ---------- Textos de la interfaz ---------- */
const STR = {
  es: {
    cinta: 'Sitio de demostración · Diseñado por', habitaciones: 'Habitaciones', experiencias: 'Experiencias', eventos: 'Eventos', contacto: 'Contacto',
    reservar: 'Reservar', ingresar: 'Ingresar', micuenta: 'Mi cuenta', panel: 'Panel admin', salir: 'Salir',
    llegada: 'Llegada', salida: 'Salida', huespedes: 'Huéspedes', buscar: 'Ver disponibilidad', noche: 'noche', noches: 'noches', desde: 'Desde',
    porNoche: 'por noche · IVA y desayuno incluidos', verHab: 'Ver habitación', todasHab: 'Ver todas las habitaciones', casa: 'El hotel',
    nuestrasHab: 'Nuestras habitaciones', habLead: 'Cinco categorías, todas con desayuno buffet, wifi de fibra y aire acondicionado.',
    servicios: 'Servicios', servLead: 'Lo que hace distinta su estadía.', descubre: 'Descubre Iquique',
    expLead: 'El hotel es el punto de partida. Le ayudamos a organizar cada salida.', comoLlegar: 'Cómo llegar', direccion: 'Dirección',
    telefono: 'Teléfono', correo: 'Correo', horario: 'Check-in / Check-out', cotizar: 'Cotizar evento', personas: 'personas',
    capacidad: 'Capacidad', superficie: 'Superficie', cama: 'Cama', vista: 'Vista', incluye: 'Incluye', reservarEsta: 'Reservar esta habitación',
    paso1: 'Fechas y habitación', paso2: 'Sus datos', paso3: 'Confirmación', elegir: 'Elegir', elegida: 'Elegida', agotada: 'Sin disponibilidad',
    quedan: 'Quedan', unidades: 'disponibles', queda1: 'Queda 1 disponible', extras: 'Extras para su estadía', porReserva: 'por reserva', porNocheX: 'por noche',
    nombre: 'Nombre completo', email: 'Correo electrónico', fono: 'Teléfono', pais: 'País', comentarios: 'Comentarios (hora de llegada, alergias…)',
    continuar: 'Continuar', volver: 'Volver', confirmar: 'Confirmar reserva', resumen: 'Resumen de su reserva', total: 'Total',
    subtotal: 'Habitación', fechasInv: 'Revise las fechas: la salida debe ser después de la llegada.', eligeHab: 'Elija una habitación para continuar.',
    completa: 'Complete nombre, correo y teléfono.', listo: '¡Reserva confirmada!', listoTxt: 'Le enviamos el detalle a su correo. Este es su código de reserva:',
    demoNota: 'Es una demostración: no se cobró nada ni se envió ningún correo.', verReservas: 'Ver mis reservas', inicio: 'Volver al inicio',
    huesped: 'Huésped', admin: 'Administrador', clave: 'Contraseña', entrar: 'Entrar', entrarDemo: 'Entrar con la cuenta demo',
    credDemo: 'Cuenta de prueba', credMal: 'Correo o contraseña incorrectos. Use la cuenta de prueba de arriba.',
    misReservas: 'Mis reservas', sinReservas: 'Aún no tiene reservas.', cancelar: 'Cancelar', hola: 'Hola',
    escribenos: 'Escríbanos', enviar: 'Enviar mensaje', enviado: 'Mensaje recibido. Lo verá en el panel admin.', asunto: 'Asunto',
    resumenA: 'Resumen', reservasA: 'Reservas', calendario: 'Calendario', habsA: 'Habitaciones', mensajes: 'Mensajes',
    ocupHoy: 'Ocupación hoy', llegadasHoy: 'Llegadas hoy', salidasHoy: 'Salidas hoy', ingresosMes: 'Ingresos del mes',
    ocup14: 'Ocupación próximos 14 días', canales: 'Reservas por canal', proximas: 'Próximas llegadas', codigo: 'Código',
    estado: 'Estado', acciones: 'Acciones', todos: 'Todos', buscarR: 'Buscar huésped o código', precioNoche: 'Precio por noche',
    activa: 'Visible en la web', guardar: 'Guardar', guardado: 'Cambios guardados: ya se ven en el sitio público.',
    restablecer: 'Restablecer datos demo', restablecido: 'Datos de demostración restablecidos.', sinMensajes: 'No hay mensajes todavía.',
    canal: 'Canal', fechas: 'Fechas', habitacion: 'Habitación', creditos: 'Créditos de fotos', fotosRef: 'Fotos referenciales de Wikimedia Commons.',
    vitrina: 'Demos de hoteles para Iquique', vitrinaLead: 'Cuatro estilos, las mismas funciones: reservas en línea, cuenta de huésped y panel de administración. Elija uno para recorrerlo.',
    verDemo: 'Ver demo', proximamente: 'Próximamente', hablemos: 'Hablemos por WhatsApp', estilos: 'Estilos',
    e_confirmada: 'Confirmada', e_pendiente: 'Pendiente', e_checkin: 'En casa', e_completada: 'Completada', e_cancelada: 'Cancelada',
    checkin: 'Check-in', confirmarA: 'Confirmar', noMas: 'Ver más', unidadesA: 'Unidades', disponibles: 'libres'
  },
  en: {
    cinta: 'Demo site · Designed by', habitaciones: 'Rooms', experiencias: 'Experiences', eventos: 'Events', contacto: 'Contact',
    reservar: 'Book now', ingresar: 'Sign in', micuenta: 'My account', panel: 'Admin panel', salir: 'Sign out',
    llegada: 'Check-in', salida: 'Check-out', huespedes: 'Guests', buscar: 'Check availability', noche: 'night', noches: 'nights', desde: 'From',
    porNoche: 'per night · VAT and breakfast included', verHab: 'View room', todasHab: 'See all rooms', casa: 'The hotel',
    nuestrasHab: 'Our rooms', habLead: 'Five categories, all with buffet breakfast, fibre wifi and air conditioning.',
    servicios: 'Services', servLead: 'What makes your stay different.', descubre: 'Discover Iquique',
    expLead: 'The hotel is your starting point. We help you plan every outing.', comoLlegar: 'Getting here', direccion: 'Address',
    telefono: 'Phone', correo: 'Email', horario: 'Check-in / Check-out', cotizar: 'Request a quote', personas: 'guests',
    capacidad: 'Capacity', superficie: 'Size', cama: 'Bed', vista: 'View', incluye: 'Includes', reservarEsta: 'Book this room',
    paso1: 'Dates & room', paso2: 'Your details', paso3: 'Confirmation', elegir: 'Select', elegida: 'Selected', agotada: 'Sold out',
    quedan: 'Only', unidades: 'left', queda1: 'Only 1 left', extras: 'Extras for your stay', porReserva: 'per booking', porNocheX: 'per night',
    nombre: 'Full name', email: 'Email', fono: 'Phone', pais: 'Country', comentarios: 'Comments (arrival time, allergies…)',
    continuar: 'Continue', volver: 'Back', confirmar: 'Confirm booking', resumen: 'Booking summary', total: 'Total',
    subtotal: 'Room', fechasInv: 'Check your dates: check-out must be after check-in.', eligeHab: 'Select a room to continue.',
    completa: 'Please fill in name, email and phone.', listo: 'Booking confirmed!', listoTxt: 'We sent the details to your email. Your booking code is:',
    demoNota: 'This is a demo: nothing was charged and no email was sent.', verReservas: 'See my bookings', inicio: 'Back to home',
    huesped: 'Guest', admin: 'Admin', clave: 'Password', entrar: 'Sign in', entrarDemo: 'Sign in with the demo account',
    credDemo: 'Demo account', credMal: 'Wrong email or password. Use the demo account above.',
    misReservas: 'My bookings', sinReservas: 'No bookings yet.', cancelar: 'Cancel', hola: 'Hello',
    escribenos: 'Write to us', enviar: 'Send message', enviado: 'Message received. You will see it in the admin panel.', asunto: 'Subject',
    resumenA: 'Overview', reservasA: 'Bookings', calendario: 'Calendar', habsA: 'Rooms', mensajes: 'Messages',
    ocupHoy: 'Occupancy today', llegadasHoy: 'Arrivals today', salidasHoy: 'Departures today', ingresosMes: 'Revenue this month',
    ocup14: 'Occupancy next 14 days', canales: 'Bookings by channel', proximas: 'Upcoming arrivals', codigo: 'Code',
    estado: 'Status', acciones: 'Actions', todos: 'All', buscarR: 'Search guest or code', precioNoche: 'Price per night',
    activa: 'Visible on website', guardar: 'Save', guardado: 'Changes saved: they already show on the public site.',
    restablecer: 'Reset demo data', restablecido: 'Demo data reset.', sinMensajes: 'No messages yet.',
    canal: 'Channel', fechas: 'Dates', habitacion: 'Room', creditos: 'Photo credits', fotosRef: 'Reference photos from Wikimedia Commons.',
    vitrina: 'Hotel website demos for Iquique', vitrinaLead: 'Four styles, the same features: online booking, guest account and admin panel. Pick one to explore.',
    verDemo: 'View demo', proximamente: 'Coming soon', hablemos: 'Chat on WhatsApp', estilos: 'Styles',
    e_confirmada: 'Confirmed', e_pendiente: 'Pending', e_checkin: 'In house', e_completada: 'Completed', e_cancelada: 'Cancelled',
    checkin: 'Check in', confirmarA: 'Confirm', noMas: 'See more', unidadesA: 'Units', disponibles: 'free'
  }
};

/* ---------- Íconos de línea ---------- */
const ICO = {
  cafe: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9zM16 10h2a2 2 0 0 1 0 4h-2M8 3v3M12 3v3"/>',
  copa: '<path d="M7 3h10l-1 6a4 4 0 0 1-8 0L7 3zM12 13v7M8 21h8"/>',
  ola: '<path d="M2 15c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M2 20c2.5 0 2.5-2 5-2s2.5 2 5 2 2.5-2 5-2 2.5 2 5 2M7 11V5a2 2 0 0 1 4 0M13 11V5a2 2 0 0 1 4 0"/>',
  auto: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v2M17 19v2M5 11h14"/>',
  maletin: '<path d="M3 8h18v12H3zM9 8V5h6v3M3 13h18"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01"/>',
  llave: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>',
  maleta: '<path d="M6 7h12v13H6zM9 7V4h6v3M10 11v5M14 11v5"/>',
  wa: '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.2-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.2.5.1.6 0l.9-1c.2-.3.4-.2.6-.1l2 .9c.3.2.5.2.6.4.1.1.1.7-.1 1.4z"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  check: '<path d="M5 12l5 5 9-11"/>',
  grafico: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  lista: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  cal: '<rect x="3" y="5" width="18" height="16"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  cama: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-7v3M7 11a1.5 1.5 0 1 0 0-.01"/>',
  sobre: '<rect x="3" y="5" width="18" height="14"/><path d="M3 6l9 7 9-7"/>'
};
const ic = (k, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICO[k] || ''}</svg>`;

/* ---------- Utilidades ---------- */
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clp = n => new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(n);
const DAY = 864e5;
const hoy0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addD = (s, n) => iso(parse(s).getTime() + n * DAY);
const nights = (a, b) => Math.round((parse(b) - parse(a)) / DAY);
const fmtD = s => parse(s).toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', { day: 'numeric', month: 'short' });
const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/* ---------- Estado ---------- */
const slug = (location.pathname.split('/')[1] || '').toLowerCase();
const T = TEMAS[slug];
const showroom = new URLSearchParams(location.search).has('showroom');
let lang = 'es';
try { lang = localStorage.getItem('hid_lang') || (navigator.language || 'es').slice(0, 2); } catch (e) {}
if (!STR[lang]) lang = 'es';
const t = k => (T && T.textos && T.textos[lang] && T.textos[lang][k]) ?? STR[lang][k] ?? k;
const L = o => (o && typeof o === 'object') ? (o[lang] ?? o.es) : (o ?? '');

const KEY = `hid_${slug}_v1`;
let S;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
function seed() {
  const r = rnd(20261130), out = [];
  const nombres = ['Camila Rojas', 'Matías González', 'Valentina Muñoz', 'Benjamín Díaz', 'Javiera Soto', 'Tomás Contreras', 'Antonia Silva', 'Joaquín Morales', 'Fernanda López', 'Vicente Araya', 'Catalina Fuentes', 'Martín Castillo', 'Isidora Herrera', 'Lucas Reyes', 'Florencia Vega', 'Emily Carter', 'Daniel Becker', 'Sofía Pizarro', 'Agustín Tapia', 'Constanza Vergara', 'Ignacio Cortés', 'Paula Espinoza', 'Diego Navarro', 'Renata Carrasco'];
  const canales = ['Web directa', 'Web directa', 'Web directa', 'Booking.com', 'Booking.com', 'WhatsApp', 'Convenio empresa', 'Expedia'];
  const base = iso(hoy0());
  T.habitaciones.forEach(h => {
    for (let u = 0; u < h.unidades; u++) {
      let d = -18 + Math.floor(r() * 4);
      while (d < 28) {
        if (r() < 0.72) {
          const n = 1 + Math.floor(r() * 4), ini = addD(base, d), fin = addD(base, d + n);
          let estado = 'confirmada';
          if (d + n <= 0) estado = 'completada'; else if (d <= 0) estado = 'checkin'; else if (r() < 0.12) estado = 'pendiente'; else if (r() < 0.06) estado = 'cancelada';
          out.push({ id: T.monograma + (1000 + out.length * 7 + Math.floor(r() * 7)), hab: h.id, nombre: nombres[Math.floor(r() * nombres.length)], email: '', ini, fin, huespedes: Math.min(h.capacidad, 1 + Math.floor(r() * h.capacidad)), canal: canales[Math.floor(r() * canales.length)], estado, total: h.precio * n, extras: [], creada: addD(ini, -Math.floor(r() * 30)) });
          d += n + Math.floor(r() * 2);
        } else d += 1 + Math.floor(r() * 2);
      }
    }
  });
  out.push({ id: T.monograma + '0907', hab: 'deluxe', nombre: 'Huésped Demo', email: 'huesped@demo.cl', ini: addD(base, -60), fin: addD(base, -57), huespedes: 2, canal: 'Web directa', estado: 'completada', total: 3 * 109900, extras: [], creada: addD(base, -80), propia: true });
  return {
    reservas: out, mensajes: [{ fecha: addD(base, -1), nombre: 'Rodrigo Álvarez', email: 'rodrigo@contratistanorte.cl', asunto: 'Convenio corporativo', texto: 'Somos contratistas en faena y necesitamos 6 habitaciones de lunes a jueves durante marzo. ¿Tienen tarifa por volumen?' }],
    precios: {}, ocultas: {}, user: null
  };
}
if (T) {
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!S || !S.reservas) { S = seed(); save(); }
}
const habs = (todas) => T.habitaciones.map(h => ({ ...h, precio: S.precios[h.id] ?? h.precio, oculta: !!S.ocultas[h.id] })).filter(h => todas || !h.oculta);
const hab = id => habs(true).find(h => h.id === id);
const activa = r => r.estado !== 'cancelada';
function libres(h, ini, fin) {
  let max = 0;
  for (let d = ini; d < fin; d = addD(d, 1)) {
    const c = S.reservas.filter(r => r.hab === h.id && activa(r) && r.ini <= d && r.fin > d).length;
    max = Math.max(max, c);
  }
  return Math.max(0, h.unidades - max);
}
function ocupacion(d) {
  const tot = T.habitaciones.reduce((a, h) => a + h.unidades, 0);
  const occ = S.reservas.filter(r => activa(r) && r.ini <= d && r.fin > d).length;
  return Math.min(100, Math.round(occ / tot * 100));
}

/* ---------- Tema en CSS ---------- */
function aplicarTema() {
  const c = T.colores, r = document.documentElement.style;
  Object.entries(c).forEach(([k, v]) => r.setProperty('--' + k, v));
  r.setProperty('--f-titulo', T.fuentes.titulo); r.setProperty('--f-texto', T.fuentes.texto);
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = T.fuentes.url; document.head.appendChild(l);
  document.title = `${T.titulo || T.tipo + ' ' + T.nombre} · ${T.ciudad}`;
  document.documentElement.dataset.tema = T.id;
  document.documentElement.lang = lang;
}
const logo = (claro) => `<svg viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="32" rx="29" ry="30" fill="none" stroke="var(--accent)" stroke-width="1.5"/><ellipse cx="32" cy="32" rx="25" ry="26" fill="none" stroke="var(--accent)" stroke-width=".8"/><text x="32" y="38" text-anchor="middle" font-family="${esc(T.fuentes.titulo)}" font-size="21" font-weight="600" fill="${claro ? 'var(--darkInk)' : 'var(--ink)'}">${esc(T.monograma)}</text><path d="M24 46h16" stroke="var(--accent)" stroke-width="1"/><circle cx="32" cy="15" r="1.6" fill="var(--accent)"/></svg>`;
const waLink = () => `https://wa.me/${BYMAX.whatsapp}?text=${encodeURIComponent(BYMAX.mensaje)}`;
let toastT;
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => e.classList.remove('show'), 3200); }

/* ---------- Estructura común ---------- */
function shell(ruta) {
  const u = S.user;
  const navs = [['habitaciones', t('habitaciones')], ['experiencias', t('experiencias')], ['eventos', t('eventos')], ['contacto', t('contacto')]];
  const cuenta = u ? (u.rol === 'admin' ? `<a href="#admin" class="${ruta === 'admin' ? 'on' : ''}">${t('panel')}</a>` : `<a href="#cuenta" class="${ruta === 'cuenta' ? 'on' : ''}">${t('micuenta')}</a>`) : `<a href="#login" class="${ruta === 'login' ? 'on' : ''}">${t('ingresar')}</a>`;
  return `<div class="cinta">${t('cinta')} <a href="${waLink()}" target="_blank" rel="noopener">${BYMAX.nombre}</a></div>
  <header class="top"><div class="wrap">
    <a class="logo" href="#">${logo()}<span><b>${esc(T.nombre)}</b><small>${esc(T.tipo)} · ${esc(T.ciudad)}</small></span></a>
    <nav class="nav" id="nav">${navs.map(([h, n]) => `<a href="#${h}" class="${ruta === h || (h === 'habitaciones' && ruta.startsWith('hab-')) ? 'on' : ''}">${n}</a>`).join('')}${cuenta}</nav>
    <div class="tools">
      <div class="lang" role="group" aria-label="Idioma"><button data-lang="es" class="${lang === 'es' ? 'on' : ''}">ES</button><button data-lang="en" class="${lang === 'en' ? 'on' : ''}">EN</button></div>
      <a class="btn reservar" href="#reservar">${t('reservar')}</a>
      <button class="burger" id="burger" aria-label="Menú">${ic('menu', 'width="22" height="22"')}</button>
    </div></div></header>`;
}
function pie() {
  const c = T.contacto;
  return `<footer class="pie"><div class="wrap"><div class="cols">
    <div><a class="logo" href="#">${logo(true)}<span><b>${esc(T.nombre)}</b><small>${esc(T.tipo)} · ${esc(T.ciudad)}</small></span></a><p style="margin-top:16px;opacity:.8;max-width:34ch">${esc(L(T.lema))}</p></div>
    <div><h4>${t('habitaciones')}</h4>${habs().map(h => `<a href="#hab-${h.id}">${esc(L(h.nombre))}</a>`).join('')}</div>
    <div><h4>${T.nombre.split(' ')[0]}</h4><a href="#experiencias">${t('experiencias')}</a><a href="#eventos">${t('eventos')}</a><a href="#contacto">${t('contacto')}</a><a href="#login">${t('ingresar')}</a></div>
    <div><h4>${t('contacto')}</h4><p style="opacity:.85">${esc(c.direccion)}<br>${esc(c.telefono)}<br>${esc(c.email)}</p></div>
  </div><div class="legal"><span>© ${new Date().getFullYear()} ${esc(T.titulo || T.tipo + ' ' + T.nombre)} · ${t('cinta')} ${BYMAX.nombre}</span><a href="#creditos" style="display:inline">${t('creditos')}</a></div></div></footer>`;
}

/* ---------- Páginas ---------- */
const busq = { ini: addD(iso(hoy0()), 7), fin: addD(iso(hoy0()), 9), pax: 2 };
function buscador() {
  return `<form class="buscador" id="fbus">
    <label>${t('llegada')}<input type="date" name="ini" value="${busq.ini}" min="${iso(hoy0())}" required></label>
    <label>${t('salida')}<input type="date" name="fin" value="${busq.fin}" min="${addD(iso(hoy0()), 1)}" required></label>
    <label>${t('huespedes')}<select name="pax">${[1, 2, 3, 4].map(n => `<option ${n == busq.pax ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <button class="btn acc">${t('buscar')}</button></form>`;
}
function cardHab(h) {
  return `<a class="room" href="#hab-${h.id}"><figure><img src="${IMG(h.fotos[0], 800)}" alt="${esc(L(h.nombre))}" loading="lazy"><span class="tag">${h.m2} m² · ${h.capacidad} ${t('personas')}</span></figure>
  <div class="body"><h3>${esc(L(h.nombre))}</h3><p class="muted" style="font-size:15px">${esc(L(h.desc))}</p>
  <div class="foot"><div class="precio"><small>${t('desde')}</small><b>${clp(h.precio)}</b></div><span class="btn line sm">${t('verHab')}</span></div></div></a>`;
}
function pInicio() {
  const i = T.intro;
  return `<section class="hero"><img src="${IMG(T.hero, 1920)}" alt=""><div class="wrap">
    <div class="kicker">${esc(T.tipo)} · ${esc(T.ciudad)} · ${esc(T.desde)}</div>
    <h1>${esc(L(T.titularHero))}</h1><p class="lema">${esc(L(T.lema))}</p>${buscador()}</div></section>
  <section class="band"><div class="wrap intro">
    <div class="fotos2"><img class="marco" src="${IMG(i.foto)}" alt="" loading="lazy"><img src="${IMG(i.foto2, 800)}" alt="" loading="lazy"></div>
    <div><div class="kicker">${t('casa')}</div><h2>${esc(L(i.titulo))}</h2><p class="lead" style="margin-top:18px">${esc(L(i.texto))}</p>
    <div class="datos">${i.datos.map(d => `<div><b>${esc(d.n)}</b><span>${esc(L(d.t))}</span></div>`).join('')}</div></div></div></section>
  <section class="band" style="padding-top:0"><div class="wrap">
    <div class="shead"><div><div class="kicker">${t('habitaciones')}</div><h2>${t('nuestrasHab')}</h2></div><a class="btn line" href="#habitaciones">${t('todasHab')}</a></div>
    <div class="rooms">${habs().slice(0, 3).map(cardHab).join('')}</div></div></section>
  <section class="band oscuro"><div class="wrap"><div class="shead"><div><div class="kicker">${t('servicios')}</div><h2>${t('servLead')}</h2></div></div>
    <div class="servs">${T.servicios.map(s => `<div class="serv">${ic(s.i)}<h4>${esc(L(s.t))}</h4><p class="muted">${esc(L(s.d))}</p></div>`).join('')}</div></div></section>
  ${secExp(3)}${secEventos()}${secMapa()}`;
}
function secExp(n) {
  return `<section class="band"><div class="wrap"><div class="shead"><div><div class="kicker">${t('experiencias')}</div><h2>${t('descubre')}</h2><p class="lead" style="margin-top:12px">${t('expLead')}</p></div>${n ? `<a class="btn line" href="#experiencias">${t('noMas')}</a>` : ''}</div>
  <div class="exps">${T.experiencias.slice(0, n || 99).map(e => `<article class="exp"><img src="${IMG(e.foto, 960)}" alt="" loading="lazy"><div><span class="km">${esc(L(e.km))}</span><h3>${esc(L(e.t))}</h3><p>${esc(L(e.d))}</p></div></article>`).join('')}</div></div></section>`;
}
function secEventos() {
  const e = T.eventos;
  return `<section class="split" id="eventos-sec"><img src="${IMG(e.foto)}" alt="" loading="lazy"><div><div class="kicker">${t('eventos')}</div><h2>${esc(L(e.titulo))}</h2><p class="lead">${esc(L(e.texto))}</p>
  <div class="salones">${e.salones.map(s => `<div><b>${esc(s.n)}</b><span class="muted">${s.cap} ${t('personas')} · ${s.m2} m²</span></div>`).join('')}</div>
  <div><a class="btn" href="#contacto" data-asunto="${esc(L(e.titulo))}">${t('cotizar')}</a></div></div></section>`;
}
function secMapa() {
  const c = T.contacto;
  return `<section class="band"><div class="wrap mapa"><div class="cinfo"><div class="kicker">${t('comoLlegar')}</div><h2 style="margin-bottom:10px">${esc(T.nombre)}</h2>
    <div><span>${t('direccion')}</span>${esc(c.direccion)}</div><div><span>${t('telefono')}</span>${esc(c.telefono)}</div><div><span>${t('correo')}</span>${esc(c.email)}</div><div><span>${t('horario')}</span>${c.checkin} / ${c.checkout}</div></div>
    <iframe title="Mapa" loading="lazy" src="https://www.google.com/maps?q=${encodeURIComponent(c.mapa)}&output=embed"></iframe></div></section>`;
}
const phead = (tit, sub) => `<section class="phead"><div class="wrap"><div class="crumbs"><a href="#">${esc(T.nombre)}</a> / ${esc(tit)}</div><h1>${esc(tit)}</h1>${sub ? `<p class="lead" style="margin-top:12px">${esc(sub)}</p>` : ''}</div></section>`;
function pHabitaciones() {
  return phead(t('habitaciones'), t('habLead')) + `<section class="band"><div class="wrap"><div class="rooms">${habs().map(cardHab).join('')}</div></div></section>`;
}
function pHab(id) {
  const h = hab(id); if (!h || h.oculta) return pHabitaciones();
  const fotos = [...h.fotos, T.intro.foto];
  return phead(L(h.nombre), L(h.desc)) + `<section class="band"><div class="wrap det"><div>
    <div class="galeria" id="gal">${fotos.map(f => `<img src="${IMG(f)}" alt="" loading="lazy">`).join('')}</div>
    <div class="gnav"><button class="btn line sm" data-gal="-1" aria-label="Anterior">‹</button><button class="btn line sm" data-gal="1" aria-label="Siguiente">›</button></div>
    <div class="specs" style="margin-top:26px"><div><span>${t('superficie')}</span><b>${h.m2} m²</b></div><div><span>${t('capacidad')}</span><b>${h.capacidad} ${t('personas')}</b></div><div><span>${t('cama')}</span><b>${esc(L(h.cama))}</b></div><div><span>${t('vista')}</span><b>${esc(L(h.vista))}</b></div></div>
    <h3 style="margin:30px 0 14px">${t('incluye')}</h3><ul class="lista">${L(T.amenities).map(a => `<li>${esc(a)}</li>`).join('')}</ul></div>
    <aside class="caja"><div class="precio"><small>${t('desde')}</small><b>${clp(h.precio)}</b><small>${t('porNoche')}</small></div>
    <div class="rule"><i></i></div>
    <form id="fhab" class="grid2"><label class="f">${t('llegada')}<input class="inp" type="date" name="ini" value="${busq.ini}" min="${iso(hoy0())}"></label><label class="f">${t('salida')}<input class="inp" type="date" name="fin" value="${busq.fin}"></label>
    <button class="btn" style="grid-column:1/-1" data-hab="${h.id}">${t('reservarEsta')}</button></form></aside></div></section>`;
}
function pExperiencias() { return phead(t('experiencias'), t('expLead')) + secExp(0).replace('class="band"', 'class="band" style="padding-top:50px"'); }
function pEventos() { return phead(t('eventos'), '') + secEventos() + `<div style="height:60px"></div>`; }
function pContacto() {
  return phead(t('contacto'), '') + `<section class="band"><div class="wrap det"><form class="panel" id="fcont"><h3>${t('escribenos')}</h3>
    <div class="grid2"><label class="f">${t('nombre')}<input class="inp" name="nombre" required></label><label class="f">${t('email')}<input class="inp" type="email" name="email" required></label></div>
    <label class="f">${t('asunto')}<input class="inp" name="asunto" value="${esc(sessionAsunto || '')}"></label><label class="f">${t('comentarios').split('(')[0]}<textarea class="inp" name="texto" required></textarea></label>
    <div><button class="btn">${t('enviar')}</button></div></form>
    <div class="cinfo">${['direccion', 'telefono', 'correo'].map((k, i) => `<div><span>${t(k)}</span>${esc([T.contacto.direccion, T.contacto.telefono, T.contacto.email][i])}</div>`).join('')}
    <a class="btn acc" href="${waLink()}" target="_blank" rel="noopener">${ic('wa', 'width="20" height="20"')} WhatsApp</a></div></div></section>` + secMapa();
}
let sessionAsunto = '';

/* ---------- Reserva ---------- */
let R = { paso: 1, hab: null, extras: [], datos: {} };
function totalR() {
  const h = hab(R.hab); if (!h) return { n: 0, base: 0, ex: 0, tot: 0 };
  const n = nights(busq.ini, busq.fin), base = h.precio * n;
  const ex = R.extras.reduce((a, id) => { const e = EXTRAS.find(x => x.id === id); return a + (e.por === 'noche' ? e.precio * n : e.precio); }, 0);
  return { n, base, ex, tot: base + ex };
}
function resumenR() {
  const h = hab(R.hab), x = totalR();
  return `<aside class="caja"><h3>${t('resumen')}</h3><div class="resumen">
    <div class="l"><span>${t('fechas')}</span><b>${fmtD(busq.ini)} → ${fmtD(busq.fin)}</b></div>
    <div class="l"><span>${t('huespedes')}</span><b>${busq.pax}</b></div>
    ${h ? `<div class="l"><span>${esc(L(h.nombre))} × ${x.n} ${x.n === 1 ? t('noche') : t('noches')}</span><b>${clp(x.base)}</b></div>` : ''}
    ${R.extras.map(id => { const e = EXTRAS.find(z => z.id === id); return `<div class="l"><span>${esc(L(e.nombre))}</span><b>${clp(e.por === 'noche' ? e.precio * x.n : e.precio)}</b></div>`; }).join('')}
    <div class="l tot"><span>${t('total')}</span><span>${clp(x.tot)}</span></div></div><p class="muted" style="font-size:13px">${t('porNoche').split('·')[1] || ''}</p></aside>`;
}
function pReservar() {
  const pasos = [t('paso1'), t('paso2'), t('paso3')].map((p, i) => `<div class="${R.paso === i + 1 ? 'on' : ''} ${R.paso > i + 1 ? 'ok' : ''}"><b>${R.paso > i + 1 ? '✓' : i + 1}</b><span>${p}</span></div>`).join('');
  let body = '';
  if (R.paso === 1) {
    const n = nights(busq.ini, busq.fin), valid = n > 0;
    body = `<div class="resv"><div style="display:grid;gap:16px">
      <form id="fres" class="panel"><div class="grid2" style="grid-template-columns:repeat(3,minmax(0,1fr))"><label class="f">${t('llegada')}<input class="inp" type="date" name="ini" value="${busq.ini}" min="${iso(hoy0())}"></label><label class="f">${t('salida')}<input class="inp" type="date" name="fin" value="${busq.fin}"></label><label class="f">${t('huespedes')}<select class="inp" name="pax">${[1, 2, 3, 4].map(k => `<option ${k == busq.pax ? 'selected' : ''}>${k}</option>`).join('')}</select></label></div></form>
      ${valid ? habs().filter(h => h.capacidad >= busq.pax).map(h => { const lib = libres(h, busq.ini, busq.fin); return `<div class="opc ${R.hab === h.id ? 'sel' : ''} ${lib ? '' : 'agotado'}"><img src="${IMG(h.fotos[0], 640)}" alt="" loading="lazy"><div><h3>${esc(L(h.nombre))}</h3><p class="muted" style="font-size:14px">${h.m2} m² · ${esc(L(h.cama))} · ${esc(L(h.vista))}</p>${lib && lib <= 2 ? `<p class="quedan">${lib === 1 ? t('queda1') : `${t('quedan')} ${lib} ${t('unidades')}`}</p>` : ''}</div>
        <div style="display:grid;gap:8px;justify-items:end"><div class="precio" style="text-align:right"><b>${clp(h.precio * n)}</b><small>${n} ${n === 1 ? t('noche') : t('noches')}</small></div>${lib ? `<button class="btn sm ${R.hab === h.id ? '' : 'line'}" data-sel="${h.id}">${R.hab === h.id ? t('elegida') : t('elegir')}</button>` : `<span class="muted" style="font-size:14px">${t('agotada')}</span>`}</div></div>`; }).join('') : `<p class="err">${t('fechasInv')}</p>`}
      <div class="panel"><h3>${t('extras')}</h3>${EXTRAS.map(e => `<label class="chk"><input type="checkbox" data-ex="${e.id}" ${R.extras.includes(e.id) ? 'checked' : ''}><span><b>${esc(L(e.nombre))}</b><br><span class="muted" style="font-size:14px">${clp(e.precio)} ${e.por === 'noche' ? t('porNocheX') : t('porReserva')}</span></span></label>`).join('')}</div>
      <p class="err" id="rerr"></p><div><button class="btn" id="r1">${t('continuar')}</button></div></div>${resumenR()}</div>`;
  } else if (R.paso === 2) {
    const u = S.user && S.user.rol === 'huesped' ? S.user : {};
    const d = { nombre: u.nombre || '', email: u.email || '', ...R.datos };
    body = `<div class="resv"><form class="panel" id="fdat"><div class="grid2"><label class="f">${t('nombre')}<input class="inp" name="nombre" value="${esc(d.nombre)}" autocomplete="name"></label><label class="f">${t('email')}<input class="inp" type="email" name="email" value="${esc(d.email)}" autocomplete="email"></label>
      <label class="f">${t('fono')}<input class="inp" name="fono" value="${esc(d.fono || '')}" autocomplete="tel" placeholder="+56 9 …"></label><label class="f">${t('pais')}<input class="inp" name="pais" value="${esc(d.pais || 'Chile')}"></label></div>
      <label class="f">${t('comentarios')}<textarea class="inp" name="coment">${esc(d.coment || '')}</textarea></label><p class="err" id="rerr"></p>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" class="btn line" id="r0">${t('volver')}</button><button class="btn">${t('confirmar')}</button></div></form>${resumenR()}</div>`;
  } else {
    const r = S.reservas.find(x => x.id === R.ultimo);
    body = `<div class="ok-box"><div class="sello">${ic('check', 'width="40" height="40"')}</div><h2>${t('listo')}</h2><p class="muted">${t('listoTxt')}</p><div class="codigo">${esc(r.id)}</div>
      <p>${esc(L(hab(r.hab).nombre))} · ${fmtD(r.ini)} → ${fmtD(r.fin)} · <b>${clp(r.total)}</b></p><p class="muted" style="font-size:14px">${t('demoNota')}</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">${S.user && S.user.rol === 'huesped' ? `<a class="btn" href="#cuenta">${t('verReservas')}</a>` : ''}<a class="btn line" href="#" id="rfin">${t('inicio')}</a></div></div>`;
  }
  return phead(t('reservar'), '') + `<section class="band" style="padding-top:40px"><div class="wrap"><div class="pasos">${pasos}</div>${body}</div></section>`;
}

/* ---------- Login y cuenta ---------- */
const CRED = { huesped: ['huesped@demo.cl', 'demo1234', 'Huésped Demo'], admin: ['admin@demo.cl', 'demo1234', 'Administración'] };
let loginTab = 'huesped';
function pLogin() {
  const c = CRED[loginTab];
  return phead(t('ingresar'), '') + `<section class="band"><div class="auth">
    <div class="tabs"><button data-tab="huesped" class="${loginTab === 'huesped' ? 'on' : ''}">${t('huesped')}</button><button data-tab="admin" class="${loginTab === 'admin' ? 'on' : ''}">${t('admin')}</button></div>
    <div class="demo-cred"><b>${t('credDemo')}:</b> <code>${c[0]}</code> / <code>${c[1]}</code></div>
    <form id="flog" style="display:grid;gap:14px"><label class="f">${t('email')}<input class="inp" name="email" type="email" autocomplete="username"></label><label class="f">${t('clave')}<input class="inp" name="clave" type="password" autocomplete="current-password"></label>
    <p class="err" id="lerr"></p><button class="btn">${t('entrar')}</button></form>
    <button class="btn line" id="ldemo">${t('entrarDemo')}</button></div></section>`;
}
function entrar(rol) { const c = CRED[rol]; S.user = { rol, email: c[0], nombre: c[2] }; save(); location.hash = rol === 'admin' ? 'admin' : 'cuenta'; }
function pCuenta() {
  if (!S.user) { location.hash = 'login'; return ''; }
  const mias = S.reservas.filter(r => r.propia).sort((a, b) => b.ini.localeCompare(a.ini));
  return phead(`${t('hola')}, ${S.user.nombre}`, S.user.email) + `<section class="band" style="padding-top:40px"><div class="wrap cuenta">
    <div class="shead" style="margin:0"><h2>${t('misReservas')}</h2><div style="display:flex;gap:10px"><a class="btn" href="#reservar">${t('reservar')}</a><button class="btn line" id="salir">${t('salir')}</button></div></div>
    ${mias.length ? mias.map(r => { const h = hab(r.hab); return `<div class="rcard"><img src="${IMG(h.fotos[0], 480)}" alt=""><div style="display:grid;gap:6px"><span class="estado e-${r.estado}">${t('e_' + r.estado)}</span><h3>${esc(L(h.nombre))}</h3><p class="muted">${fmtD(r.ini)} → ${fmtD(r.fin)} · ${r.huespedes} ${t('personas')} · ${t('codigo')} ${esc(r.id)}</p></div>
      <div style="display:grid;gap:8px;justify-items:end"><b class="precio"><b>${clp(r.total)}</b></b>${['confirmada', 'pendiente'].includes(r.estado) ? `<button class="btn danger sm" data-cancel="${esc(r.id)}">${t('cancelar')}</button>` : ''}</div></div>`; }).join('') : `<p class="muted">${t('sinReservas')}</p>`}
  </div></section>`;
}

/* ---------- Panel admin ---------- */
let aTab = 'resumen', fEstado = '', fTxt = '';
function pAdmin() {
  if (!S.user || S.user.rol !== 'admin') { loginTab = 'admin'; location.hash = 'login'; return ''; }
  const tabs = [['resumen', 'grafico', t('resumenA')], ['reservas', 'lista', t('reservasA')], ['calendario', 'cal', t('calendario')], ['habitaciones', 'cama', t('habsA')], ['mensajes', 'sobre', t('mensajes')]];
  const vistas = { resumen: aResumen, reservas: aReservas, calendario: aCalendario, habitaciones: aHabs, mensajes: aMensajes };
  return `<div class="admin"><aside class="side">${tabs.map(([id, i, n]) => `<button data-atab="${id}" class="${aTab === id ? 'on' : ''}">${ic(i)}${n}</button>`).join('')}
    <div class="who">${esc(S.user.email)}<br><button id="salir" style="padding:6px 0;min-height:0">${t('salir')}</button></div></aside><main class="amain">${vistas[aTab]()}</main></div>`;
}
const hoyS = () => iso(hoy0());
function aResumen() {
  const d = hoyS(), mes = d.slice(0, 7);
  const lleg = S.reservas.filter(r => activa(r) && r.ini === d), sal = S.reservas.filter(r => activa(r) && r.fin === d);
  const ing = S.reservas.filter(r => activa(r) && r.ini.slice(0, 7) === mes).reduce((a, r) => a + r.total, 0);
  const dias = Array.from({ length: 14 }, (_, i) => addD(d, i));
  const can = {}; S.reservas.filter(activa).forEach(r => can[r.canal] = (can[r.canal] || 0) + 1);
  const totC = Object.values(can).reduce((a, b) => a + b, 0);
  const prox = S.reservas.filter(r => activa(r) && r.ini >= d && r.estado !== 'completada').sort((a, b) => a.ini.localeCompare(b.ini)).slice(0, 6);
  return `<div class="shead" style="margin:0"><div><div class="kicker">${esc(T.tipo)} ${esc(T.nombre)}</div><h2>${t('resumenA')}</h2></div><button class="btn line sm" id="reset">${t('restablecer')}</button></div>
  <div class="kpis"><div class="kpi"><span>${t('ocupHoy')}</span><b>${ocupacion(d)}%</b><small>${fmtD(d)}</small></div><div class="kpi"><span>${t('llegadasHoy')}</span><b>${lleg.length}</b><small>${t('checkin')} ${T.contacto.checkin}</small></div><div class="kpi"><span>${t('salidasHoy')}</span><b>${sal.length}</b><small>Check-out ${T.contacto.checkout}</small></div><div class="kpi"><span>${t('ingresosMes')}</span><b style="font-size:30px">${clp(ing)}</b><small>${new Date().toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', { month: 'long', year: 'numeric' })}</small></div></div>
  <div class="two"><div class="panel"><h3>${t('ocup14')}</h3><div class="barras">${dias.map((x, i) => { const o = ocupacion(x); return `<div><em>${o}%</em><i class="${i ? '' : 'hoy'}" style="height:${o * 1.4}px"></i><span>${parse(x).getDate()}</span></div>`; }).join('')}</div></div>
  <div class="panel"><h3>${t('canales')}</h3><div class="canales">${Object.entries(can).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="row"><span>${esc(k)}</span><div class="bar"><i style="width:${Math.round(v / totC * 100)}%"></i></div><b class="n" style="text-align:right">${Math.round(v / totC * 100)}%</b></div>`).join('')}</div></div></div>
  <div class="panel"><h3>${t('proximas')}</h3><div class="scroll">${tablaR(prox, false)}</div></div>`;
}
function tablaR(list, acciones = true) {
  return `<table class="tabla"><thead><tr><th>${t('codigo')}</th><th>${t('huesped')}</th><th>${t('habitacion')}</th><th>${t('fechas')}</th><th>${t('canal')}</th><th>${t('estado')}</th><th class="n">${t('total')}</th>${acciones ? `<th>${t('acciones')}</th>` : ''}</tr></thead><tbody>
  ${list.map(r => `<tr><td><b>${esc(r.id)}</b></td><td>${esc(r.nombre)}</td><td>${esc(L(hab(r.hab).nombre))}</td><td style="white-space:nowrap">${fmtD(r.ini)} → ${fmtD(r.fin)}</td><td>${esc(r.canal)}</td><td><span class="estado e-${r.estado}">${t('e_' + r.estado)}</span></td><td class="n">${clp(r.total)}</td>
  ${acciones ? `<td style="white-space:nowrap">${r.estado === 'pendiente' ? `<button class="btn sm" data-est="${esc(r.id)}:confirmada">${t('confirmarA')}</button> ` : ''}${r.estado === 'confirmada' && r.ini <= hoyS() ? `<button class="btn sm" data-est="${esc(r.id)}:checkin">${t('checkin')}</button> ` : ''}${['confirmada', 'pendiente'].includes(r.estado) ? `<button class="btn danger sm" data-est="${esc(r.id)}:cancelada">${t('cancelar')}</button>` : ''}</td>` : ''}</tr>`).join('')}</tbody></table>`;
}
function aReservas() {
  const q = fTxt.toLowerCase();
  const list = S.reservas.filter(r => (!fEstado || r.estado === fEstado) && (!q || r.nombre.toLowerCase().includes(q) || r.id.toLowerCase().includes(q))).sort((a, b) => b.ini.localeCompare(a.ini));
  return `<h2>${t('reservasA')}</h2><div class="filtros"><input class="inp" id="ftxt" placeholder="${t('buscarR')}" value="${esc(fTxt)}"><select class="inp" id="fest"><option value="">${t('todos')}</option>${['pendiente', 'confirmada', 'checkin', 'completada', 'cancelada'].map(e => `<option value="${e}" ${fEstado === e ? 'selected' : ''}>${t('e_' + e)}</option>`).join('')}</select><span class="muted" style="font-size:14px">${list.length}</span></div>
  <div class="scroll">${tablaR(list.slice(0, 80))}</div>`;
}
function aCalendario() {
  const d = hoyS(), dias = Array.from({ length: 14 }, (_, i) => addD(d, i));
  return `<h2>${t('calendario')}</h2><p class="muted">${t('habsA')} ${t('disponibles')} / ${t('unidadesA').toLowerCase()}</p><div class="scroll"><div class="cal" style="grid-template-columns:170px repeat(14,minmax(0,1fr))">
  <div class="h rn">${t('habitacion')}</div>${dias.map(x => `<div class="h">${parse(x).toLocaleDateString(lang === 'es' ? 'es-CL' : 'en-US', { weekday: 'short' })}<br>${parse(x).getDate()}</div>`).join('')}
  ${habs(true).map(h => `<div class="rn">${esc(L(h.nombre))}</div>${dias.map(x => { const lib = libres(h, x, addD(x, 1)), p = 1 - lib / h.unidades; return `<div style="background:color-mix(in srgb,var(--primary) ${Math.round(p * 70)}%,var(--surface));color:${p > .55 ? 'var(--primaryInk)' : 'inherit'};font-weight:700">${lib}/${h.unidades}</div>`; }).join('')}`).join('')}</div></div>`;
}
function aHabs() {
  return `<h2>${t('habsA')}</h2><div class="panel">${habs(true).map(h => `<div class="hedit"><img src="${IMG(h.fotos[0], 320)}" alt=""><div><b>${esc(L(h.nombre))}</b><br><span class="muted" style="font-size:13px">${h.unidades} ${t('unidadesA').toLowerCase()} · ${h.m2} m²</span></div>
    <label class="f">${t('precioNoche')}<input class="inp" type="number" step="1000" min="0" value="${h.precio}" data-precio="${h.id}"></label>
    <label class="switch"><input type="checkbox" data-vis="${h.id}" ${h.oculta ? '' : 'checked'}>${t('activa')}</label><a class="btn line sm" href="#hab-${h.id}" target="_blank" rel="noopener">${t('verHab')}</a></div>`).join('')}
    <div><button class="btn" id="gHabs">${t('guardar')}</button></div></div>`;
}
function aMensajes() {
  return `<h2>${t('mensajes')}</h2>${S.mensajes.length ? S.mensajes.map(m => `<div class="panel"><div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><b>${esc(m.nombre)} · ${esc(m.email)}</b><span class="muted">${fmtD(m.fecha)}</span></div><h3>${esc(m.asunto)}</h3><p>${esc(m.texto)}</p></div>`).join('') : `<p class="muted">${t('sinMensajes')}</p>`}`;
}

/* ---------- Créditos y vitrina ---------- */
function pCreditos() {
  return phead(t('creditos'), t('fotosRef')) + `<section class="band"><div class="wrap"><ul class="creditos">${Object.entries(FOTOS).filter(([k]) => new RegExp(`[:\\[,]"${k}"`).test(JSON.stringify(T))).map(([, f]) => { const n = decodeURIComponent(f.p.split('/').pop()); return `<li><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(n)}" target="_blank" rel="noopener">${esc(n.replace(/_/g, ' '))}</a> — ${esc(f.a)} · ${esc(f.l)}</li>`; }).join('')}</ul></div></section>`;
}
function vitrina() {
  document.title = 'Demos de hoteles · Bymax';
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = TEMAS.salitrero.fuentes.url; document.head.appendChild(l);
  const cards = [...Object.values(TEMAS).map(x => ({ id: x.id, nombre: x.nombre, estilo: x.estilo, foto: x.hero, ok: true })), ...PROXIMOS];
  document.body.className = 'vitrina';
  document.body.innerHTML = `<div class="wrap band"><div style="display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;align-items:center;margin-bottom:40px"><b style="font-size:20px">Bymax</b><div class="lang"><button data-lang="es" class="${lang === 'es' ? 'on' : ''}">ES</button><button data-lang="en" class="${lang === 'en' ? 'on' : ''}">EN</button></div></div>
  <h1 style="font-size:clamp(40px,6vw,72px);max-width:16ch">${t('vitrina')}</h1><p style="font-size:18px;opacity:.8;max-width:60ch;margin:18px 0 40px">${t('vitrinaLead')}</p>
  <div class="vgrid">${cards.map(c => `<a class="vcard ${c.ok ? '' : 'soon'}" href="${c.ok ? '/' + c.id : '#'}" ${c.ok ? '' : 'aria-disabled="true"'}><img src="${IMG(c.foto, 960)}" alt=""><div><span class="pill">${esc(L(c.estilo))}</span><h3 style="font-size:32px">${esc(c.nombre)}</h3><span style="font-weight:700">${c.ok ? t('verDemo') + ' →' : t('proximamente')}</span></div></a>`).join('')}</div>
  <p style="margin-top:40px"><a class="btn" style="background:#25d366;border-color:#25d366;color:#fff" href="${waLink()}" target="_blank" rel="noopener">${t('hablemos')}</a></p>
  <p style="margin-top:30px;font-size:13px;opacity:.6">${t('fotosRef')}</p></div>`;
}

/* ---------- Router y eventos ---------- */
function render() {
  const ruta = location.hash.slice(1);
  document.documentElement.lang = lang;
  let main;
  if (ruta === 'habitaciones') main = pHabitaciones();
  else if (ruta.startsWith('hab-')) main = pHab(ruta.slice(4));
  else if (ruta === 'experiencias') main = pExperiencias();
  else if (ruta === 'eventos') main = pEventos();
  else if (ruta === 'contacto') main = pContacto();
  else if (ruta === 'reservar') main = pReservar();
  else if (ruta === 'login') main = pLogin();
  else if (ruta === 'cuenta') main = pCuenta();
  else if (ruta === 'admin') main = pAdmin();
  else if (ruta === 'creditos') main = pCreditos();
  else main = pInicio();
  if (!main) return;
  const admin = ruta === 'admin';
  const sw = showroom ? `<div class="showroom"><b>${t('estilos')}</b>${Object.values(TEMAS).map(x => `<a class="${x.id === slug ? 'on' : ''}" href="/${x.id}?showroom${location.hash}">${esc(L(x.estilo))}</a>`).join('')}${PROXIMOS.map(p => `<span>${esc(L(p.estilo))}</span>`).join('')}</div>` : '';
  document.body.innerHTML = shell(ruta) + `<main>${main}</main>` + (admin ? '' : pie() + `<a class="wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ic('wa')}</a>`) + `${sw}<div class="toast" id="toast" role="status"></div>`;
}
function go() { if (location.hash !== '#reservar' && R.paso === 3) R = { paso: 1, hab: null, extras: [], datos: {} }; render(); window.scrollTo(0, 0); }

document.addEventListener('click', e => {
  const el = e.target.closest('button,a,input'); if (!el) return;
  const d = el.dataset;
  if (d.lang) { lang = d.lang; try { localStorage.setItem('hid_lang', lang); } catch (x) {} T ? render() : vitrina(); return; }
  if (!T) { if (el.closest('.vcard.soon')) e.preventDefault(); return; }
  if (el.id === 'burger') { $('#nav').classList.toggle('open'); return; }
  if (el.closest('#nav') && el.tagName === 'A') $('#nav').classList.remove('open');
  if (d.asunto) sessionAsunto = d.asunto;
  if (d.gal) { const g = $('#gal'); g.scrollBy({ left: g.clientWidth * Number(d.gal), behavior: 'smooth' }); return; }
  if (d.sel) { R.hab = d.sel; render(); return; }
  if (d.ex) { R.extras = el.checked ? [...new Set([...R.extras, d.ex])] : R.extras.filter(x => x !== d.ex); const box = document.querySelector('.resv>aside'); if (box) box.outerHTML = resumenR(); return; }
  if (el.id === 'r1') { if (nights(busq.ini, busq.fin) < 1) { $('#rerr').textContent = t('fechasInv'); return; } if (!R.hab) { $('#rerr').textContent = t('eligeHab'); return; } R.paso = 2; go(); return; }
  if (el.id === 'r0') { R.paso = 1; go(); return; }
  if (el.id === 'rfin') { R = { paso: 1, hab: null, extras: [], datos: {} }; }
  if (d.tab) { loginTab = d.tab; render(); return; }
  if (el.id === 'ldemo') { entrar(loginTab); return; }
  if (el.id === 'salir') { S.user = null; save(); location.hash = ''; render(); return; }
  if (d.cancel) { const r = S.reservas.find(x => x.id === d.cancel); if (r) { r.estado = 'cancelada'; save(); render(); toast(`${r.id} · ${t('e_cancelada')}`); } return; }
  if (d.atab) { aTab = d.atab; render(); return; }
  if (d.est) { const [id, es] = d.est.split(':'); const r = S.reservas.find(x => x.id === id); if (r) { r.estado = es; save(); render(); toast(`${id} · ${t('e_' + es)}`); } return; }
  if (el.id === 'reset') { const u = S.user; S = seed(); S.user = u; save(); render(); toast(t('restablecido')); return; }
  if (el.id === 'gHabs') {
    document.querySelectorAll('[data-precio]').forEach(i => { const v = Math.max(0, Math.round(Number(i.value) || 0)); const base = T.habitaciones.find(h => h.id === i.dataset.precio).precio; if (v === base) delete S.precios[i.dataset.precio]; else S.precios[i.dataset.precio] = v; });
    document.querySelectorAll('[data-vis]').forEach(i => { if (i.checked) delete S.ocultas[i.dataset.vis]; else S.ocultas[i.dataset.vis] = true; });
    save(); render(); toast(t('guardado')); return;
  }
});
document.addEventListener('change', e => {
  const f = e.target.form;
  if (f && (f.id === 'fres' || f.id === 'fhab')) {
    const fd = new FormData(f); busq.ini = fd.get('ini') || busq.ini; busq.fin = fd.get('fin') || busq.fin; if (fd.get('pax')) busq.pax = Number(fd.get('pax'));
    if (nights(busq.ini, busq.fin) < 1) { busq.fin = addD(busq.ini, 1); }
    if (f.id === 'fres') { const h = hab(R.hab); if (h && h.capacidad < busq.pax) R.hab = null; render(); }
  }
  if (e.target.id === 'fest') { fEstado = e.target.value; render(); }
});
document.addEventListener('input', e => {
  if (e.target.id === 'ftxt') { fTxt = e.target.value; const pos = e.target.selectionStart; render(); const i = $('#ftxt'); i.focus(); i.setSelectionRange(pos, pos); }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, fd = Object.fromEntries(new FormData(f));
  if (f.id === 'fbus') { busq.ini = fd.ini; busq.fin = nights(fd.ini, fd.fin) > 0 ? fd.fin : addD(fd.ini, 1); busq.pax = Number(fd.pax); R = { paso: 1, hab: null, extras: [], datos: {} }; location.hash = 'reservar'; }
  else if (f.id === 'fhab') { const b = f.querySelector('[data-hab]'); busq.ini = fd.ini; busq.fin = nights(fd.ini, fd.fin) > 0 ? fd.fin : addD(fd.ini, 1); R = { paso: 1, hab: b.dataset.hab, extras: [], datos: {} }; location.hash = 'reservar'; }
  else if (f.id === 'fdat') {
    R.datos = fd;
    if (!fd.nombre.trim() || !fd.email.trim() || !fd.fono.trim()) { $('#rerr').textContent = t('completa'); return; }
    const h = hab(R.hab), x = totalR();
    if (!libres(h, busq.ini, busq.fin)) { R.paso = 1; go(); return; }
    let id; do { id = T.monograma + Math.floor(2000 + Math.random() * 7999); } while (S.reservas.some(r => r.id === id));
    S.reservas.push({ id, hab: h.id, nombre: fd.nombre.trim(), email: fd.email.trim(), ini: busq.ini, fin: busq.fin, huespedes: busq.pax, canal: 'Web directa', estado: 'confirmada', total: x.tot, extras: R.extras, creada: hoyS(), propia: !!(S.user && S.user.rol === 'huesped') || fd.email.trim().toLowerCase() === 'huesped@demo.cl' });
    save(); R.ultimo = id; R.paso = 3; go();
  }
  else if (f.id === 'flog') {
    const ok = Object.entries(CRED).find(([, c]) => c[0] === (fd.email || '').trim().toLowerCase() && c[1] === fd.clave);
    if (ok) entrar(ok[0]); else $('#lerr').textContent = t('credMal');
  }
  else if (f.id === 'fcont') { S.mensajes.unshift({ fecha: hoyS(), nombre: fd.nombre, email: fd.email, asunto: fd.asunto || t('contacto'), texto: fd.texto }); save(); sessionAsunto = ''; f.reset(); toast(t('enviado')); }
});
window.addEventListener('hashchange', () => { if (T) go(); });

if (T) { aplicarTema(); render(); } else vitrina();
}
