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
  atardecer:   { p: '8/85/Puesta_de_sol_Cavancha%2C_Iquique.jpg', a: 'Piolina123', l: 'CC BY-SA 3.0', m: 1280 },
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
  yuraHab:     { p: '3/3a/Kyoto_Yura_Hotel_MGallery_Deluxe_Room_Twin_20201102-001.jpg', a: 'J o', l: 'CC BY-SA 4.0' },
  yuraLobby:   { p: 'c/cc/Kyoto_Yura_Hotel_MGallery_1F_lobby_20201102-001.jpg', a: 'J o', l: 'CC BY-SA 4.0' },
  lodge:       { p: '1/16/Diana-Dea-Lodge-1.JPG', a: 'Thierry Caro', l: 'CC BY-SA 3.0' },
  lodgeIn:     { p: 'e/e2/Diana-Dea-Lodge-2.JPG', a: 'Thierry Caro', l: 'CC BY-SA 3.0' },
  ecoHab:      { p: 'f/f0/Alaya_Tulum_%2835557109415%29.jpg', a: 'Lou Stejskal', l: 'CC BY 2.0' },
  solar:       { p: '6/6f/Alan_Turing_Building_solar_panels_1.jpg', a: 'Mike Peel', l: 'CC BY-SA 4.0' },
  bici:        { p: '8/81/Hotel_Burbank_Rental_Bike.jpg', a: 'TaurusEmerald', l: 'CC BY-SA 4.0' },
  bravaAire:   { p: '0/0e/Desde_el_aire%2C_sector_de_Playa_Brava._Iquique._I_regi%C3%B3n..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  dragon2:     { p: 'd/da/Cerro_Drag%C3%B3n%2C_Iquique%2C_I_regi%C3%B3n..jpg', a: 'Paodurang', l: 'CC BY-SA 3.0' },
  infinita:    { p: '4/45/Endless_Water_%28Unsplash%29.jpg', a: 'Alex Bertha', l: 'CC0' },
  recepcion:   { p: 'b/be/Reception_lounge_at_Amantaka_luxury_Resort_%26_Hotel_at_blue_hour_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  entrada:     { p: 'f/f1/Entrance_lobby_of_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  khan:        { p: '9/9e/Canopy_bed_of_Khan_Pool_Suite_in_Amantaka_luxury_Resort_%26_Hotel_in_Luang_Prabang_Laos.jpg', a: 'Basile Morin', l: 'CC BY-SA 4.0' },
  acHab:       { p: '0/00/AC_Hotel_Santiago_Costanera_Center%2C_room.jpg', a: 'Basilicofresco', l: 'CC BY-SA 4.0' },
  lamparas:    { p: 'c/c9/Corinthia_Hotel_Budapest._Grand_Ballroom_foyer._Lights.JPG', a: 'Globetrotter19', l: 'CC BY-SA 3.0', m: 1280 },
  miradorBrava:{ p: 'a/ad/Mirador_Playa_Brava%2C_Iquique.jpg', a: 'Gato1401', l: 'CC BY-SA 4.0' },
  bravaNoche:  { p: '0/0a/Edificio_Mirador_Playa_Brava%2C_en_la_noche.jpg', a: 'Gato1401', l: 'CC BY-SA 4.0' },
  teatroNoche: { p: 'b/bb/Teatro_Municipal_de_noche_-_panoramio.jpg', a: 'Seba Flores', l: 'CC BY-SA 3.0' },
  isluga:      { p: '6/60/Iglesia-santuario_de_Isluga%2C_caser%C3%ADo_de_la_comuna_de_Colchane%2C_Regi%C3%B3n_de_Tarapac%C3%A1%2C_Chile.jpg', a: 'Carlos Teixidor Cadenas', l: 'CC BY-SA 4.0' },
  huasco:      { p: 'a/a4/Laguna_del_Huasco_Chile.jpg', a: 'Freddy Alexander Bugueño Tolmo', l: 'CC BY-SA 4.0' },
  picaVista:   { p: '5/52/Pica%2C_Chili.jpg', a: 'Bachelot Pierre J-P', l: 'CC BY-SA 3.0' },
  matilla:     { p: 'c/ce/Iglesia_de_Matilla_2.jpg', a: 'Pablo Trincado', l: 'CC BY 2.0' },
  mamina:      { p: 'e/e1/Iglesia_de_mami%C3%B1a_1632_%284485642510%29.jpg', a: 'Pablo Trincado', l: 'CC BY 2.0' },
  pintados:    { p: '0/0f/Cerros_Pintados%2C_Pampa_del_Tamarugal%2C_Chile%2C_2016-02-11%2C_DD_101.jpg', a: 'Diego Delso', l: 'CC BY-SA 4.0' },
  adobe:       { p: '1/1d/San_Pedro_de_Atacama-CTJ-IMG_5489.jpg', a: 'Christer T Johansson', l: 'CC BY 3.0' },
  portal:      { p: '8/81/Atacama_%284717919854%29.jpg', a: 'Ana Raquel S. Hernandes', l: 'CC BY-SA 2.0' },
  hacienda:    { p: '6/6b/Hotel_Hacienda_Los_Laureles_%2844951596531%29.jpg', a: 'Carl Mueller', l: 'CC BY 2.0' },
  dosel:       { p: '9/95/LaChonita03.JPG', a: 'AlejandroLinaresGarcia', l: 'CC BY-SA 3.0' }
};

/* Wikimedia solo entrega miniaturas en tamaños estándar */
const IMG = (key, w = 1280) => {
  const f = FOTOS[key]; if (!f) return '';
  w = Math.min([500, 960, 1280, 1920].find(s => s >= w) || 1920, f.m || 1920);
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
    textos: {
      es: { casa: 'La casona', servLead: 'Lo que hace distinta una estadía en la Casona.' },
      en: { casa: 'The mansion', servLead: 'What makes a stay at the Casona different.' }
    },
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
  },

  /* ---------- Estilo sostenible ---------- */
  sostenible: {
    id: 'sostenible',
    estilo: { es: 'Sostenible', en: 'Sustainable' },
    nombre: 'Brisa Pampa',
    tipo: 'Hotel',
    monograma: 'BP',
    desde: 'Playa Brava',
    ciudad: 'Iquique',
    colores: {
      bg: '#f6f3ec', surface: '#fffdf8', ink: '#1f2a1d', muted: '#5f6b58', line: '#dfe3d4',
      primary: '#4f6b3a', primaryInk: '#ffffff', accent: '#c2693e', dark: '#24321f', darkInk: '#eef1e6'
    },
    fuentes: {
      url: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=Manrope:wght@400;600;700&display=swap',
      titulo: "'Fraunces', Georgia, serif",
      texto: "'Manrope', system-ui, sans-serif"
    },
    hero: 'vista',
    textos: {
      es: { casa: 'Nuestro compromiso', servLead: 'Comodidad completa, huella pequeña.' },
      en: { casa: 'Our commitment', servLead: 'Full comfort, small footprint.' }
    },
    lema: {
      es: 'Un hotel de 24 habitaciones donde la duna se encuentra con el mar, pensado para gastar menos agua y energía sin renunciar a nada.',
      en: 'A 24-room hotel where the dunes meet the sea, designed to use less water and energy without giving anything up.'
    },
    titularHero: { es: 'Descansa liviano entre la duna y el mar', en: 'Rest lightly between the dunes and the sea' },
    intro: {
      foto: 'lodgeIn', foto2: 'solar',
      titulo: { es: 'Un hotel que cuida el desierto que lo rodea', en: 'A hotel that looks after the desert around it' },
      texto: {
        es: 'Calentamos el agua con el sol del norte, reutilizamos las aguas grises para regar los tamarugos del patio y compramos frutas y verduras a productores de Pica y Matilla. En las habitaciones no hay plásticos de un solo uso: hay agua filtrada, amenidades a granel y bicicletas para recorrer la costanera.',
        en: 'We heat water with the northern sun, reuse greywater to irrigate the tamarugo trees in the patio and buy fruit and vegetables from growers in Pica and Matilla. Rooms have no single-use plastics: filtered water, bulk amenities and bicycles to ride the seafront.'
      },
      datos: [
        { n: '24', t: { es: 'habitaciones', en: 'rooms' } },
        { n: '100%', t: { es: 'agua caliente solar', en: 'solar hot water' } },
        { n: '0', t: { es: 'plásticos de un solo uso', en: 'single-use plastics' } }
      ]
    },
    contacto: {
      direccion: 'Sector Playa Brava, Iquique, Chile',
      telefono: '+56 57 241 5500',
      email: 'hola@brisapampa.cl',
      mapa: 'Playa Brava, Iquique, Chile',
      checkin: '15:00', checkout: '11:00'
    },
    habitaciones: [
      { id: 'brisa', precio: 59900, capacidad: 2, m2: 20, unidades: 8, fotos: ['ecoHab', 'yuraHab'],
        nombre: { es: 'Brisa', en: 'Breeze' },
        cama: { es: 'Queen', en: 'Queen' }, vista: { es: 'Patio de tamarugos', en: 'Tamarugo courtyard' },
        desc: { es: 'Ventilación cruzada, cortinas de lino y ropa de cama de algodón orgánico.', en: 'Cross ventilation, linen curtains and organic cotton bedding.' } },
      { id: 'duna', precio: 74900, capacidad: 2, m2: 24, unidades: 6, fotos: ['yuraHab', 'ecoHab'],
        nombre: { es: 'Duna', en: 'Dune' },
        cama: { es: 'King o 2 twin', en: 'King or 2 twins' }, vista: { es: 'Cerro Dragón', en: 'Cerro Dragón' },
        desc: { es: 'Gran ventanal hacia el Cerro Dragón y escritorio de madera recuperada.', en: 'Large window onto Cerro Dragón and a reclaimed-wood desk.' } },
      { id: 'marea', precio: 94900, capacidad: 2, m2: 28, unidades: 5, fotos: ['lodge', 'yuraHab'],
        nombre: { es: 'Marea', en: 'Tide' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Playa Brava', en: 'Playa Brava' },
        desc: { es: 'Terraza propia mirando al mar, ducha exterior y hamaca.', en: 'Private sea-facing terrace, outdoor shower and hammock.' } },
      { id: 'huerto', precio: 114900, capacidad: 4, m2: 36, unidades: 3, fotos: ['lodgeIn', 'ecoHab'],
        nombre: { es: 'Familiar Huerto', en: 'Garden Family' },
        cama: { es: 'King + 2 twin', en: 'King + 2 twins' }, vista: { es: 'Huerto', en: 'Vegetable garden' },
        desc: { es: 'Dos ambientes junto al huerto, con bicicletas infantiles y juegos de mesa.', en: 'Two spaces next to the garden, with kids’ bikes and board games.' } },
      { id: 'loft', precio: 149900, capacidad: 2, m2: 44, unidades: 2, fotos: ['yuraLobby', 'lodge'],
        nombre: { es: 'Loft Solar', en: 'Solar Loft' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Mar y duna', en: 'Sea and dunes' },
        desc: { es: 'Último piso con techo de doble altura, living y tina con vista al atardecer.', en: 'Top floor with double-height ceiling, lounge and a bathtub facing the sunset.' } }
    ],
    amenities: {
      es: ['Desayuno de productores locales', 'Agua filtrada en botellas de vidrio', 'Amenidades a granel', 'Ventilador de techo', 'Wifi', 'Bicicletas incluidas'],
      en: ['Breakfast from local growers', 'Filtered water in glass bottles', 'Bulk amenities', 'Ceiling fan', 'Wifi', 'Bicycles included']
    },
    servicios: [
      { i: 'cafe', t: { es: 'Desayuno de la región', en: 'Regional breakfast' }, d: { es: 'Mangos y guayabas de Pica, pan de masa madre y café de grano.', en: 'Pica mangoes and guavas, sourdough bread and fresh coffee.' } },
      { i: 'ola', t: { es: 'Agua caliente solar', en: 'Solar hot water' }, d: { es: 'Colectores en la azotea que aprovechan el sol de todo el año.', en: 'Rooftop collectors that use year-round sunshine.' } },
      { i: 'auto', t: { es: 'Bicicletas gratis', en: 'Free bicycles' }, d: { es: 'Para recorrer la ciclovía de la costanera hasta Cavancha.', en: 'To ride the seafront bike lane to Cavancha.' } },
      { i: 'llave', t: { es: 'Carga para autos eléctricos', en: 'EV charging' }, d: { es: 'Dos cargadores en el estacionamiento, sin costo para huéspedes.', en: 'Two chargers in the car park, free for guests.' } },
      { i: 'copa', t: { es: 'Cocina de temporada', en: 'Seasonal kitchen' }, d: { es: 'Pesca del día de la caleta y verduras de nuestro huerto.', en: 'Catch of the day from the cove and vegetables from our garden.' } },
      { i: 'maletin', t: { es: 'Cowork con vista al mar', en: 'Sea-view cowork' }, d: { es: 'Mesas compartidas y fibra óptica para trabajar en remoto.', en: 'Shared tables and fibre internet for remote work.' } },
      { i: 'wifi', t: { es: 'Wifi de fibra', en: 'Fibre wifi' }, d: { es: 'En todo el hotel, también en la terraza.', en: 'Throughout the hotel, terrace included.' } },
      { i: 'maleta', t: { es: 'Guardado de equipaje', en: 'Luggage storage' }, d: { es: 'Antes del check-in y después del check-out.', en: 'Before check-in and after check-out.' } }
    ],
    experiencias: [
      { foto: 'bravaAire', t: { es: 'Playa Brava', en: 'Playa Brava' }, km: { es: 'Frente al hotel', en: 'Across the street' },
        d: { es: 'Atardeceres largos y caminatas por la orilla. Préstamo de toallas y quitasol.', en: 'Long sunsets and walks along the shore. Towels and umbrellas on loan.' } },
      { foto: 'dragon2', t: { es: 'Cerro Dragón', en: 'Cerro Dragón' }, km: { es: '10 minutos', en: '10 minutes' },
        d: { es: 'Una de las dunas urbanas más grandes del mundo, ideal para sandboard al atardecer.', en: 'One of the largest urban dunes in the world, perfect for sunset sandboarding.' } },
      { foto: 'huasco', t: { es: 'Salar del Huasco', en: 'Salar del Huasco' }, km: { es: 'Día completo', en: 'Full day' },
        d: { es: 'Flamencos y bofedales en el altiplano. Tour con guía local y transporte compartido.', en: 'Flamingos and wetlands in the highlands. Local guide and shared transport.' } },
      { foto: 'picaVista', t: { es: 'Oasis de Pica', en: 'Pica oasis' }, km: { es: 'Día completo', en: 'Full day' },
        d: { es: 'Visita a los huertos que abastecen nuestro desayuno.', en: 'Visit the orchards that supply our breakfast.' } },
      { foto: 'parapente', t: { es: 'Parapente', en: 'Paragliding' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Vuelo en tándem desde Alto Hospicio con aterrizaje en la playa.', en: 'Tandem flight from Alto Hospicio landing on the beach.' } },
      { foto: 'humberstone', t: { es: 'Humberstone', en: 'Humberstone' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Las oficinas salitreras Patrimonio de la Humanidad.', en: 'The UNESCO World Heritage nitrate works.' } }
    ],
    eventos: {
      foto: 'lodge',
      titulo: { es: 'Retiros y equipos', en: 'Retreats & teams' },
      texto: {
        es: 'Organizamos retiros de trabajo, talleres de yoga y encuentros de empresas con menú de temporada y compensación de huella de carbono incluida.',
        en: 'We host work retreats, yoga workshops and company gatherings with a seasonal menu and carbon offsetting included.'
      },
      salones: [
        { n: 'Terraza Brava', cap: 60, m2: 90 },
        { n: 'Sala Tamarugo', cap: 24, m2: 40 },
        { n: 'Huerto', cap: 30, m2: 120 }
      ]
    }
  },

  /* ---------- Estilo VIP ---------- */
  vip: {
    id: 'vip',
    estilo: { es: 'VIP', en: 'Luxury' },
    nombre: 'Cavancha Grand',
    tipo: 'Hotel & Spa',
    titulo: 'Cavancha Grand Hotel & Spa',
    monograma: 'CG',
    desde: 'Península de Cavancha',
    ciudad: 'Iquique',
    colores: {
      bg: '#121110', surface: '#1b1917', ink: '#f2ece1', muted: '#b4aa98', line: '#37322b',
      primary: '#cbac70', primaryInk: '#141210', accent: '#cbac70', dark: '#0b0a09', darkInk: '#f2ece1'
    },
    fuentes: {
      url: 'https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;1,6..96,500&family=Jost:wght@400;500;600&display=swap',
      titulo: "'Bodoni Moda', Didot, Georgia, serif",
      texto: "'Jost', system-ui, sans-serif"
    },
    hero: 'infinita',
    textos: {
      es: { casa: 'El hotel', servLead: 'Todo resuelto antes de que lo pida.' },
      en: { casa: 'The hotel', servLead: 'Everything taken care of before you ask.' }
    },
    lema: {
      es: 'Suites frente al Pacífico, piscina infinita y un equipo de concierge dedicado a cada huésped.',
      en: 'Suites facing the Pacific, an infinity pool and a concierge team dedicated to every guest.'
    },
    titularHero: { es: 'El Pacífico, solo para usted', en: 'The Pacific, just for you' },
    intro: {
      foto: 'recepcion', foto2: 'entrada',
      titulo: { es: 'Hospitalidad de cinco sentidos en la península de Cavancha', en: 'Five-sense hospitality on the Cavancha peninsula' },
      texto: {
        es: 'Cada estadía comienza con un traslado privado desde el aeropuerto y un check-in en la suite. Nuestro concierge organiza vuelos en parapente, cenas privadas en la playa y visitas exclusivas a Humberstone fuera del horario de público.',
        en: 'Every stay begins with a private airport transfer and in-suite check-in. Our concierge arranges paragliding flights, private beach dinners and exclusive after-hours visits to Humberstone.'
      },
      datos: [
        { n: '42', t: { es: 'suites y habitaciones', en: 'suites and rooms' } },
        { n: '24 h', t: { es: 'concierge y mayordomía', en: 'concierge and butler' } },
        { n: '1', t: { es: 'piscina infinita', en: 'infinity pool' } }
      ]
    },
    contacto: {
      direccion: 'Península de Cavancha, Iquique, Chile',
      telefono: '+56 57 250 9000',
      email: 'concierge@cavanchagrand.cl',
      mapa: 'Península de Cavancha, Iquique, Chile',
      checkin: '15:00', checkout: '13:00'
    },
    habitaciones: [
      { id: 'deluxe', precio: 149900, capacidad: 2, m2: 34, unidades: 16, fotos: ['acHab', 'hab3'],
        nombre: { es: 'Deluxe Océano', en: 'Deluxe Ocean' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Océano Pacífico', en: 'Pacific Ocean' },
        desc: { es: 'Ventanal de piso a cielo, baño de mármol y máquina de espresso.', en: 'Floor-to-ceiling windows, marble bathroom and espresso machine.' } },
      { id: 'premier', precio: 189900, capacidad: 2, m2: 40, unidades: 12, fotos: ['hab3', 'acHab'],
        nombre: { es: 'Premier Cavancha', en: 'Premier Cavancha' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Playa Cavancha', en: 'Cavancha beach' },
        desc: { es: 'Balcón sobre la playa, acceso al Club Lounge y servicio de turndown.', en: 'Balcony over the beach, Club Lounge access and turndown service.' } },
      { id: 'junior', precio: 249900, capacidad: 3, m2: 55, unidades: 8, fotos: ['hab5', 'recepcion'],
        nombre: { es: 'Junior Suite', en: 'Junior Suite' },
        cama: { es: 'King con dosel', en: 'Canopy king' }, vista: { es: 'Mar y península', en: 'Sea and peninsula' },
        desc: { es: 'Living separado, tina frente al ventanal y bar privado.', en: 'Separate lounge, bathtub by the window and private bar.' } },
      { id: 'familiar', precio: 279900, capacidad: 4, m2: 68, unidades: 4, fotos: ['yuraHab', 'acHab'],
        nombre: { es: 'Suite Familiar', en: 'Family Suite' },
        cama: { es: 'King + 2 twin', en: 'King + 2 twins' }, vista: { es: 'Océano', en: 'Ocean' },
        desc: { es: 'Dos dormitorios conectados, consola de juegos y niñera a pedido.', en: 'Two connected bedrooms, game console and babysitting on request.' } },
      { id: 'penthouse', precio: 489900, capacidad: 2, m2: 120, unidades: 2, fotos: ['khan', 'infinita'],
        nombre: { es: 'Penthouse Pacífico', en: 'Pacific Penthouse' },
        cama: { es: 'King con dosel', en: 'Canopy king' }, vista: { es: '270° al océano', en: '270° ocean view' },
        desc: { es: 'Último piso con terraza y piscina privada, mayordomo y traslado en sedán.', en: 'Top floor with terrace and private pool, butler and sedan transfers.' } }
    ],
    amenities: {
      es: ['Desayuno a la carta', 'Acceso al spa', 'Minibar de cortesía', 'Ropa de cama de 400 hilos', 'Smart TV 65"', 'Servicio a la habitación 24 h'],
      en: ['À la carte breakfast', 'Spa access', 'Complimentary minibar', '400-thread-count linen', '65" smart TV', '24 h room service']
    },
    servicios: [
      { i: 'ola', t: { es: 'Piscina infinita', en: 'Infinity pool' }, d: { es: 'Temperada todo el año y con servicio de cabañas.', en: 'Heated all year with cabana service.' } },
      { i: 'copa', t: { es: 'Restaurante de autor', en: 'Signature restaurant' }, d: { es: 'Menú degustación de mariscos del norte y sommelier.', en: 'Northern seafood tasting menu with sommelier.' } },
      { i: 'auto', t: { es: 'Traslado privado', en: 'Private transfer' }, d: { es: 'Sedán con chofer desde y hacia el aeropuerto.', en: 'Chauffeured sedan to and from the airport.' } },
      { i: 'llave', t: { es: 'Mayordomía', en: 'Butler service' }, d: { es: 'Mayordomo asignado en suites y penthouse.', en: 'Dedicated butler for suites and penthouse.' } },
      { i: 'cafe', t: { es: 'Spa', en: 'Spa' }, d: { es: 'Masajes, sauna y circuito de aguas con vista al mar.', en: 'Massages, sauna and water circuit with sea views.' } },
      { i: 'maletin', t: { es: 'Club Lounge', en: 'Club Lounge' }, d: { es: 'Desayuno privado, café de la tarde y cócteles al atardecer.', en: 'Private breakfast, afternoon coffee and sunset cocktails.' } },
      { i: 'wifi', t: { es: 'Concierge 24 h', en: '24 h concierge' }, d: { es: 'Reservas, tours privados y cualquier pedido especial.', en: 'Bookings, private tours and any special request.' } },
      { i: 'maleta', t: { es: 'Compras en Zofri', en: 'Zofri shopping' }, d: { es: 'Personal shopper y envío de compras a la suite.', en: 'Personal shopper and delivery to your suite.' } }
    ],
    experiencias: [
      { foto: 'cavancha', t: { es: 'Cabaña privada en Cavancha', en: 'Private cabana at Cavancha' }, km: { es: 'A pasos', en: 'Steps away' },
        d: { es: 'Reposeras, sombra y servicio de bar en la playa.', en: 'Loungers, shade and beach bar service.' } },
      { foto: 'parapente', t: { es: 'Vuelo privado en parapente', en: 'Private paragliding flight' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Con piloto certificado, video y traslado incluido.', en: 'Certified pilot, video and transfer included.' } },
      { foto: 'teatroNoche', t: { es: 'Noche en el Teatro Municipal', en: 'Evening at the Municipal Theatre' }, km: { es: '10 minutos', en: '10 minutes' },
        d: { es: 'Entradas preferentes y cena en el centro histórico.', en: 'Premium seats and dinner in the historic centre.' } },
      { foto: 'humberstone', t: { es: 'Humberstone privado', en: 'Private Humberstone' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Recorrido guiado al atardecer, fuera del horario de público.', en: 'Guided sunset tour outside public hours.' } },
      { foto: 'miradorBrava', t: { es: 'Atardecer en Playa Brava', en: 'Sunset at Playa Brava' }, km: { es: '15 minutos', en: '15 minutes' },
        d: { es: 'Picnic gourmet con espumante preparado por el chef.', en: 'Gourmet picnic with sparkling wine by our chef.' } },
      { foto: 'bravaNoche', t: { es: 'Iquique de noche', en: 'Iquique by night' }, km: { es: 'Noche', en: 'Evening' },
        d: { es: 'Ruta de bares y restaurantes con chofer.', en: 'Chauffeured bar and restaurant route.' } }
    ],
    eventos: {
      foto: 'lamparas',
      titulo: { es: 'Matrimonios y eventos de gala', en: 'Weddings & gala events' },
      texto: {
        es: 'Salón de gala para 250 invitados, terraza frente al mar para ceremonias y un equipo de wedding planners. También directorios y lanzamientos para empresas mineras.',
        en: 'A ballroom for 250 guests, a sea-view terrace for ceremonies and a team of wedding planners. Also board meetings and launches for mining companies.'
      },
      salones: [
        { n: 'Gran Salón Pacífico', cap: 250, m2: 320 },
        { n: 'Terraza Península', cap: 150, m2: 200 },
        { n: 'Sala Directorio', cap: 20, m2: 45 }
      ]
    }
  },

  /* ---------- Estilo andino ---------- */
  andino: {
    id: 'andino',
    estilo: { es: 'Andino', en: 'Andean' },
    nombre: 'Tambo Tarapacá',
    tipo: 'Hotel boutique',
    monograma: 'TT',
    desde: 'Oasis de Pica',
    ciudad: 'Pica',
    colores: {
      bg: '#f3eadc', surface: '#fbf6ee', ink: '#2c1d14', muted: '#6e5646', line: '#e1d2bd',
      primary: '#9a4529', primaryInk: '#fff8ef', accent: '#c4892b', dark: '#3a2418', darkInk: '#f6ecdf'
    },
    fuentes: {
      url: 'https://fonts.googleapis.com/css2?family=Alegreya:wght@500;700&family=Alegreya+Sans:wght@400;500;700&display=swap',
      titulo: "'Alegreya', Georgia, serif",
      texto: "'Alegreya Sans', system-ui, sans-serif"
    },
    hero: 'isluga',
    textos: {
      es: { casa: 'El tambo', servLead: 'La hospitalidad del interior de Tarapacá.', descubre: 'Descubre Tarapacá' },
      en: { casa: 'The tambo', servLead: 'Hospitality from inland Tarapacá.', descubre: 'Discover Tarapacá' }
    },
    lema: {
      es: 'Casa de adobe y algarrobo en el oasis de Pica, punto de partida hacia el altiplano, los salares y los pueblos andinos.',
      en: 'An adobe and carob-wood house in the Pica oasis, the starting point for the highlands, salt flats and Andean villages.'
    },
    titularHero: { es: 'Del oasis al altiplano', en: 'From the oasis to the highlands' },
    intro: {
      foto: 'adobe', foto2: 'portal',
      titulo: { es: 'Un tambo para descansar en el camino', en: 'A tambo to rest along the way' },
      texto: {
        es: 'Los tambos eran las casas de descanso de los caminos andinos. El nuestro tiene muros de adobe que mantienen el fresco de día y el calor de noche, patios con sombra de algarrobo y una cocina que trabaja con quinoa, limón de Pica y hierbas del altiplano.',
        en: 'Tambos were the resting houses of Andean roads. Ours has adobe walls that stay cool by day and warm by night, courtyards shaded by carob trees and a kitchen working with quinoa, Pica limes and highland herbs.'
      },
      datos: [
        { n: '14', t: { es: 'habitaciones', en: 'rooms' } },
        { n: '1.300 m', t: { es: 'de altura', en: 'above sea level' } },
        { n: '2 patios', t: { es: 'con algarrobos', en: 'with carob trees' } }
      ]
    },
    contacto: {
      direccion: 'Pica, Región de Tarapacá, Chile',
      telefono: '+56 57 274 1200',
      email: 'reservas@tambotarapaca.cl',
      mapa: 'Pica, Tarapacá, Chile',
      checkin: '14:00', checkout: '11:00'
    },
    habitaciones: [
      { id: 'adobe', precio: 49900, capacidad: 2, m2: 18, unidades: 5, fotos: ['hacienda', 'salz'],
        nombre: { es: 'Adobe', en: 'Adobe' },
        cama: { es: 'Queen o 2 twin', en: 'Queen or 2 twins' }, vista: { es: 'Patio interior', en: 'Inner courtyard' },
        desc: { es: 'Muros de adobe, vigas de algarrobo y frazadas tejidas en telar.', en: 'Adobe walls, carob beams and loom-woven blankets.' } },
      { id: 'patio', precio: 59900, capacidad: 2, m2: 22, unidades: 4, fotos: ['dosel', 'hacienda'],
        nombre: { es: 'Patio de los Algarrobos', en: 'Carob Courtyard' },
        cama: { es: 'Queen con dosel', en: 'Canopy queen' }, vista: { es: 'Patio con hamacas', en: 'Courtyard with hammocks' },
        desc: { es: 'Puerta directa al patio, hamaca propia y cama con dosel de madera.', en: 'Door straight onto the courtyard, private hammock and wooden canopy bed.' } },
      { id: 'mirador', precio: 74900, capacidad: 2, m2: 26, unidades: 2, fotos: ['salz', 'dosel'],
        nombre: { es: 'Mirador del Oasis', en: 'Oasis Lookout' },
        cama: { es: 'King', en: 'King' }, vista: { es: 'Huertos de Pica', en: 'Pica orchards' },
        desc: { es: 'Segundo piso con terraza sobre los huertos de mango y guayaba.', en: 'Upper floor with a terrace over the mango and guava orchards.' } },
      { id: 'familiar', precio: 89900, capacidad: 4, m2: 34, unidades: 2, fotos: ['familia', 'hacienda'],
        nombre: { es: 'Familiar Tambo', en: 'Tambo Family' },
        cama: { es: 'King + 2 twin', en: 'King + 2 twins' }, vista: { es: 'Patio', en: 'Courtyard' },
        desc: { es: 'Dos ambientes y patio privado, ideal para familias que suben al altiplano.', en: 'Two spaces and a private patio, ideal for families heading to the highlands.' } },
      { id: 'suite', precio: 119900, capacidad: 2, m2: 40, unidades: 1, fotos: ['dosel', 'portal'],
        nombre: { es: 'Suite Cocha', en: 'Cocha Suite' },
        cama: { es: 'King con dosel', en: 'Canopy king' }, vista: { es: 'Oasis y cerros', en: 'Oasis and hills' },
        desc: { es: 'Nuestra habitación más amplia, con tina de piedra y terraza al atardecer.', en: 'Our largest room, with a stone bathtub and sunset terrace.' } }
    ],
    amenities: {
      es: ['Desayuno andino incluido', 'Té de hierbas del altiplano', 'Frazadas de lana', 'Wifi', 'Ventilador de techo', 'Toallas para la cocha'],
      en: ['Andean breakfast included', 'Highland herbal tea', 'Wool blankets', 'Wifi', 'Ceiling fan', 'Towels for the cocha']
    },
    servicios: [
      { i: 'cafe', t: { es: 'Desayuno andino', en: 'Andean breakfast' }, d: { es: 'Quinoa, queso de cabra, mermeladas de Pica y pan amasado.', en: 'Quinoa, goat cheese, Pica jams and homemade bread.' } },
      { i: 'auto', t: { es: 'Excursiones al altiplano', en: 'Highland excursions' }, d: { es: 'Salidas en 4x4 con guías de la zona.', en: '4x4 trips with local guides.' } },
      { i: 'ola', t: { es: 'Cocha Resbaladero', en: 'Resbaladero pool' }, d: { es: 'Las termas naturales del oasis, a pocas cuadras.', en: 'The oasis natural hot pool, a few blocks away.' } },
      { i: 'copa', t: { es: 'Cocina de la quebrada', en: 'Valley kitchen' }, d: { es: 'Cazuela de cordero, picante y jugos de mango y guayaba.', en: 'Lamb stew, picante and mango and guava juices.' } },
      { i: 'llave', t: { es: 'Estacionamiento', en: 'Parking' }, d: { es: 'Dentro de la propiedad, para autos y camionetas 4x4.', en: 'On site, for cars and 4x4s.' } },
      { i: 'maletin', t: { es: 'Taller de telar', en: 'Loom workshop' }, d: { es: 'Encuentros con tejedoras de la región, a pedido.', en: 'Meet regional weavers, on request.' } },
      { i: 'wifi', t: { es: 'Wifi', en: 'Wifi' }, d: { es: 'En patios y habitaciones.', en: 'In courtyards and rooms.' } },
      { i: 'maleta', t: { es: 'Guardado de equipaje', en: 'Luggage storage' }, d: { es: 'Deje su maleta mientras sube al altiplano.', en: 'Leave your bags while you head to the highlands.' } }
    ],
    experiencias: [
      { foto: 'huasco', t: { es: 'Salar del Huasco', en: 'Salar del Huasco' }, km: { es: 'Día completo', en: 'Full day' },
        d: { es: 'Laguna altiplánica con flamencos, vicuñas y bofedales.', en: 'Highland lagoon with flamingos, vicuñas and wetlands.' } },
      { foto: 'matilla', t: { es: 'Matilla', en: 'Matilla' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Pueblo vecino con su iglesia blanca y el antiguo lagar de vino.', en: 'Neighbouring village with its white church and old wine press.' } },
      { foto: 'pintados', t: { es: 'Geoglifos de Pintados', en: 'Pintados geoglyphs' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'Cientos de figuras prehispánicas en los cerros de la pampa.', en: 'Hundreds of pre-Hispanic figures on the pampa hills.' } },
      { foto: 'isluga', t: { es: 'Isluga', en: 'Isluga' }, km: { es: 'Dos días', en: 'Two days' },
        d: { es: 'Pueblo ceremonial aymara y su iglesia en pleno altiplano.', en: 'Aymara ceremonial village and its church in the highlands.' } },
      { foto: 'mamina', t: { es: 'Termas de Mamiña', en: 'Mamiña hot springs' }, km: { es: 'Día completo', en: 'Full day' },
        d: { es: 'Baños de barro y aguas termales en un pueblo de quebrada.', en: 'Mud baths and hot springs in a valley village.' } },
      { foto: 'humberstone', t: { es: 'Humberstone', en: 'Humberstone' }, km: { es: 'Medio día', en: 'Half day' },
        d: { es: 'De camino a Iquique, las oficinas salitreras Patrimonio de la Humanidad.', en: 'On the way to Iquique, the UNESCO World Heritage nitrate works.' } }
    ],
    eventos: {
      foto: 'portal',
      titulo: { es: 'Grupos y celebraciones', en: 'Groups & celebrations' },
      texto: {
        es: 'Arriendo del tambo completo para matrimonios íntimos, grupos de turismo y equipos de trabajo en terreno, con cocina regional y fogata en el patio.',
        en: 'Whole-house rental for intimate weddings, tour groups and field teams, with regional cooking and a courtyard bonfire.'
      },
      salones: [
        { n: 'Patio Mayor', cap: 70, m2: 160 },
        { n: 'Comedor de Adobe', cap: 30, m2: 50 },
        { n: 'Tambo completo', cap: 28, m2: 600 }
      ]
    }
  }
};

/* Estilos que se suman después (aparecen en la vitrina como "próximamente") */
const PROXIMOS = [];
