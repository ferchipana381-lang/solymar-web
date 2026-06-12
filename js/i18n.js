/* ================================================================
   SOLYMAR · i18n v2.0 — Sistema Bilingüe COMPLETO ES / EN
   Archivo: js/i18n.js
   Cubre: index, hoteles, nosotros, contacto, establecimiento
          pages, modal reserva, footer, login, admin, JS dinámico
   ================================================================ */

const T = {
  es: {
    /* ─── NAVBAR ─── */
    nav_inicio:           'Inicio',
    nav_establecimientos: 'Establecimientos',
    nav_nosotros:         'Nosotros',
    nav_contacto:         'Contacto',
    nav_admin:            'Panel Admin',

    /* ─── HERO INDEX ─── */
    hero_badge:    'Lago Titicaca · 3,812 m.s.n.m.',
    hero_title:    'Descubre la magia de',
    hero_title_em: 'Copacabana',
    hero_subtitle: 'Reserva los mejores hostales y hoteles a orillas del Lago Titicaca. Tu aventura comienza aquí.',
    hero_scroll:   'Ver establecimientos',
    /* stats */
    stat_1_label:  'Establecimientos',
    stat_2_label:  'Habitaciones',
    stat_3_label:  'Confirmación inmediata',
    /* search */
    search_destino:   'Destino',
    search_checkin:   'Check-in',
    search_checkout:  'Check-out',
    search_huespedes: 'Huéspedes',
    search_btn:       'Buscar',
    search_1p: '1 persona', search_2p: '2 personas', search_3p: '3 personas',
    search_4p: '4 personas', search_5p: '5+ personas',

    /* ─── SECCIÓN VALOR ─── */
    val_1_title: 'Reserva segura',
    val_1_text:  'Confirmación inmediata y datos protegidos en cada transacción',
    val_2_title: 'Establecimientos verificados',
    val_2_text:  'Todos nuestros socios son verificados y cumplen estándares de calidad',
    val_3_title: 'Mejor precio garantizado',
    val_3_text:  'Precios directos con los establecimientos, sin intermediarios ocultos',
    val_4_title: 'Soporte 24/7',
    val_4_text:  'Atención por WhatsApp antes, durante y después de tu estadía',

    /* ─── ESTABLECIMIENTOS (INDEX) ─── */
    estab_tag:       'Donde hospedarse',
    estab_title:     'Nuestros Establecimientos',
    estab_subtitle:  'Seleccionados por calidad, ubicación y experiencia en Copacabana',
    estab_ver_todos: 'Ver todos los establecimientos →',
    /* cards */
    card_desde:      'desde',
    card_noche:      '/noche',
    card_ver_hab:    'Ver habitaciones',
    card_resenas:    'reseñas',
    /* amenidades */
    wifi:            'WiFi',
    tv_cable:        'TV Cable',
    bano_privado:    'Baño privado',
    garaje:          'Garaje',
    parking:         'Parking',
    cocina:          'Cocina compartida',
    vista_lago:      'Vista al lago',
    restaurante:     'Restaurante',
    calefaccion:     'Calefacción',
    terraza:         'Terraza',
    bar:             'Bar',
    desayuno:        'Desayuno',
    /* card descriptions */
    kantuta_desc: 'Ubicado en el corazón de Copacabana, ofrece habitaciones confortables con vistas a la plaza principal. Ambiente familiar y atención personalizada.',
    venegas_desc: 'Habitaciones amplias y soleadas con camas confortables. Cocina compartida, sala de reuniones y estacionamiento seguro para sus vehículos.',
    sonia_desc:   'Uno de los hostales más queridos de Copacabana. Ambiente cálido, vistas al lago y una ubicación privilegiada cerca del centro.',
    lagoazul_desc:'Hotel boutique frente al Lago Titicaca. Habitaciones con vista panorámica al lago más alto del mundo, restaurante y servicios completos.',
    sollago_desc: 'Acogedor hostal con terrazas privadas y vistas espectaculares al Lago Titicaca. Ideal para viajeros que buscan tranquilidad y naturaleza.',
    kantuta_loc:  'Plaza Sucre, frente al Banco Unión',
    venegas_loc:  'Copacabana, La Paz',
    sonia_loc:    'Calle 6 de Agosto, Copacabana',
    lagoazul_loc: 'Av. Costanera, Copacabana',
    sollago_loc:  'Orillas del Lago, Copacabana',

    /* ─── DESTINO ─── */
    destino_tag:   'El destino',
    destino_title: 'Copacabana,\nBolivia',
    destino_p1:    'A orillas del mítico Lago Titicaca, a 3,812 metros sobre el nivel del mar, Copacabana es uno de los destinos más espirituales y hermosos de Sudamérica.',
    destino_p2:    'Ciudad sagrada para los pueblos andinos, puerta de entrada a la Isla del Sol y la Isla de la Luna. Un destino que combina historia, cultura y naturaleza incomparables.',
    destino_feat1: 'Isla del Sol e Isla de la Luna',
    destino_feat2: 'Basílica de la Virgen de Copacabana',
    destino_feat3: 'Lago Titicaca · 8,300 km²',

    /* ─── CÓMO FUNCIONA ─── */
    pasos_tag:    'Simple y rápido',
    pasos_title:  '¿Cómo reservar?',
    paso_1_num:   '01', paso_1_title: 'Explora',  paso_1_text: 'Navega entre nuestros establecimientos verificados, filtra por precio y servicios',
    paso_2_num:   '02', paso_2_title: 'Elige',    paso_2_text: 'Selecciona la habitación ideal, revisa fotos, servicios y disponibilidad real',
    paso_3_num:   '03', paso_3_title: 'Reserva',  paso_3_text: 'Completa el formulario de reserva con tus datos y recibes confirmación inmediata',
    paso_4_num:   '04', paso_4_title: 'Disfruta', paso_4_text: 'Llega a Copacabana y vive una experiencia inolvidable en el Lago Titicaca',

    /* ─── TESTIMONIOS ─── */
    opiniones_tag:   'Opiniones',
    opiniones_title: 'Lo que dicen nuestros huéspedes',
    rev1_text: '"Copacabana superó todas mis expectativas. El hostal era perfecto, limpio y con una vista increíble al lago. Definitivamente volvería."',
    rev2_text: '"Solymar hizo todo tan fácil. La reserva fue rápida, el hostal exactamente como en las fotos y el atardecer en el Titicaca, simplemente mágico."',
    rev3_text: '"Excelente plataforma para encontrar alojamiento en Copacabana. Precios justos, personal amable y la experiencia cultural fue inigualable."',

    /* ─── CTA FINAL ─── */
    cta_title:   '¿Listo para vivir Copacabana?',
    cta_sub:     'Encuentra tu hospedaje ideal y reserva hoy. Confirmación inmediata garantizada.',
    cta_btn:     'Explorar establecimientos',
    cta_wa:      'Consultar por WhatsApp',

    /* ─── FOOTER ─── */
    footer_desc:       'Conectamos viajeros con los mejores hospedajes de Copacabana, Bolivia. Tu puerta al Lago Titicaca y la magia andina.',
    footer_h_estab:    'Establecimientos',
    footer_h_solymar:  'Solymar',
    footer_h_contacto: 'Contacto',
    footer_nosotros:   'Sobre nosotros',
    footer_todos:      'Todos los establecimientos',
    footer_contacto:   'Contacto',
    footer_admin:      'Panel Admin',
    footer_ubi:        'Copacabana, La Paz, Bolivia',
    footer_horario:    'Atención: 7:00 AM – 10:00 PM',
    footer_copy:       '© 2025 Solymar · Plataforma Turística de Copacabana, Bolivia · Todos los derechos reservados',

    /* ─── PÁGINA HOTELES ─── */
    hoteles_tag:     'Copacabana, Bolivia',
    hoteles_title:   'Nuestros Establecimientos',
    hoteles_sub:     '5 propiedades verificadas a orillas del Lago Titicaca',
    filter_label:    'Filtrar:',
    filter_todos:    'Todos',
    filter_hostales: 'Hostales',
    filter_hoteles:  'Hoteles',
    filter_lago:     'Con vista al lago',
    filter_eco:      'Económico (<200 Bs)',
    hoteles_cta_h:   '¿No encuentras lo que buscas?',
    hoteles_cta_p:   'Contáctanos y te ayudamos a encontrar el hospedaje perfecto en Copacabana',
    hoteles_wa:      'Consultar por WhatsApp',

    /* ─── PÁGINA NOSOTROS ─── */
    nos_badge:        'Nuestra historia',
    nos_h1:           'Somos Solymar',
    nos_hero_sub:     'La plataforma turística que conecta viajeros con lo mejor de Copacabana, Bolivia',
    nos_mision_tag:   'Nuestra misión',
    nos_mision_h:     'Hacer que Copacabana sea más fácil de descubrir',
    nos_mision_p1:    'Solymar nació de la convicción de que Copacabana, una de las joyas más hermosas de Bolivia, merecía una plataforma turística moderna, confiable y completamente enfocada en el viajero.',
    nos_mision_p2:    'Nuestra misión es simple: conectar a quienes viajan al Lago Titicaca con los mejores hospedajes locales, garantizando una experiencia de reserva segura, transparente y sin complicaciones.',
    nos_mision_p3:    'Trabajamos directamente con los establecimientos de la zona, construyendo relaciones de confianza que benefician tanto a los viajeros como a los emprendimientos locales de Copacabana.',
    nos_stat1:        'Establecimientos verificados',
    nos_stat2:        'Habitaciones disponibles',
    nos_stat3:        'Reseñas positivas',
    nos_stat4:        'Confirmación garantizada',
    nos_vision_tag:   'Nuestra visión',
    nos_vision_h:     'Ser el referente del turismo en el altiplano boliviano',
    nos_vision_btn:   'Explorar establecimientos →',
    nos_valores_tag:  'Lo que nos define',
    nos_valores_h:    'Nuestros valores',
    val_conf_title:   'Confianza',     val_conf_text: 'Cada establecimiento en nuestra plataforma es verificado personalmente. Garantizamos que lo que ves es exactamente lo que recibirás.',
    val_trans_title:  'Transparencia', val_trans_text: 'Sin cargos ocultos, sin letras pequeñas. Los precios que mostramos son los precios reales.',
    val_com_title:    'Comunidad local',val_com_text:  'Trabajamos con emprendimientos locales de Copacabana. Cada reserva contribuye directamente a la economía local.',
    val_ate_title:    'Atención real', val_ate_text:  'Detrás de Solymar hay personas reales disponibles por WhatsApp, listas para ayudarte.',
    nos_historia_tag: 'Nuestra historia',
    nos_historia_h:   'El camino de Solymar',
    nos_cta_tag:      '¿Tienes un establecimiento?',
    nos_cta_h:        'Únete a la plataforma Solymar',
    nos_cta_btn:      'Contactar a Solymar',
    nos_cta_wa:       'Escribirnos por WhatsApp',

    /* ─── CONTACTO ─── */
    cont_tag:         'Estamos aquí para ayudarte',
    cont_h1:          'Contáctanos',
    cont_sub:         '¿Tienes preguntas sobre hospedajes en Copacabana? Escríbenos y te respondemos en minutos.',
    cont_wa_sub:      'Respuesta inmediata',
    cont_wa_btn:      'Escribir por WhatsApp',
    cont_tel_label:   'Teléfono',
    cont_email_label: 'Correo electrónico',
    cont_ubi_label:   'Ubicación',
    cont_hora_label:  'Horario de atención',
    cont_hora_val:    'Lun – Dom · 7:00 AM – 10:00 PM',
    cont_redes:       'Síguenos en redes',
    cont_form_h:      'Envíanos un mensaje',
    cont_form_sub:    'Responderemos en menos de 2 horas en horario de atención.',
    cont_nombre:      'Nombre *',
    cont_apellido:    'Apellido *',
    cont_correo:      'Correo electrónico *',
    cont_tel:         'Teléfono / WhatsApp',
    cont_asunto:      'Asunto *',
    cont_asunto_ph:   'Selecciona un asunto...',
    cont_asunto_1:    'Consulta sobre hospedaje',
    cont_asunto_2:    'Información de reservas',
    cont_asunto_3:    'Quiero asociar mi establecimiento',
    cont_asunto_4:    'Problema con una reserva',
    cont_asunto_5:    'Alianza comercial o publicidad',
    cont_asunto_6:    'Otro',
    cont_estab_label: 'Establecimiento de interés',
    cont_sin_pref:    'Sin preferencia',
    cont_mensaje:     'Mensaje *',
    cont_mensaje_ph:  'Escribe tu consulta aquí. Cuéntanos qué necesitas y con gusto te ayudamos...',
    cont_wa_check:    'También puede contactarme por WhatsApp al número indicado',
    cont_submit:      'Enviar mensaje →',
    cont_privacidad:  'Tu información está segura y nunca será compartida con terceros.',
    cont_success_h:   '¡Mensaje recibido!',
    cont_success_p:   'Gracias por escribirnos. Te responderemos en las próximas 2 horas a través del correo o WhatsApp que nos proporcionaste.',
    cont_map_btn:     'Ver en Google Maps →',

    /* ─── HABITACIONES ─── */
    rooms_tag:          'Disponibilidad',
    rooms_title:        'Habitaciones',
    rooms_disponible:   '✓ Disponible',
    rooms_no_disp:      '✗ No disponible',
    rooms_btn_reservar: 'Reservar →',
    rooms_btn_no_disp:  'No disponible',
    rooms_desde:        'desde',
    rooms_noche:        '/noche',
    rooms_personas:     'personas',
    /* tipos */
    tipo_matrimonial:   'Matrimonial',
    tipo_doble:         'Doble',
    tipo_triple:        'Triple',
    tipo_individual:    'Individual',
    tipo_suite:         'Suite',
    tipo_familiar:      'Familiar',
    tipo_superior:      'Superior',
    tipo_premium:       'Premium',

    /* ─── MODAL RESERVA ─── */
    modal_title:      'Solicitud de Reserva',
    modal_num_label:  'Habitación',
    modal_nombre:     'Nombre *',
    modal_apellido:   'Apellido *',
    modal_doc:        'CI / Pasaporte *',
    modal_nac:        'Nacionalidad *',
    modal_nac_ph:     'Seleccionar...',
    modal_correo:     'Correo electrónico *',
    modal_tel:        'Teléfono',
    modal_wa:         'WhatsApp',
    modal_checkin:    'Check-in *',
    modal_checkout:   'Check-out *',
    modal_personas:   'Cantidad de personas *',
    modal_adelanto:   'Adelanto realizado (Bs)',
    modal_obs:        'Observaciones',
    modal_obs_ph:     'Llegada tarde, requerimientos especiales, etc.',
    modal_submit:     'Confirmar Reserva',
    modal_nota:       'Recibirás confirmación en las próximas 2 horas. También puedes contactarnos por WhatsApp.',
    modal_wa_btn:     'Confirmar por WhatsApp',
    modal_success_h:  '¡Reserva enviada!',
    modal_success_p:  'Tu solicitud fue registrada exitosamente.',
    modal_success_cod:'Código:',
    modal_nac_bolivia:'Bolivia',
    modal_nac_arg:    'Argentina',
    modal_nac_bra:    'Brasil',
    modal_nac_chi:    'Chile',
    modal_nac_col:    'Colombia',
    modal_nac_ecu:    'Ecuador',
    modal_nac_per:    'Perú',
    modal_nac_uru:    'Uruguay',
    modal_nac_ven:    'Venezuela',
    modal_nac_usa:    'Estados Unidos',
    modal_nac_esp:    'España',
    modal_nac_fra:    'Francia',
    modal_nac_ale:    'Alemania',
    modal_nac_otro:   'Otro',
    modal_pers_1:     '1 persona',
    modal_pers_2:     '2 personas',
    modal_pers_3:     '3 personas',
    modal_pers_4:     '4 personas',
    modal_pers_5:     '5+ personas',

    /* ─── BREADCRUMB ─── */
    bc_inicio:  'Inicio',
    bc_estab:   'Establecimientos',
    bc_precio_desde: 'Precio desde',
    bc_por_noche:    'por noche',
    bc_ver_hab:      'Ver habitaciones',
    bc_wa_btn:       'Consultar por WhatsApp',

    /* ─── ESTABLECIMIENTO DETALLE SIDEBAR ─── */
    det_resenas:     'reseñas',
    det_hostal:      'Hostal',
    det_hotel:       'Hotel',

    /* ─── LOGIN ─── */
    login_title:     'Panel Administrativo',
    login_sub:       'Ingresa tus credenciales para continuar',
    login_user:      'Usuario',
    login_pass:      'Contraseña',
    login_user_ph:   'Tu usuario',
    login_pass_ph:   'Tu contraseña',
    login_btn:       'Iniciar sesión',
    login_loading:   'Verificando...',
    login_success:   '✓ Acceso concedido',
    login_err_empty: 'Por favor completa usuario y contraseña.',
    login_err_1:     'Usuario o contraseña incorrectos.',
    login_err_2:     'Credenciales inválidas. Verifica mayúsculas y caracteres especiales.',
    login_err_3:     'Acceso denegado. Revisa que estés usando las credenciales correctas.',
    login_volver:    '← Volver al sitio principal',
    login_credit:    'SOLYMAR · Plataforma Turística · Copacabana, Bolivia',

    /* ─── ADMIN GENERAL ─── */
    admin_dashboard:        'Dashboard',
    admin_reservas:         'Reservas',
    admin_establecimientos: 'Establecimientos',
    admin_habitaciones:     'Habitaciones',
    admin_clientes:         'Clientes',
    admin_ingresos:         'Ingresos',
    admin_mensajes:         'Mensajes',
    admin_logout:           'Cerrar sesión',
    admin_logout_confirm:   '¿Cerrar sesión?',
    admin_volver:           'Volver al sitio',
    admin_subtitulo:        'Administrador',

    /* ─── GENERAL COMPARTIDO ─── */
    cancelar:       'Cancelar',
    guardar:        'Guardar',
    editar:         '✏️ Editar',
    eliminar:       '🗑 Eliminar',
    confirmar:      'Confirmar',
    activo:         'Activo',
    inactivo:       'Inactivo',
    pendiente:      'Pendiente',

    /* ─── PÁGINAS DE ESTABLECIMIENTOS ─── */
    prop_precio_desde:    'Precio desde',
    prop_por_persona:     'por persona / noche',
    prop_ver_hab:         'Ver habitaciones',
    prop_tipos_hab:       'Tipos de Habitación',
    prop_tipos_cab:       'Tipos de Cabaña',
    prop_incl:            'Todos incluyen: Baño privado · WiFi · TV Cable',
    prop_incl_desayuno:   'Todos incluyen: Baño privado · WiFi · TV Cable · Desayuno',
    prop_sin_desayuno:    'Desayuno no incluido',
    prop_wa_consultar:    'Consultar por WhatsApp',
    /* tipos de habitación (nombres completos) */
    hab_matrimonial:      'Habitación Matrimonial',
    hab_doble:            'Habitación Doble',
    hab_triple:           'Habitación Triple',
    hab_cuadruple:        'Habitación Cuádruple',
    hab_matri_1s:         'Habitación Matrimonial + 1 Simple',
    hab_matri_2s:         'Habitación Matrimonial + 2 Simples',
    /* tipos cortos */
    tipo_cuadruple:       'Cuádruple',
    tipo_matri_1s:        'Matrimonial + 1 Simple',
    tipo_matri_2s:        'Matrimonial + 2 Simples',
    /* capacidades */
    cap_1p: '1 persona',
    cap_2p: '2 personas',
    cap_3p: '3 personas',
    cap_4p: '4 personas',
    /* camas */
    cama_matrimonial:     'Cama matrimonial',
    cama_2ind:            '2 camas individuales',
    cama_3:               '3 camas',
    cama_4:               '4 camas',
    cama_matri_1ind:      '1 cama matrimonial + 1 individual',
    cama_matri_2ind:      '1 cama matrimonial + 2 individuales',
    /* servicios comunes */
    serv_bano:            'Baño privado',
    serv_desayuno_incl:   'Desayuno',
    /* galería */
    gal_comedor:          'Comedor',
    gal_recepcion:        'Recepción',
    gal_areas:            'Áreas comunes',
    gal_vistas:           'Vistas de Copacabana',
    gal_terraza:          'Terraza',
    gal_fachada:          'Fachada',

    cerrar:         '✕',
  },

  en: {
    /* ─── NAVBAR ─── */
    nav_inicio:           'Home',
    nav_establecimientos: 'Properties',
    nav_nosotros:         'About Us',
    nav_contacto:         'Contact',
    nav_admin:            'Admin Panel',

    /* ─── HERO INDEX ─── */
    hero_badge:    'Lake Titicaca · 3,812 m above sea level',
    hero_title:    'Discover the magic of',
    hero_title_em: 'Copacabana',
    hero_subtitle: 'Book the best hostels and hotels on the shores of Lake Titicaca. Your adventure starts here.',
    hero_scroll:   'View properties',
    stat_1_label:  'Properties',
    stat_2_label:  'Rooms',
    stat_3_label:  'Instant confirmation',
    search_destino:   'Destination',
    search_checkin:   'Check-in',
    search_checkout:  'Check-out',
    search_huespedes: 'Guests',
    search_btn:       'Search',
    search_1p: '1 guest', search_2p: '2 guests', search_3p: '3 guests',
    search_4p: '4 guests', search_5p: '5+ guests',

    /* ─── SECCIÓN VALOR ─── */
    val_1_title: 'Secure booking',
    val_1_text:  'Instant confirmation and protected data in every transaction',
    val_2_title: 'Verified properties',
    val_2_text:  'All our partners are personally verified and meet quality standards',
    val_3_title: 'Best price guaranteed',
    val_3_text:  'Direct prices with properties, no hidden middlemen',
    val_4_title: '24/7 Support',
    val_4_text:  'WhatsApp support before, during and after your stay',

    /* ─── ESTABLECIMIENTOS ─── */
    estab_tag:       'Where to stay',
    estab_title:     'Our Properties',
    estab_subtitle:  'Selected for quality, location and experience in Copacabana',
    estab_ver_todos: 'View all properties →',
    card_desde:      'from',
    card_noche:      '/night',
    card_ver_hab:    'View rooms',
    card_resenas:    'reviews',
    wifi:            'WiFi',
    tv_cable:        'Cable TV',
    bano_privado:    'Private bathroom',
    garaje:          'Garage',
    parking:         'Parking',
    cocina:          'Shared kitchen',
    vista_lago:      'Lake view',
    restaurante:     'Restaurant',
    calefaccion:     'Heating',
    terraza:         'Terrace',
    bar:             'Bar',
    desayuno:        'Breakfast',
    kantuta_desc: 'Located in the heart of Copacabana, offering comfortable rooms with views of the main square. Family atmosphere and personalized service.',
    venegas_desc: 'Spacious and sunny rooms with comfortable beds. Shared kitchen, meeting room and secure parking for your vehicles.',
    sonia_desc:   'One of the most beloved hostels in Copacabana. Warm atmosphere, lake views and a privileged location near the center.',
    lagoazul_desc:'Boutique hotel facing Lake Titicaca. Rooms with panoramic views of the world\'s highest navigable lake, restaurant and full services.',
    sollago_desc: 'Cozy hostel with private terraces and spectacular views of Lake Titicaca. Perfect for travelers seeking tranquility and nature.',
    kantuta_loc:  'Plaza Sucre, across from Banco Unión',
    venegas_loc:  'Copacabana, La Paz',
    sonia_loc:    'Calle 6 de Agosto, Copacabana',
    lagoazul_loc: 'Av. Costanera, Copacabana',
    sollago_loc:  'Lake Shore, Copacabana',

    /* ─── DESTINO ─── */
    destino_tag:   'The destination',
    destino_title: 'Copacabana,\nBolivia',
    destino_p1:    'On the shores of the mythical Lake Titicaca, at 3,812 meters above sea level, Copacabana is one of the most spiritual and beautiful destinations in South America.',
    destino_p2:    'Sacred city for Andean peoples, gateway to the Island of the Sun and the Island of the Moon. A destination that combines unparalleled history, culture and nature.',
    destino_feat1: 'Island of the Sun & Island of the Moon',
    destino_feat2: 'Basilica of the Virgin of Copacabana',
    destino_feat3: 'Lake Titicaca · 8,300 km²',

    /* ─── CÓMO FUNCIONA ─── */
    pasos_tag:    'Simple and fast',
    pasos_title:  'How to book?',
    paso_1_num:   '01', paso_1_title: 'Explore',  paso_1_text: 'Browse our verified properties, filter by price and amenities',
    paso_2_num:   '02', paso_2_title: 'Choose',   paso_2_text: 'Pick the ideal room, review photos, amenities and real availability',
    paso_3_num:   '03', paso_3_title: 'Book',     paso_3_text: 'Fill out the booking form and receive instant confirmation',
    paso_4_num:   '04', paso_4_title: 'Enjoy!',   paso_4_text: 'Arrive in Copacabana and experience the magic of Lake Titicaca',

    /* ─── TESTIMONIOS ─── */
    opiniones_tag:   'Reviews',
    opiniones_title: 'What our guests say',
    rev1_text: '"Copacabana exceeded all my expectations. The hostel was perfect, clean and with an incredible view of the lake. I would definitely come back."',
    rev2_text: '"Solymar made everything so easy. The booking was fast, the hostel exactly as in the photos, and the sunset at Titicaca — simply magical."',
    rev3_text: '"Excellent platform for finding accommodation in Copacabana. Fair prices, friendly staff and the cultural experience was unparalleled."',

    /* ─── CTA ─── */
    cta_title:   'Ready to experience Copacabana?',
    cta_sub:     'Find your ideal accommodation and book today. Instant confirmation guaranteed.',
    cta_btn:     'Explore properties',
    cta_wa:      'Chat on WhatsApp',

    /* ─── FOOTER ─── */
    footer_desc:       'Connecting travelers with the best accommodations in Copacabana, Bolivia. Your gateway to Lake Titicaca and Andean magic.',
    footer_h_estab:    'Properties',
    footer_h_solymar:  'Solymar',
    footer_h_contacto: 'Contact',
    footer_nosotros:   'About us',
    footer_todos:      'All properties',
    footer_contacto:   'Contact',
    footer_admin:      'Admin Panel',
    footer_ubi:        'Copacabana, La Paz, Bolivia',
    footer_horario:    'Hours: 7:00 AM – 10:00 PM',
    footer_copy:       '© 2025 Solymar · Tourism Platform for Copacabana, Bolivia · All rights reserved',

    /* ─── HOTELES PAGE ─── */
    hoteles_tag:     'Copacabana, Bolivia',
    hoteles_title:   'Our Properties',
    hoteles_sub:     '5 verified properties on the shores of Lake Titicaca',
    filter_label:    'Filter:',
    filter_todos:    'All',
    filter_hostales: 'Hostels',
    filter_hoteles:  'Hotels',
    filter_lago:     'Lake view',
    filter_eco:      'Budget (<200 Bs)',
    hoteles_cta_h:   "Can't find what you're looking for?",
    hoteles_cta_p:   "Contact us and we'll help you find the perfect stay in Copacabana",
    hoteles_wa:      'Chat on WhatsApp',

    /* ─── NOSOTROS ─── */
    nos_badge:        'Our story',
    nos_h1:           'We are Solymar',
    nos_hero_sub:     'The tourism platform connecting travelers with the best of Copacabana, Bolivia',
    nos_mision_tag:   'Our mission',
    nos_mision_h:     'Making Copacabana easier to discover',
    nos_mision_p1:    'Solymar was born from the conviction that Copacabana, one of Bolivia\'s most beautiful gems, deserved a modern, reliable tourism platform fully focused on the traveler.',
    nos_mision_p2:    'Our mission is simple: connect those traveling to Lake Titicaca with the best local accommodations, ensuring a safe, transparent and hassle-free booking experience.',
    nos_mision_p3:    'We work directly with local properties, building trust relationships that benefit both travelers and local businesses in Copacabana.',
    nos_stat1:        'Verified properties',
    nos_stat2:        'Available rooms',
    nos_stat3:        'Positive reviews',
    nos_stat4:        'Guaranteed confirmation',
    nos_vision_tag:   'Our vision',
    nos_vision_h:     'To be the leading tourism platform in the Bolivian altiplano',
    nos_vision_btn:   'Explore properties →',
    nos_valores_tag:  'What defines us',
    nos_valores_h:    'Our values',
    val_conf_title:   'Trust',         val_conf_text:  'Every property on our platform is personally verified. We guarantee that what you see is exactly what you get.',
    val_trans_title:  'Transparency',  val_trans_text: 'No hidden fees, no fine print. The prices we show are the real prices.',
    val_com_title:    'Local community',val_com_text:  'We work with local businesses in Copacabana. Every booking directly contributes to the local economy.',
    val_ate_title:    'Real support',  val_ate_text:   'Behind Solymar are real people available on WhatsApp, ready to help you.',
    nos_historia_tag: 'Our history',
    nos_historia_h:   'The Solymar journey',
    nos_cta_tag:      'Do you have a property?',
    nos_cta_h:        'Join the Solymar platform',
    nos_cta_btn:      'Contact Solymar',
    nos_cta_wa:       'Message us on WhatsApp',

    /* ─── CONTACTO ─── */
    cont_tag:         'We are here to help',
    cont_h1:          'Contact Us',
    cont_sub:         'Have questions about accommodations in Copacabana? Write to us and we\'ll reply in minutes.',
    cont_wa_sub:      'Immediate response',
    cont_wa_btn:      'Chat on WhatsApp',
    cont_tel_label:   'Phone',
    cont_email_label: 'Email',
    cont_ubi_label:   'Location',
    cont_hora_label:  'Business hours',
    cont_hora_val:    'Mon – Sun · 7:00 AM – 10:00 PM',
    cont_redes:       'Follow us',
    cont_form_h:      'Send us a message',
    cont_form_sub:    "We'll respond within 2 hours during business hours.",
    cont_nombre:      'First Name *',
    cont_apellido:    'Last Name *',
    cont_correo:      'Email address *',
    cont_tel:         'Phone / WhatsApp',
    cont_asunto:      'Subject *',
    cont_asunto_ph:   'Select a subject...',
    cont_asunto_1:    'Accommodation inquiry',
    cont_asunto_2:    'Booking information',
    cont_asunto_3:    'I want to list my property',
    cont_asunto_4:    'Issue with a booking',
    cont_asunto_5:    'Commercial partnership or advertising',
    cont_asunto_6:    'Other',
    cont_estab_label: 'Property of interest',
    cont_sin_pref:    'No preference',
    cont_mensaje:     'Message *',
    cont_mensaje_ph:  'Write your inquiry here. Tell us what you need and we\'ll be happy to help...',
    cont_wa_check:    'You can also contact me via WhatsApp at the number provided',
    cont_submit:      'Send message →',
    cont_privacidad:  'Your information is secure and will never be shared with third parties.',
    cont_success_h:   'Message received!',
    cont_success_p:   'Thank you for reaching out. We\'ll reply within 2 hours via email or WhatsApp.',
    cont_map_btn:     'View on Google Maps →',

    /* ─── HABITACIONES ─── */
    rooms_tag:          'Availability',
    rooms_title:        'Rooms',
    rooms_disponible:   '✓ Available',
    rooms_no_disp:      '✗ Not available',
    rooms_btn_reservar: 'Book →',
    rooms_btn_no_disp:  'Not available',
    rooms_desde:        'from',
    rooms_noche:        '/night',
    rooms_personas:     'guests',
    tipo_matrimonial:   'Matrimonial',
    tipo_doble:         'Double',
    tipo_triple:        'Triple',
    tipo_individual:    'Single',
    tipo_suite:         'Suite',
    tipo_familiar:      'Family',
    tipo_superior:      'Superior',
    tipo_premium:       'Premium',

    /* ─── MODAL RESERVA ─── */
    modal_title:      'Booking Request',
    modal_num_label:  'Room',
    modal_nombre:     'First Name *',
    modal_apellido:   'Last Name *',
    modal_doc:        'ID / Passport *',
    modal_nac:        'Nationality *',
    modal_nac_ph:     'Select...',
    modal_correo:     'Email address *',
    modal_tel:        'Phone',
    modal_wa:         'WhatsApp',
    modal_checkin:    'Check-in *',
    modal_checkout:   'Check-out *',
    modal_personas:   'Number of guests *',
    modal_adelanto:   'Deposit paid (Bs)',
    modal_obs:        'Special requests',
    modal_obs_ph:     'Late arrival, special requirements, etc.',
    modal_submit:     'Confirm Booking',
    modal_nota:       'You will receive confirmation within 2 hours. You can also reach us on WhatsApp.',
    modal_wa_btn:     'Confirm via WhatsApp',
    modal_success_h:  'Booking submitted!',
    modal_success_p:  'Your request has been successfully registered.',
    modal_success_cod:'Code:',
    modal_nac_bolivia:'Bolivia',
    modal_nac_arg:    'Argentina',
    modal_nac_bra:    'Brazil',
    modal_nac_chi:    'Chile',
    modal_nac_col:    'Colombia',
    modal_nac_ecu:    'Ecuador',
    modal_nac_per:    'Peru',
    modal_nac_uru:    'Uruguay',
    modal_nac_ven:    'Venezuela',
    modal_nac_usa:    'United States',
    modal_nac_esp:    'Spain',
    modal_nac_fra:    'France',
    modal_nac_ale:    'Germany',
    modal_nac_otro:   'Other',
    modal_pers_1:     '1 guest',
    modal_pers_2:     '2 guests',
    modal_pers_3:     '3 guests',
    modal_pers_4:     '4 guests',
    modal_pers_5:     '5+ guests',

    /* ─── BREADCRUMB ─── */
    bc_inicio:       'Home',
    bc_estab:        'Properties',
    bc_precio_desde: 'Price from',
    bc_por_noche:    'per night',
    bc_ver_hab:      'View rooms',
    bc_wa_btn:       'Chat on WhatsApp',
    det_resenas:     'reviews',
    det_hostal:      'Hostel',
    det_hotel:       'Hotel',

    /* ─── LOGIN ─── */
    login_title:     'Admin Panel',
    login_sub:       'Enter your credentials to continue',
    login_user:      'Username',
    login_pass:      'Password',
    login_user_ph:   'Your username',
    login_pass_ph:   'Your password',
    login_btn:       'Sign in',
    login_loading:   'Verifying...',
    login_success:   '✓ Access granted',
    login_err_empty: 'Please fill in username and password.',
    login_err_1:     'Incorrect username or password.',
    login_err_2:     'Invalid credentials. Check uppercase letters and special characters.',
    login_err_3:     'Access denied. Please verify you are using the correct credentials.',
    login_volver:    '← Back to main site',
    login_credit:    'SOLYMAR · Tourism Platform · Copacabana, Bolivia',

    /* ─── ADMIN ─── */
    admin_dashboard:        'Dashboard',
    admin_reservas:         'Bookings',
    admin_establecimientos: 'Properties',
    admin_habitaciones:     'Rooms',
    admin_clientes:         'Guests',
    admin_ingresos:         'Revenue',
    admin_mensajes:         'Messages',
    admin_logout:           'Sign out',
    admin_logout_confirm:   'Sign out?',
    admin_volver:           'Back to site',
    admin_subtitulo:        'Administrator',

    /* ─── GENERAL ─── */
    cancelar:   'Cancel',
    guardar:    'Save',
    editar:     '✏️ Edit',
    eliminar:   '🗑 Delete',
    confirmar:  'Confirm',
    activo:     'Active',
    inactivo:   'Inactive',
    pendiente:  'Pending',

    /* ─── PÁGINAS DE ESTABLECIMIENTOS ─── */
    prop_precio_desde:    'Price from',
    prop_por_persona:     'per person / night',
    prop_ver_hab:         'View rooms',
    prop_tipos_hab:       'Room Types',
    prop_tipos_cab:       'Cabin Types',
    prop_incl:            'All include: Private bathroom · WiFi · Cable TV',
    prop_incl_desayuno:   'All include: Private bathroom · WiFi · Cable TV · Breakfast',
    prop_sin_desayuno:    'Breakfast not included',
    prop_wa_consultar:    'Chat on WhatsApp',
    /* room type names */
    hab_matrimonial:      'Matrimonial Room',
    hab_doble:            'Double Room',
    hab_triple:           'Triple Room',
    hab_cuadruple:        'Quadruple Room',
    hab_matri_1s:         'Matrimonial + 1 Single Room',
    hab_matri_2s:         'Matrimonial + 2 Singles Room',
    /* short types */
    tipo_cuadruple:       'Quadruple',
    tipo_matri_1s:        'Matrimonial + 1 Single',
    tipo_matri_2s:        'Matrimonial + 2 Singles',
    /* capacities */
    cap_1p: '1 person',
    cap_2p: '2 persons',
    cap_3p: '3 persons',
    cap_4p: '4 persons',
    /* beds */
    cama_matrimonial:     'Matrimonial bed',
    cama_2ind:            '2 single beds',
    cama_3:               '3 beds',
    cama_4:               '4 beds',
    cama_matri_1ind:      '1 matrimonial bed + 1 single',
    cama_matri_2ind:      '1 matrimonial bed + 2 singles',
    /* services */
    serv_bano:            'Private bathroom',
    serv_desayuno_incl:   'Breakfast',
    /* gallery */
    gal_comedor:          'Dining room',
    gal_recepcion:        'Reception',
    gal_areas:            'Common areas',
    gal_vistas:           'Views of Copacabana',
    gal_terraza:          'Terrace',
    gal_fachada:          'Facade',

    cerrar:     '✕',
  }
};

/* ══════════════════════════════════════════════
   ENGINE — translation core
══════════════════════════════════════════════ */

let _lang = localStorage.getItem('solymar_lang') || 'es';

/** Get translation for key in current language */
function t(key) {
  return (T[_lang] && T[_lang][key] != null ? T[_lang][key] : null) ||
         (T['es']  && T['es'][key]  != null ? T['es'][key]  : null) ||
         key;
}

/** Switch language and apply */
function setLang(lang) {
  if (!T[lang]) return;
  _lang = lang;
  localStorage.setItem('solymar_lang', lang);
  applyAll();
  updateSwitcherUI();
}

/** Apply ALL translations in the page */
function applyAll() {
  /* 1 — static data-i18n */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t(el.dataset.i18n);
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = v;
    else if (el.tagName === 'OPTION') el.textContent = v;
    else el.textContent = v;
  });

  /* 2 — data-i18n-html (allows inner markup) */
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  /* 3 — data-i18n-placeholder */
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  /* 3b — data-i18n-alt (image alt texts) */
  document.querySelectorAll('[data-i18n-alt]').forEach(el => {
    el.alt = t(el.dataset.i18nAlt);
  });

  /* 4 — dynamic JS-rendered sections */
  translateDynamicSections();

  /* 5 — html lang attr */
  document.documentElement.lang = _lang;
}

/** Translate sections that are rendered/re-rendered by JS */
function translateDynamicSections() {
  // Room status badges
  document.querySelectorAll('.room-status.available').forEach(el => { el.textContent = t('rooms_disponible'); });
  document.querySelectorAll('.room-status.unavailable').forEach(el => { el.textContent = t('rooms_no_disp'); });

  // Reserve buttons
  document.querySelectorAll('.reserve-btn:not([disabled])').forEach(el => { el.textContent = t('rooms_btn_reservar'); });
  document.querySelectorAll('.reserve-btn[disabled]').forEach(el => { el.textContent = t('rooms_btn_no_disp'); });

  // "Ver habitaciones" card buttons
  document.querySelectorAll('.card-btn').forEach(el => { el.textContent = t('card_ver_hab'); });

  // price labels
  document.querySelectorAll('.price-from').forEach(el => { el.textContent = t('card_desde'); });
  document.querySelectorAll('.price-per').forEach(el => { el.textContent = t('card_noche'); });

  // section tags without data-i18n
  document.querySelectorAll('.section-tag:not([data-i18n])').forEach(el => {
    const text = el.textContent.trim();
    const map = {
      'Donde hospedarse': 'estab_tag', 'Where to stay': 'estab_tag',
      'El destino': 'destino_tag', 'The destination': 'destino_tag',
      'Simple y rápido': 'pasos_tag', 'Simple and fast': 'pasos_tag',
      'Opiniones': 'opiniones_tag', 'Reviews': 'opiniones_tag',
      'Por qué elegirnos': 'valores_tag', 'Why choose us': 'valores_tag',
      'Copacabana, Bolivia': 'hoteles_tag',
      'Nuestra historia': 'nos_badge', 'Our story': 'nos_badge',
      'Nuestra misión': 'nos_mision_tag', 'Our mission': 'nos_mision_tag',
      'Nuestra visión': 'nos_vision_tag', 'Our vision': 'nos_vision_tag',
      'Lo que nos define': 'nos_valores_tag', 'What defines us': 'nos_valores_tag',
      'Nuestra historia': 'nos_historia_tag',
      '¿Tienes un establecimiento?': 'nos_cta_tag', 'Do you have a property?': 'nos_cta_tag',
      'Estamos aquí para ayudarte': 'cont_tag', 'We are here to help': 'cont_tag',
      'Disponibilidad': 'rooms_tag', 'Availability': 'rooms_tag',
    };
    if (map[text]) el.textContent = t(map[text]);
  });
}

/** Build and inject language switcher into navLinks */
function injectSwitcher() {
  const navLinks = document.getElementById('navLinks');
  if (!navLinks || document.getElementById('langSwitcher')) return;
  const li = document.createElement('li');
  li.innerHTML = `<div class="lang-switcher" id="langSwitcher">
    <button class="lang-btn${_lang==='es'?' active':''}" data-lang="es" onclick="setLang('es')">ES</button>
    <span class="lang-sep">|</span>
    <button class="lang-btn${_lang==='en'?' active':''}" data-lang="en" onclick="setLang('en')">EN</button>
  </div>`;
  navLinks.appendChild(li);
}

function updateSwitcherUI() {
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.lang === _lang);
  });
}

/* ── AUTO-INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  injectSwitcher();
  applyAll();
  updateSwitcherUI();
});
