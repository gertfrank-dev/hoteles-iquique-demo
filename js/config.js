/* =========================================================
   CONFIGURACIÓN DE LAS DEMOS — Bymax
   Para re-marcar una demo para un hotel real, edita su tema
   en TEMAS: nombre, colores, fuentes, fotos, habitaciones,
   precios y contacto. El resto del sitio se adapta solo.
   ========================================================= */

const BYMAX = {
  nombre: 'Bymax',
  whatsapp: '56987537263',
  mensaje: 'Hola Max, vi la demo de hotel de Bymax y me interesa una página para mi hotel.'
};

/* Fotos libres de Wikimedia Commons (se acreditan en #creditos).
   p = ruta del archivo en Commons, a = autor, l = licencia */
const FOTOS = {
  baquedano:   { p: '6/6f/Iquique%2C_Chile%2C_tranv%C3%ADas_tur%C3%ADsticos%2C_Paseo_Baquedano.jpg', a: 'Carlos Teixidor Cadenas', l: 'CC BY-SA 4.0' },
  baquedano2:  { p: 'b/be/Avenida_o_Paseo_Baquedano%2C_Iquique%2C_Chile.jpg', a: 'Carlos Teixidor Cadenas', l: 'CC BY-SA 4.0' },
  humberstone: { p: '7/73/Oficinas_salitreras_de_Humberstone_y_Santa_Laura%2C_Chile%2C_2016-02-11%2C_DD_25.jpg', a: 'Diego Delso', l: 'CC BY-SA 4.0' },
  humbHdr:     { p: '5/52/Oficinas_salitreras_de_Humberstone_y_Santa_Laura%2C_Chile%2C_2016-02-11%2C_DD_63-65_HDR.jpg', a: 'Diego Delso', l: 'CC BY-SA 4.0' },
  teatroHumb:  { p: '7/78/Chile_Teatro_Humberstone_1.jpg', a: 'Pablo Trincado', l: 'CC BY 2.0' },
  relojHumb:   { p: 'a/ae/Clock_in_Oficina_Salitrera_Humberstone.jpg', a: 'Till Niermann', l: 'CC BY-SA 3.0' },
  santaLaura:  { p: '0/0d/Salitrera_Santa_Laura.jpg', a: 'Claudiorodriguez', l: 'CC BY-SA 3.0' },
  cavancha:    { p: '6/6c/Playa_Cavancha%2C_Iquique..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  atardecer:   { p: '8/85/Puesta_de_sol_Cavancha%2C_Iquique.jpg', a: 'Piolina123', l: 'CC BY-SA 3.0' },
  reloj:       { p: '7/74/Torre_Reloj_de_la_Plaza_Prat_%28Iquique%2C_Chile%2C_2012-02-07%29.jpg', a: 'Richardfotografias', l: 'CC BY-SA 3.0' },
  teatro:      { p: 'c/cb/Teatro_Municipal_1.JPG', a: 'Javier2601', l: 'CC BY-SA 3.0' },
  astoreca:    { p: '3/3c/Palacio_Astoreca_de_Iquique.JPG', a: 'Javier2601', l: 'CC BY-SA 3.0' },
  parapente:   { p: '9/91/Paragliding_over_Iquique.jpg', a: 'Teosaurio', l: 'CC BY-SA 2.0' },
  dragon:      { p: '4/43/Desde_el_aire%2C_Cerro_Drag%C3%B3n_y_ciudad_de_Iquique._I_regi%C3%B3n..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  zofri:       { p: '8/84/Mall_ZOFRI.jpg', a: 'Viva Iquique weblog', l: 'CC BY 2.0' },
  pica:        { p: '5/58/Oasis_de_Pica._I_regi%C3%B3n..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  costanera:   { p: 'b/b5/Anochecer_en_borde_costero_Iquique..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  vista:       { p: '6/6e/Vista_de_Iquique%2C_Chile%2C_2016-02-11%2C_DD_20.JPG', a: 'Diego Delso', l: 'CC BY-SA 4.0' },
  lobby:       { p: '3/3d/Hotel_Victoria_Lobby_%282011%29.jpg', a: 'RajeevRuparell', l: 'CC BY-SA 3.0' },
  hab1:        { p: 'a/aa/Hotel_room_Hotel_Burgenland_in_Eisenstadt.JPG', a: 'Usien', l: 'CC BY-SA 3.0' },
  familia:     { p: '7/77/Bridal_Tea_House_Hotel_-_Classic_Family_Room.jpg', a: 'Cherryc032188', l: 'CC BY-SA 3.0' },
  salz:        { p: '4/42/Hotel_Kasererbr%C3%A4u%2C_Salzburg_-_Zimmer_323_%2805%29.jpg', a: '1971markus', l: 'CC BY-SA 4.0' },
  hab3:        { p: 'f/f2/Bed_at_Hotel_Esplanade_in_Stockholm_in_the_evening.jpg', a: 'JIP', l: 'CC BY-SA 4.0' },
  hab5:        { p: '4/42/Canopy_bed_of_Amantaka_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  hab6:        { p: '0/03/Hotel_bed_with_lit_lamp_at_Hotel_Esplanade_in_October_2023.jpg', a: 'JIP', l: 'CC BY-SA 4.0' },
  restaurante: { p: 'f/f3/Restaurant_room_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  mesa:        { p: '7/72/Restaurant_table_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  biblioteca:  { p: 'f/fc/Interior_of_the_library_at_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  salon:       { p: '2/2e/Lobby_dan_ruang_makan_hotel_Le_Nostalgie.jpg', a: 'Mirani Pramitasari', l: 'CC BY-SA 4.0' }
};

/* Wikimedia solo entrega miniaturas en tamaños estándar */
const IMG = (key, w = 1280) => {
  const f = FOTOS[key]; if (!f) return '';
  w = [500, 960, 1280, 1920].find(s => s >= w) || 1920;
  return `https://upload.wikimedia.org/wikipedia/commons/thumb/${f.p}/${w}px-${f.p.split('/').pop()}`;
};

/* Extras que se pueden sumar a una reserva */
const EXTRAS = [
  { id: 'traslado', precio: 18000, por: 'reserva', nombre: { es: 'Traslado aeropuerto Diego Aracena', en: 'Diego Aracena airport transfer' } },
  { id: 'estacionamiento', precio: 7000, por: 'noche', nombre: { es: 'Estacionamiento privado', en: 'Private parking' } },
  { id: 'latecheckout', precio: 25000, por: 'reserva', nombre: { es: 'Late check-out hasta las 16:00', en: 'Late check-out until 4 pm' } },
  { id: 'romantico', precio: 30000, por: 'reserva', nombre: { es: 'Decoración romántica y espumante', en: 'Romantic set-up with sparkling wine' } }
];

/* ================== TEMAS ================== */
const TEMAS = {
  salitrero: {
    id: 'salitrero',
    estilo: { es: 'Salitrero', en: 'Nitrate era' },
    nombre: 'Casona Baquedano',
    tipo: 'Hotel',
    monograma: 'CB',
    desde: '1908',
    ciudad: 'Iquique',
    colores: {
      bg: '#f4eee3', surface: '#fffcf6', ink: '#2a211b', muted: '#6b5d50', line: '#ddd2c0',
      primary: '#2f5b4f', primaryInk: '#fdfaf3', accent: '#a8834a', dark: '#33261d', darkInk: '#f4eee3'
    },
    fuentes: {
      url: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500&family=Mulish:wght@400;600;700&display=swap',
      titulo: "'Cormorant Garamond', Georgia, serif",
      texto: "'Mulish', system-ui, sans-serif"
    },
    hero: 'baquedano',
    lema: {
      es: 'Una casona del ciclo del salitre, a pasos del Paseo Baquedano y del mar.',
      en: 'A nitrate-era mansion, steps from Paseo Baquedano and the sea.'
    },
    titularHero: { es: 'La elegancia del Iquique de 1908', en: 'The elegance of 1908 Iquique' },
    intro: {
      foto: 'lobby', foto2: 'biblioteca',
      titulo: { es: 'Una casa con historia, un servicio de hoy', en: 'A house with history, service for today' },
      texto: {
        es: 'Levantada en pino oregón cuando el salitre hacía de Iquique uno de los puertos más ricos del Pacífico, la Casona conserva sus galerías, mamparas y cielos altos. Hoy reúne 28 habitaciones, terraza con piscina y un restaurante que celebra la cocina del norte grande.',
        en: 'Built in Oregon pine when nitrate made Iquique one of the richest ports on the Pacific, the Casona keeps its galleries, glass doors and high ceilings. Today it has 28 rooms, a rooftop pool and a restaurant celebrating northern Chilean cuisine.'
      },
      datos: [
        { n: '28', t: { es: 'habitaciones', en: 'rooms' } },
        { n: '1908', t: { es: 'año de la casona', en: 'year built' } },
        { n: '600 m', t: { es: 'a playa Cavancha', en: 'to Cavancha beach' } }
      ]
    },
    contacto: {
      direccion: 'Paseo Baquedano 1180, Iquique, Chile',
      telefono: '+56 57 240 0100',
      email: 'reservas@casonabaquedano.cl',
      mapa: 'Paseo Baquedano, Iquique, Chile',
      checkin: '15:00', checkout: '12:00'
    },
    habitaciones: [
      { id: 'clasica', precio: 69900, capacidad: 2, m2: 22, unidades: 8, fotos: ['salz', 'hab1'],
        nombre: { es: 'Clásica', en: 'Classic' },
        cama: { es: 'Queen o 2 twin', en: 'Queen or 2 twins' }, vista: { es: 'Patio interior', en: 'Inner courtyard' },
        desc: { es: 'Piso de madera original, ventanal al patio de la casona y baño renovado con ducha amplia.', en: 'Original wooden floors, window onto the courtyard and a renovated bathroom with walk-in shower.' } },
      { id: 'superior', precio: 84900, capacidad: 2, m2: 26, unidades: 8, fotos: ['hab6', 'hab1'],
        nombre: { es: 'Superior Vista Ciudad', en: 'Superior City View' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Paseo Baquedano', en: 'Paseo Baquedano' },
        desc: { es: 'Balcón hacia el Paseo Baquedano, escritorio de trabajo y cafetera de cápsulas.', en: 'Balcony over Paseo Baquedano, work desk and capsule coffee machine.' } },
      { id: 'deluxe', precio: 109900, capacidad: 2, m2: 30, unidades: 6, fotos: ['hab3', 'hab6'],
        nombre: { es: 'Deluxe Vista al Mar', en: 'Deluxe Sea View' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Océano Pacífico', en: 'Pacific Ocean' },
        desc: { es: 'Atardeceres sobre el Pacífico desde el sillón de lectura, tina y amenidades de autor.', en: 'Pacific sunsets from the reading chair, bathtub and signature amenities.' } },
      { id: 'familiar', precio: 129900, capacidad: 4, m2: 38, unidades: 4, fotos: ['familia', 'salz'],
        nombre: { es: 'Familiar', en: 'Family' },
        cama: { es: 'King + 2 twin', en: 'King + 2 twins' }, vista: { es: 'Ciudad', en: 'City' },
        desc: { es: 'Dos ambientes conectados, ideal para familias que vienen a la playa o a la Zofri.', en: 'Two connected spaces, ideal for families visiting the beach or the Zofri.' } },
      { id: 'suite', precio: 189900, capacidad: 2, m2: 52, unidades: 2, fotos: ['hab5', 'biblioteca'],
        nombre: { es: 'Suite Baquedano', en: 'Baquedano Suite' },
        cama: { es: 'King con dosel', en: 'Canopy king' }, vista: { es: 'Mar y Paseo Baquedano', en: 'Sea and Paseo Baquedano' },
        desc: { es: 'La antigua sala de recibo de la casona: living, cama con dosel, tina exenta y mayordomía.', en: 'The mansion’s former reception room: lounge, canopy bed, freestanding tub and butler service.' } }
    ],
    amenities: {
      es: ['Desayuno buffet incluido', 'Wifi de alta velocidad', 'Aire acondicionado', 'Smart TV', 'Caja fuerte', 'Secador de pelo'],
      en: ['Buffet breakfast included', 'High-speed wifi', 'Air conditioning', 'Smart TV', 'Safe', 'Hair dryer']
    },
    servicios: [
      { i: 'cafe', t: { es: 'Desayuno buffet', en: 'Buffet breakfast' }, d: { es: 'Frutas de Pica, panadería propia y café de grano.', en: 'Pica fruit, in-house bakery and fresh coffee.' } },
      { i: 'copa', t: { es: 'Restaurante y bar', en: 'Restaurant & bar' }, d: { es: 'Cocina del norte grande y coctelería en la terraza.', en: 'Northern Chilean cuisine and cocktails on the terrace.' } },
      { i: 'ola', t: { es: 'Piscina en la azotea', en: 'Rooftop pool' }, d: { es: 'Agua temperada con vista a la cordillera de la costa.', en: 'Heated water with views of the coastal range.' } },
      { i: 'auto', t: { es: 'Traslado al aeropuerto', en: 'Airport transfer' }, d: { es: 'Coordinado con su vuelo, de día o de noche.', en: 'Timed with your flight, day or night.' } },
      { i: 'maletin', t: { es: 'Salón ejecutivo', en: 'Executive lounge' }, d: { es: 'Reuniones de hasta 40 personas con proyector.', en: 'Meetings of up to 40 people with projector.' } },
      { i: 'wifi', t: { es: 'Wifi de fibra', en: 'Fibre wifi' }, d: { es: 'En todas las habitaciones y áreas comunes.', en: 'In every room and common area.' } },
      { i: 'llave', t: { es: 'Estacionamiento', en: 'Parking' }, d: { es: 'Privado y vigilado, con reserva previa.', en: 'Private and monitored, on request.' } },
      { i: 'maleta', t: { es: 'Guardado de equipaje', en: 'Luggage storage' }, d: { es: 'Antes del check-in y después del check-out.', en: 'Before check-in and after check-out.' } }
    ],
    experiencias: [
      { foto: 'humberstone', t: { es: 'Humberstone y Santa Laura', en: 'Humberstone & Santa Laura' }, km: '48 km',
        d: { es: 'Las oficinas salitreras Patrimonio de la Humanidad. Organizamos el tour de medio día.', en: 'The UNESCO World Heritage nitrate works. We arrange the half-day tour.' } },
      { foto: 'cavancha', t: { es: 'Playa Cavancha', en: 'Cavancha beach' }, km: '600 m',
        d: { es: 'Aguas calmas todo el año, a una caminata por la costanera.', en: 'Calm water all year, a short walk along the seafront.' } },
      { foto: 'teatro', t: { es: 'Teatro Municipal y Plaza Prat', en: 'Municipal Theatre & Plaza Prat' }, km: '300 m',
        d: { es: 'El corazón histórico del puerto, con la Torre Reloj de 1878.', en: 'The historic heart of the port, with its 1878 clock tower.' } },
      { foto: 'parapente', t: { es: 'Parapente en Alto Hospicio', en: 'Paragliding from Alto Hospicio' }, km: '12 km',
        d: { es: 'Uno de los mejores lugares del mundo para volar, con aterrizaje en la playa.', en: 'One of the world’s best flying spots, landing on the beach.' } },
      { foto: 'zofri', t: { es: 'Zona Franca Zofri', en: 'Zofri free zone' }, km: '3 km',
        d: { es: 'Compras libres de impuestos. Le guardamos las bolsas hasta su salida.', en: 'Tax-free shopping. We keep your bags until you leave.' } },
      { foto: 'pica', t: { es: 'Oasis de Pica', en: 'Pica oasis' }, km: '113 km',
        d: { es: 'Mangos, limones de Pica y la cocha Resbaladero en un día de excursión.', en: 'Mangoes, Pica limes and the Resbaladero pool on a day trip.' } }
    ],
    eventos: {
      foto: 'restaurante',
      titulo: { es: 'Eventos y empresas', en: 'Events & business' },
      texto: {
        es: 'Convenios para mineras y contratistas con tarifa corporativa, facturación mensual y check-in express. Salones para directorios, capacitaciones y celebraciones de hasta 120 personas.',
        en: 'Agreements for mining companies and contractors with corporate rates, monthly invoicing and express check-in. Rooms for board meetings, training and celebrations of up to 120 guests.'
      },
      salones: [
        { n: 'Salón Pampa', cap: 120, m2: 140 },
        { n: 'Salón Directorio', cap: 16, m2: 35 },
        { n: 'Terraza Cavancha', cap: 80, m2: 110 }
      ]
    }
  }
};

/* Estilos que se suman después (aparecen en la vitrina como "próximamente") */
const PROXIMOS = [
  { id: 'sostenible', nombre: 'Hotel Brisa Pampa', estilo: { es: 'Sostenible', en: 'Sustainable' }, foto: 'pica' },
  { id: 'vip', nombre: 'Cavancha Grand', estilo: { es: 'VIP', en: 'Luxury' }, foto: 'atardecer' },
  { id: 'andino', nombre: 'Tambo Tarapacá', estilo: { es: 'Andino', en: 'Andean' }, foto: 'santaLaura' }
];
