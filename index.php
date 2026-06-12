<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Solymar | Plataforma Turística de Copacabana, Bolivia</title>
<meta name="description" content="Descubre y reserva los mejores hoteles y hostales en Copacabana, Bolivia.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/style.css">
</head>
<body>

<!-- NAVBAR -->
<nav class="navbar" id="navbar">
  <div class="nav-container">
    <a href="index.html" class="nav-brand">
      <img src="img/general/logo.png" alt="Solymar" class="logo-img" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
      <div class="logo-mark logo-mark-fallback" style="display:none">S</div>
      <div class="logo-text">
        <span class="logo-main">SOLYMAR</span>
        <span class="logo-sub">Copacabana · Bolivia</span>
      </div>
    </a>
    <ul class="nav-links" id="navLinks">
      <li><a href="index.html"          class="nav-link" data-i18n="nav_inicio">Inicio</a></li>
      <li><a href="pages/hoteles.html"  class="nav-link"        data-i18n="nav_establecimientos">Establecimientos</a></li>
      <li><a href="pages/nosotros.html" class="nav-link"        data-i18n="nav_nosotros">Nosotros</a></li>
      <li><a href="pages/contacto.html" class="nav-link"        data-i18n="nav_contacto">Contacto</a></li>
      <li><a href="admin/index.html"    class="nav-link nav-admin" data-i18n="nav_admin">Panel Admin</a></li>
    </ul>
    <button class="nav-toggle" id="navToggle" aria-label="Menú"><span></span><span></span><span></span></button>
  </div>
</nav>

<!-- HERO -->
<section class="hero">
  <div class="hero-bg">
    <div class="hero-overlay"></div>
    <div class="hero-particles" id="particles"></div>
  </div>
  <div class="hero-content">
    <div class="hero-badge reveal">
      <span class="badge-dot"></span>
      <span data-i18n="hero_badge">Lago Titicaca · 3,812 m.s.n.m.</span>
    </div>
    <h1 class="hero-title reveal">
      <span data-i18n="hero_title">Descubre la magia de</span><br>
      <em data-i18n="hero_title_em">Copacabana</em>
    </h1>
    <p class="hero-subtitle reveal">
      <span data-i18n="hero_subtitle">Reserva los mejores hostales y hoteles a orillas del Lago Titicaca. Tu aventura comienza aquí.</span>
    </p>

    <!-- BUSCADOR -->
    <div class="search-box reveal">
      <div class="search-field">
        <label class="search-label" data-i18n="search_destino">Destino</label>
        <div class="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <input type="text" value="Copacabana, Bolivia" readonly class="search-input">
        </div>
      </div>
      <div class="search-divider"></div>
      <div class="search-field">
        <label class="search-label" data-i18n="search_checkin">Check-in</label>
        <div class="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <input type="date" class="search-input" id="checkin">
        </div>
      </div>
      <div class="search-divider"></div>
      <div class="search-field">
        <label class="search-label" data-i18n="search_checkout">Check-out</label>
        <div class="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <input type="date" class="search-input" id="checkout">
        </div>
      </div>
      <div class="search-divider"></div>
      <div class="search-field">
        <label class="search-label" data-i18n="search_huespedes">Huéspedes</label>
        <div class="search-input-wrap">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>
          <select class="search-input search-select">
            <option data-i18n="search_1p">1 persona</option>
            <option selected data-i18n="search_2p">2 personas</option>
            <option data-i18n="search_3p">3 personas</option>
            <option data-i18n="search_4p">4 personas</option>
            <option data-i18n="search_5p">5+ personas</option>
          </select>
        </div>
      </div>
      <a href="pages/hoteles.html" class="search-btn">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        <span data-i18n="search_btn">Buscar</span>
      </a>
    </div>

    <div class="hero-stats reveal">
      <div class="hero-stat">
        <span class="stat-num">5</span>
        <span class="stat-label" data-i18n="stat_1_label">Establecimientos</span>
      </div>
      <div class="stat-sep">·</div>
      <div class="hero-stat">
        <span class="stat-num">35+</span>
        <span class="stat-label" data-i18n="stat_2_label">Habitaciones</span>
      </div>
      <div class="stat-sep">·</div>
      <div class="hero-stat">
        <span class="stat-num">100%</span>
        <span class="stat-label" data-i18n="stat_3_label">Confirmación inmediata</span>
      </div>
    </div>
  </div>
  <a href="#establecimientos" class="hero-scroll">
    <span data-i18n="hero_scroll">Ver establecimientos</span>
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 5v14M5 12l7 7 7-7"/></svg>
  </a>
</section>

<!-- PROPUESTA DE VALOR -->
<section class="value-section">
  <div class="container">
    <div class="value-grid">
      <div class="value-item reveal-up">
        <div class="value-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg></div>
        <h3 data-i18n="val_1_title">Reserva segura</h3>
        <p data-i18n="val_1_text">Confirmación inmediata y datos protegidos en cada transacción</p>
      </div>
      <div class="value-item reveal-up" style="animation-delay:.1s">
        <div class="value-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
        <h3 data-i18n="val_2_title">Establecimientos verificados</h3>
        <p data-i18n="val_2_text">Todos nuestros socios son verificados y cumplen estándares de calidad</p>
      </div>
      <div class="value-item reveal-up" style="animation-delay:.2s">
        <div class="value-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg></div>
        <h3 data-i18n="val_3_title">Mejor precio garantizado</h3>
        <p data-i18n="val_3_text">Precios directos con los establecimientos, sin intermediarios ocultos</p>
      </div>
      <div class="value-item reveal-up" style="animation-delay:.3s">
        <div class="value-icon"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg></div>
        <h3 data-i18n="val_4_title">Soporte 24/7</h3>
        <p data-i18n="val_4_text">Atención por WhatsApp antes, durante y después de tu estadía</p>
      </div>
    </div>
  </div>
</section>

<!-- ESTABLECIMIENTOS -->
<section class="properties-section" id="establecimientos">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-tag" data-i18n="estab_tag">Donde hospedarse</span>
      <h2 data-i18n="estab_title">Nuestros Establecimientos</h2>
      <p data-i18n="estab_subtitle">Seleccionados por calidad, ubicación y experiencia en Copacabana</p>
    </div>
    <div class="properties-grid">

      <!-- HOSTAL LA KANTUTA -->
      <article class="property-card reveal-up">
        <div class="card-img-wrap">
          <img src="img/kantuta/hero.jpg" alt="Hostal La Kantuta" class="card-img" loading="lazy">
          <div class="card-badge" data-i18n="det_hostal">Hostal</div>
          <div class="card-rating"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>4.7 · <span>48 <span data-i18n="card_resenas">reseñas</span></span></div>
        </div>
        <div class="card-body">
          <div class="card-location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="kantuta_loc">Plaza Sucre, frente al Banco Unión</span></div>
          <h3 class="card-title">Hostal La Kantuta</h3>
          <p class="card-desc" data-i18n="kantuta_desc">Ubicado en el corazón de Copacabana, ofrece habitaciones confortables con vistas a la plaza principal. Ambiente familiar y atención personalizada.</p>
          <div class="card-amenities">
            <span class="amenity"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12.55a11 11 0 0114.08 0M1.42 9a16 16 0 0121.16 0M8.53 16.11a6 6 0 016.95 0M12 20h.01"/></svg><span data-i18n="wifi">WiFi</span></span>
            <span class="amenity"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="15" rx="2"/><polyline points="17,2 12,7 7,2"/></svg><span data-i18n="tv_cable">TV Cable</span></span>
            <span class="amenity"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 019.9-1"/></svg><span data-i18n="bano_privado">Baño privado</span></span>
            <span class="amenity"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4a2 2 0 012 2v7H16V8zM12 17v4M8 17v4M16 17v4"/></svg><span data-i18n="garaje">Garaje</span></span>
          </div>
          <div class="card-footer">
            <div class="card-price"><span class="price-from" data-i18n="card_desde">desde</span><span class="price-num">160 Bs</span><span class="price-per" data-i18n="card_noche">/noche</span></div>
            <a href="pages/kantuta.html" class="card-btn" data-i18n="card_ver_hab">Ver habitaciones</a>
          </div>
        </div>
      </article>

      <!-- HOSTAL VENEGAS -->
      <article class="property-card reveal-up" style="animation-delay:.1s">
        <div class="card-img-wrap">
          <img src="img/venegas/hero.jpg" alt="Hostal Venegas" class="card-img" loading="lazy">
          <div class="card-badge" data-i18n="det_hostal">Hostal</div>
          <div class="card-rating"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>4.5 · <span>62 <span data-i18n="card_resenas">reseñas</span></span></div>
        </div>
        <div class="card-body">
          <div class="card-location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="venegas_loc">Copacabana, La Paz</span></div>
          <h3 class="card-title">Hostal Venegas</h3>
          <p class="card-desc" data-i18n="venegas_desc">Habitaciones amplias y soleadas con camas confortables. Cocina compartida, sala de reuniones y estacionamiento seguro para sus vehículos.</p>
          <div class="card-amenities">
            <span class="amenity" data-i18n="wifi">WiFi</span>
            <span class="amenity" data-i18n="tv_cable">TV Cable</span>
            <span class="amenity" data-i18n="cocina">Cocina compartida</span>
            <span class="amenity" data-i18n="parking">Parking</span>
          </div>
          <div class="card-footer">
            <div class="card-price"><span class="price-from" data-i18n="card_desde">desde</span><span class="price-num">200 Bs</span><span class="price-per" data-i18n="card_noche">/noche</span></div>
            <a href="pages/venegas.html" class="card-btn" data-i18n="card_ver_hab">Ver habitaciones</a>
          </div>
        </div>
      </article>

      <!-- HOSTAL SONIA -->
      <article class="property-card reveal-up" style="animation-delay:.2s">
        <div class="card-img-wrap">
          <img src="img/sonia/hero.jpg" alt="Hostal Sonia" class="card-img" loading="lazy">
          <div class="card-badge popular">Popular</div>
          <div class="card-rating"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>4.8 · <span>95 <span data-i18n="card_resenas">reseñas</span></span></div>
        </div>
        <div class="card-body">
          <div class="card-location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="sonia_loc">Calle 6 de Agosto, Copacabana</span></div>
          <h3 class="card-title">Hostal Sonia</h3>
          <p class="card-desc" data-i18n="sonia_desc">Uno de los hostales más queridos de Copacabana. Ambiente cálido, vistas al lago y una ubicación privilegiada cerca del centro.</p>
          <div class="card-amenities">
            <span class="amenity" data-i18n="wifi">WiFi</span>
            <span class="amenity" data-i18n="vista_lago">Vista al lago</span>
            <span class="amenity" data-i18n="bano_privado">Baño privado</span>
            <span class="amenity" data-i18n="desayuno">Desayuno</span>
          </div>
          <div class="card-footer">
            <div class="card-price"><span class="price-from" data-i18n="card_desde">desde</span><span class="price-num">200 Bs</span><span class="price-per" data-i18n="card_noche">/noche</span></div>
            <a href="pages/sonia.html" class="card-btn" data-i18n="card_ver_hab">Ver habitaciones</a>
          </div>
        </div>
      </article>

      <!-- HOTEL LAGO AZUL -->
      <article class="property-card reveal-up" style="animation-delay:.3s">
        <div class="card-img-wrap">
          <img src="img/lago-azul/hero.jpg" alt="Hotel Lago Azul" class="card-img" loading="lazy">
          <div class="card-badge hotel" data-i18n="det_hotel">Hotel</div>
          <div class="card-rating"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>4.6 · <span>74 <span data-i18n="card_resenas">reseñas</span></span></div>
        </div>
        <div class="card-body">
          <div class="card-location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="lagoazul_loc">Av. Costanera, Copacabana</span></div>
          <h3 class="card-title">Hotel Lago Azul</h3>
          <p class="card-desc" data-i18n="lagoazul_desc">Hotel boutique frente al Lago Titicaca. Habitaciones con vista panorámica al lago más alto del mundo, restaurante y servicios completos.</p>
          <div class="card-amenities">
            <span class="amenity" data-i18n="vista_lago">Vista al lago</span>
            <span class="amenity" data-i18n="restaurante">Restaurante</span>
            <span class="amenity" data-i18n="wifi">WiFi</span>
            <span class="amenity" data-i18n="calefaccion">Calefacción</span>
          </div>
          <div class="card-footer">
            <div class="card-price"><span class="price-from" data-i18n="card_desde">desde</span><span class="price-num">360 Bs</span><span class="price-per" data-i18n="card_noche">/noche</span></div>
            <a href="pages/lago-azul.html" class="card-btn" data-i18n="card_ver_hab">Ver habitaciones</a>
          </div>
        </div>
      </article>

      <!-- HOSTAL SOL Y LAGO -->
      <article class="property-card reveal-up" style="animation-delay:.4s">
        <div class="card-img-wrap">
          <img src="img/sol-lago/hero.jpg" alt="Hostal Sol y Lago" class="card-img" loading="lazy">
          <div class="card-badge" data-i18n="det_hostal">Hostal</div>
          <div class="card-rating"><svg width="14" height="14" viewBox="0 0 24 24" fill="#f59e0b" stroke="none"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>4.4 · <span>38 <span data-i18n="card_resenas">reseñas</span></span></div>
        </div>
        <div class="card-body">
          <div class="card-location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="sollago_loc">Orillas del Lago, Copacabana</span></div>
          <h3 class="card-title">Hostal Sol y Lago</h3>
          <p class="card-desc" data-i18n="sollago_desc">Acogedor hostal con terrazas privadas y vistas espectaculares al Lago Titicaca. Ideal para viajeros que buscan tranquilidad y naturaleza.</p>
          <div class="card-amenities">
            <span class="amenity" data-i18n="terraza">Terraza</span>
            <span class="amenity" data-i18n="vista_lago">Vista al lago</span>
            <span class="amenity" data-i18n="wifi">WiFi</span>
            <span class="amenity" data-i18n="bar">Bar</span>
          </div>
          <div class="card-footer">
            <div class="card-price"><span class="price-from" data-i18n="card_desde">desde</span><span class="price-num">200 Bs</span><span class="price-per" data-i18n="card_noche">/noche</span></div>
            <a href="pages/sol-lago.html" class="card-btn" data-i18n="card_ver_hab">Ver habitaciones</a>
          </div>
        </div>
      </article>

    </div>
    <div class="section-cta reveal">
      <a href="pages/hoteles.html" class="btn-outline" data-i18n="estab_ver_todos">Ver todos los establecimientos →</a>
    </div>
  </div>
</section>

<!-- DESTINO COPACABANA -->
<section class="destination-section">
  <div class="container">
    <div class="destination-grid">
      <div class="destination-text reveal-up">
        <span class="section-tag" data-i18n="destino_tag">El destino</span>
        <h2>Copacabana,<br>Bolivia</h2>
        <p data-i18n="destino_p1">A orillas del mítico Lago Titicaca, a 3,812 metros sobre el nivel del mar, Copacabana es uno de los destinos más espirituales y hermosos de Sudamérica.</p>
        <p data-i18n="destino_p2">Ciudad sagrada para los pueblos andinos, puerta de entrada a la Isla del Sol y la Isla de la Luna. Un destino que combina historia, cultura y naturaleza incomparables.</p>
        <div class="dest-features">
          <div class="dest-feat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg><span data-i18n="destino_feat1">Isla del Sol e Isla de la Luna</span></div>
          <div class="dest-feat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg><span data-i18n="destino_feat2">Basílica de la Virgen de Copacabana</span></div>
          <div class="dest-feat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg><span data-i18n="destino_feat3">Lago Titicaca · 8,300 km²</span></div>
        </div>
      </div>
      <div class="destination-imgs reveal-up" style="animation-delay:.2s">
        <div class="dest-img-grid">
          <img src="img/general/nosotros.jpg" alt="Lago Titicaca" class="dest-img dest-img-main">
          <img src="img/general/calvario.png" alt="Copacabana Bolivia" class="dest-img dest-img-sm">
          <img src="img/general/playa.jpg" alt="Isla del Sol" class="dest-img dest-img-sm">
        </div>
      </div>
    </div>
  </div>
</section>

<!-- CÓMO FUNCIONA -->
<section class="how-section">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-tag" data-i18n="pasos_tag">Simple y rápido</span>
      <h2 data-i18n="pasos_title">¿Cómo reservar?</h2>
    </div>
    <div class="steps-grid">
      <div class="step reveal-up">
        <div class="step-num" data-i18n="paso_1_num">01</div>
        <h3 data-i18n="paso_1_title">Explora</h3>
        <p data-i18n="paso_1_text">Navega entre nuestros establecimientos verificados, filtra por precio y servicios</p>
      </div>
      <div class="step-arrow">→</div>
      <div class="step reveal-up" style="animation-delay:.1s">
        <div class="step-num" data-i18n="paso_2_num">02</div>
        <h3 data-i18n="paso_2_title">Elige</h3>
        <p data-i18n="paso_2_text">Selecciona la habitación ideal, revisa fotos, servicios y disponibilidad real</p>
      </div>
      <div class="step-arrow">→</div>
      <div class="step reveal-up" style="animation-delay:.2s">
        <div class="step-num" data-i18n="paso_3_num">03</div>
        <h3 data-i18n="paso_3_title">Reserva</h3>
        <p data-i18n="paso_3_text">Completa el formulario de reserva con tus datos y recibes confirmación inmediata</p>
      </div>
      <div class="step-arrow">→</div>
      <div class="step reveal-up" style="animation-delay:.3s">
        <div class="step-num" data-i18n="paso_4_num">04</div>
        <h3 data-i18n="paso_4_title">Disfruta</h3>
        <p data-i18n="paso_4_text">Llega a Copacabana y vive una experiencia inolvidable en el Lago Titicaca</p>
      </div>
    </div>
  </div>
</section>

<!-- TESTIMONIOS -->
<section class="reviews-section">
  <div class="container">
    <div class="section-header reveal">
      <span class="section-tag" data-i18n="opiniones_tag">Opiniones</span>
      <h2 data-i18n="opiniones_title">Lo que dicen nuestros huéspedes</h2>
    </div>
    <div class="reviews-grid">
      <div class="review-card reveal-up">
        <div class="review-stars">★★★★★</div>
        <p data-i18n="rev1_text">"Copacabana superó todas mis expectativas. El hostal era perfecto, limpio y con una vista increíble al lago. Definitivamente volvería."</p>
        <div class="reviewer"><div class="reviewer-avatar">MG</div><div><strong>María González</strong><span>Argentina · Nov 2024</span></div></div>
      </div>
      <div class="review-card reveal-up" style="animation-delay:.1s">
        <div class="review-stars">★★★★★</div>
        <p data-i18n="rev2_text">"Solymar hizo todo tan fácil. La reserva fue rápida, el hostal exactamente como en las fotos y el atardecer en el Titicaca, simplemente mágico."</p>
        <div class="reviewer"><div class="reviewer-avatar">JP</div><div><strong>Juan Pablo Ríos</strong><span>Colombia · Oct 2024</span></div></div>
      </div>
      <div class="review-card reveal-up" style="animation-delay:.2s">
        <div class="review-stars">★★★★☆</div>
        <p data-i18n="rev3_text">"Excelente plataforma para encontrar alojamiento en Copacabana. Precios justos, personal amable y la experiencia cultural fue inigualable."</p>
        <div class="reviewer"><div class="reviewer-avatar">SB</div><div><strong>Sophie Beaumont</strong><span>Francia · Sep 2024</span></div></div>
      </div>
    </div>
  </div>
</section>

<!-- CTA FINAL -->
<section class="cta-section">
  <div class="cta-content reveal">
    <h2 data-i18n="cta_title">¿Listo para vivir Copacabana?</h2>
    <p data-i18n="cta_sub">Encuentra tu hospedaje ideal y reserva hoy. Confirmación inmediata garantizada.</p>
    <div class="cta-buttons">
      <a href="pages/hoteles.html" class="btn-primary" data-i18n="cta_btn">Explorar establecimientos</a>
      <a href="https://wa.me/59168146165?text=Hola%20Solymar,%20quiero%20información%20sobre%20hospedaje%20en%20Copacabana" target="_blank" class="btn-whatsapp">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        <span data-i18n="cta_wa">Consultar por WhatsApp</span>
      </a>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer class="footer">
  <div class="footer-top"><div class="container"><div class="footer-grid">
    <div class="footer-brand">
      <div class="footer-logo">
        <img src="img/general/logo.png" alt="Solymar" class="logo-img footer-logo-img" onerror="this.style.display='none'">
        <div><span class="logo-main">SOLYMAR</span><span class="logo-sub">Copacabana · Bolivia</span></div>
      </div>
      <p data-i18n="footer_desc">Conectamos viajeros con los mejores hospedajes de Copacabana, Bolivia. Tu puerta al Lago Titicaca y la magia andina.</p>
      <div class="social-links">
        <a href="https://www.facebook.com/profile.php?id=61590263412489" target="_blank" class="social-link" aria-label="Facebook"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
        <a href="https://wa.me/59168146165" target="_blank" class="social-link" aria-label="WhatsApp"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg></a>
        <a href="https://www.tiktok.com/@hotelessolymar" target="_blank" class="social-link" aria-label="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z"/></svg></a>
        <a href="https://t.me/68146165" target="_blank" class="social-link" aria-label="Telegram"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg></a>
      </div>
    </div>
    <div class="footer-col">
      <h4 data-i18n="footer_h_estab">Establecimientos</h4>
      <ul>
        <li><a href="pages/kantuta.html">Hostal La Kantuta</a></li>
        <li><a href="pages/venegas.html">Hostal Venegas</a></li>
        <li><a href="pages/sonia.html">Hostal Sonia</a></li>
        <li><a href="pages/lago-azul.html">Hotel Lago Azul</a></li>
        <li><a href="pages/sol-lago.html">Hostal Sol y Lago</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4 data-i18n="footer_h_solymar">Solymar</h4>
      <ul>
        <li><a href="pages/nosotros.html" data-i18n="footer_nosotros">Sobre nosotros</a></li>
        <li><a href="pages/hoteles.html"  data-i18n="footer_todos">Todos los establecimientos</a></li>
        <li><a href="pages/contacto.html" data-i18n="footer_contacto">Contacto</a></li>
        <li><a href="admin/index.html"    data-i18n="footer_admin">Panel Admin</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4 data-i18n="footer_h_contacto">Contacto</h4>
      <ul class="footer-contact">
        <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg><span data-i18n="footer_ubi">Copacabana, La Paz, Bolivia</span></li>
        <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>contacto@solymar.bo</li>
        <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.22 2.19 2 2 0 012.18 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.09 6.09l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>+591 68146165</li>
        <li><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg><span data-i18n="footer_horario">Atención: 7:00 AM – 10:00 PM</span></li>
      </ul>
    </div>
  </div></div></div>
  <div class="footer-bottom"><div class="container"><p data-i18n="footer_copy">© 2025 Solymar · Plataforma Turística de Copacabana, Bolivia · Todos los derechos reservados</p></div></div>
</footer>

<a href="https://wa.me/59168146165?text=Hola%20Solymar,%20quiero%20consultar%20sobre%20hospedaje%20en%20Copacabana" target="_blank" class="whatsapp-float" aria-label="WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>

<script src="js/i18n.js"></script>
<script src="js/main.js"></script>
</body>
</html>
