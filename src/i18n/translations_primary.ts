import { TranslationDictionary } from './types';

export const PRIMARY_TRANSLATIONS: Record<'en' | 'es' | 'fr' | 'de' | 'pt', TranslationDictionary> = {
  en: {
    langCode: 'en',
    dir: 'ltr',
    seo: {
      title: 'MapCue — Aesthetic Route, Zone & Multi-Stop Map Generator',
      description:
        'Create custom aesthetic route, scavenger hunt, and accommodation maps in seconds. Link Google Maps waypoints, pick fantasy or editorial themes, export high-res PNG, and share.',
      howToName: 'How to make a custom aesthetic route or scavenger hunt map with MapCue',
      howToDescription:
        'Design a themed illustrated route, zone, or multi-stop guide map with Google Maps reference links, PNG export, and shareable URL.',
    },
    nav: {
      builder: 'Map Builder',
      workflow: 'How It Works',
      guide: 'Cartography Guide',
      faq: 'FAQ',
      languageLabel: 'Language',
    },
    hero: {
      h1: 'Aesthetic Route, Zone & Multi-Stop Map Generator',
      subtitle:
        'Turn everyday commutes, outdoor scavenger hunts, and guest arrival guides into illustrated maps in under a minute—with Google Maps links, high-resolution PNG export, and zero server storage.',
      presetLabel: 'Quick Presets',
      presets: {
        commuteFantasy: 'Commute (Middle-Earth Style)',
        scavengerHunt: 'Scavenger Hunt / Gymkhana',
        accommodationGuide: 'Accommodation & Local Guide',
        urbanMeetup: 'Urban Zone & Meetup Spots',
      },
    },
    controls: {
      themeSection: '1. Visual Aesthetic',
      themes: {
        fantasy: { name: 'Fantasy Parchment', desc: 'Aged vellum, compass rose, hills & dashed trails' },
        editorial: { name: 'Clean Editorial', desc: 'Crisp indigo & emerald web cartography' },
        blueprint: { name: 'Blueprint Grid', desc: 'Architectural drafting lines & precision markers' },
        accommodation: { name: 'Warm Travel Guide', desc: 'Welcoming amber tones for stays & guests' },
        vintage: { name: 'Retro Vintage', desc: 'Classic expedition atlas with olive & garnet ink' },
      },
      modeSection: '2. Map Mode',
      modes: {
        route: 'Route Path',
        zone: 'Zone / Area',
        points: 'Multi-Point Guide',
      },
      detailsSection: '3. Map Details & Google Maps Reference',
      mapTitleLabel: 'Map Title',
      mapSubtitleLabel: 'Subtitle or Route Brief',
      zoneLabel: 'Zone / District Label',
      distanceLabel: 'Distance (e.g. 6.4 km)',
      durationLabel: 'Duration (e.g. 24 min)',
      googleMapsLabel: 'Google Maps Place or Reference Link',
      googleMapsPlaceholder: 'City, landmark, coordinates, or https://maps.google.com/...',
      syncBaseMapBtn: 'Sync Map Base',
      syncingBtn: 'Syncing...',
      fitBoundsBtn: 'Fit Stops',
      zoomInBtn: 'Zoom In',
      zoomOutBtn: 'Zoom Out',
      geocodeError: 'Location not found. Paste a Google Maps URL with @lat,lng or enter lat, lng coordinates.',
      openGoogleSearch: 'Open Place in Google Maps',
      openGoogleRoute: 'Open Multi-Stop Route in Google Maps',
      layersSection: '4. Canvas Information Layers',
      layers: {
        showBaseTiles: 'Show styled Google Maps base geography',
        showPath: 'Show route path / zone outline',
        showCompass: 'Show compass rose',
        showNotes: 'Show stop numbers & notes',
        showMetrics: 'Show distance & time badge',
        showLegend: 'Show map legend & scale',
      },
      stopsSection: '5. Waypoints & Stops',
      addStop: 'Add Stop',
      clickToPlaceHint: 'Select a stop and click anywhere on the map preview to reposition it.',
      placingActive: 'Click map preview to move selected stop',
      placeOnMapBtn: 'Move on Map',
      stopNameLabel: 'Stop Label',
      stopIconLabel: 'Marker Type',
      stopNoteLabel: 'Short Clue or Arrival Note',
      stopGoogleRefLabel: 'Stop Google Maps Link or Coords',
      stopGoogleRefPlaceholder: 'Google Maps URL, lat,lng, or place name',
      syncStopBtn: 'Sync Point',
      openStopInMaps: 'Open Stop in Google Maps',
      stopXLabel: 'X %',
      stopYLabel: 'Y %',
      moveUp: 'Move Up',
      moveDown: 'Move Down',
      deleteStop: 'Remove Stop',
      icons: {
        start: 'Start / Home',
        checkpoint: 'Checkpoint / Clue',
        landmark: 'Landmark / Stay',
        food: 'Coffee / Food',
        goal: 'Goal / Destination',
      },
      storageSection: '6. Local Library & JSON Backup',
      saveMapBtn: 'Save to Browser',
      savedNotice: 'Saved locally',
      exportJsonBtn: 'Export JSON',
      importJsonBtn: 'Import JSON',
      resetBtn: 'Reset Preset',
      savedLibraryTitle: 'Saved Maps in Browser',
      noSavedMaps: 'No saved maps yet. Save your active map to keep quick local drafts.',
      loadBtn: 'Load',
      removeSavedBtn: 'Delete',
      importError: 'Invalid MapCue JSON file. Please check the structure and try again.',
    },
    preview: {
      downloadPng: 'Download Map PNG',
      printMap: 'Print Clean Sheet',
      copyLink: 'Copy Share Link',
      copiedLink: 'Share Link Copied',
      shareWhatsapp: 'Share on WhatsApp',
      stopsCountLabel: 'Stops',
      distanceMetricLabel: 'Distance',
      durationMetricLabel: 'Est. Time',
      themeMetricLabel: 'Aesthetic',
      printSummaryTitle: 'Waypoints & Route Notes',
      whatsappIntro: 'Check out this custom route map created with MapCue:',
    },
    workflow: {
      heading: 'How MapCue Connects Google Maps with Illustrated Cartography',
      subheading: 'Deterministic browser rendering without paid map tiles, API keys, or server uploads.',
      step1Title: '1. Reference on Google Maps',
      step1Desc: 'Look up landmarks or check real distances in Google Maps and link the route directly.',
      step2Title: '2. Style & Annotate Locally',
      step2Desc: 'Choose Fantasy Parchment, Editorial, Blueprint, Travel Guide, or Vintage aesthetics.',
      step3Title: '3. Export PNG, Print or Share',
      step3Desc: 'Download crisp 1200×750 PNG artwork, print cleanly, or share exact #m= state links.',
    },
    editorial: {
      heading: 'How to Make a Custom Aesthetic Route, Scavenger Hunt, or Accommodation Map',
      intro:
        'Standard navigation apps are built for turn-by-turn driving, not storytelling or guest hospitality. MapCue bridges practical wayfinding and visual cartography so anyone can build an illustrated route, zone, or multi-stop map in under a minute directly in the browser.',
      blocks: [
        {
          title: 'Designing Fantasy Commutes, Editorial Guides, and Blueprints',
          body: 'Visual style shapes how people read a journey. Use Fantasy Parchment to transform a daily train or bike commute into a Middle-Earth inspired expedition with aged paper grain, mountain ridges, and a classical compass rose. Switch to Clean Editorial for neighborhood walking tours, Architectural Blueprint for campus or festival grounds, Warm Travel Guide for boutique stays and rural cottages, or Retro Vintage for heritage trails.',
        },
        {
          title: 'Using Google Maps as Your Ground-Truth Reference',
          body: 'Before finalizing your illustrated layout, paste a Google Maps URL or place query into MapCue. With one click, you or your guests can open the exact waypoint sequence in Google Maps directions for live street-level verification while keeping your printed welcome sheet, invitation, or blog post clean, readable, and visually memorable.',
        },
        {
          title: 'Practical Use Cases: Gymkhanas, Rentals, Events, and Daily Routes',
          body: 'Event organizers use Zone and Multi-Point modes to map outdoor scavenger hunts and team gymkhanas with numbered clues at every checkpoint. Vacation rental hosts and rural guesthouses create one-page arrival maps highlighting parking, bakery stops, trailheads, and check-in gates. Because MapCue renders deterministically on an HTML5 Canvas and stores state in localStorage or the URL hash (#m=...), nothing is uploaded to external servers.',
        },
        {
          title: 'High-Resolution PNG Export, Print Layout, and Instant WhatsApp Sharing',
          body: 'Once your stops and notes are aligned, download a crisp PNG for Instagram, Notion, or guest welcome PDFs, print an uncluttered landscape itinerary via @media print, or copy the #m= share link to send through WhatsApp. Recipients open the exact same map, stops, notes, and Google Maps companion link on any device.',
        },
      ],
      disclaimerTitle: 'Transparent Client-Side & Safety Notice',
      disclaimerText:
        '100% client-side aesthetic route, zone & multi-stop map builder with Google Maps reference links, deterministic canvas rendering, PNG export, and shareable link summary. Educational and creative utility only — not a certified navigation, surveying, or emergency routing system; always verify real-world roads, safety, and access permissions. Never enter private home addresses of third parties, IDs, or passwords. All maps, waypoints, notes, and shared links run locally in your browser without a backend or AI API calls.',
    },
    faq: {
      heading: 'Frequently Asked Questions',
      items: [
        {
          question: 'Do I need a Google Maps API key or paid account to use MapCue?',
          answer:
            'No. MapCue renders your illustrated map locally on an HTML5 Canvas and generates standard outbound Google Maps search and directions links without requiring any API key or subscription.',
        },
        {
          question: 'How does the shareable link (#m=...) work without a database?',
          answer:
            'Your map theme, mode, title, metrics, active layers, Google Maps reference, and all stop coordinates and notes are encoded directly into the URL hash. Anyone opening that link reconstructs the exact map locally.',
        },
        {
          question: 'Can I reposition stops visually on the map?',
          answer:
            'Yes. Select any waypoint in the stop list—or click "Move on Map"—and click anywhere on the canvas preview to place it, or fine-tune X% and Y% coordinates numerically.',
        },
        {
          question: 'Is my route or accommodation guide stored privately?',
          answer:
            'Yes. Autosave and saved map drafts stay strictly in your own browser localStorage. For privacy and safety, avoid typing private residential addresses of third parties or sensitive personal identifiers.',
        },
      ],
    },
    affiliate: {
      heading: 'Field, Route & Print Gear Ideas',
      disclosure:
        'Affiliate disclosure: As an Amazon Associate (tag: bastelar-21), we may earn a small commission from qualifying purchases at no extra cost to you.',
      viewOnAmazon: 'Browse on Amazon',
      items: [
        {
          title: 'Orienteering Compasses & Headlamps',
          desc: 'Practical navigation tools for outdoor gymkhanas, scout trails, and evening walks.',
          query: 'brujula orientacion linterna frontal senderismo',
        },
        {
          title: 'Field Notebooks & Travel Journals',
          desc: 'Weather-resistant pocket journals for sketching waypoints, clues, and trip notes.',
          query: 'cuaderno viaje libreta campo bolsillo',
        },
        {
          title: 'Poster Frames for Printed Maps',
          desc: 'Clean oak and matte black frames to display exported PNG fantasy or city maps.',
          query: 'marco laminas A3 A4 madera mapa',
        },
        {
          title: 'USB-C Power Banks & Phone Mounts',
          desc: 'Keep mobile maps running smoothly on bike commutes and full-day excursions.',
          query: 'bateria externa usb c soporte movil bicicleta',
        },
      ],
    },
    consent: {
      title: 'Cookie & Privacy Preferences',
      message:
        'MapCue keeps your maps in local browser storage and uses Google AdSense cookies to support the free tool. You can accept all cookies or keep essential local storage only.',
      acceptAll: 'Accept All',
      essentialOnly: 'Essential Only',
      learnMore: 'Cookie Policy',
    },
    footer: {
      tagline: 'Deterministic illustrated route, zone & multi-stop map builder.',
      copyright: '© 2026 MapCue (mapcue.bastelar.com). All rights reserved.',
      cookiePrefs: 'Cookie Preferences',
      links: {
        about: 'About',
        privacy: 'Privacy Policy',
        cookies: 'Cookies Policy',
        legal: 'Legal Notice',
        contact: 'Contact',
      },
    },
    legalPages: {
      about: {
        title: 'About MapCue',
        paragraphs: [
          'MapCue (https://mapcue.bastelar.com) is a 100% client-side web utility built for commuters, event organizers, teachers, and accommodation hosts who want to turn routes, zones, and multi-stop itineraries into crisp illustrated maps.',
          'All rendering takes place locally in your browser using deterministic HTML5 Canvas drawing routines paired with standard outbound Google Maps reference links.',
        ],
      },
      privacy: {
        title: 'Privacy Policy',
        paragraphs: [
          'MapCue does not operate user accounts, backend databases, or server-side tracking of your map designs. Maps you create are stored only in your browser localStorage or encoded inside URL hashes (#m=...) that you choose to share.',
          'Advertising and Third-Party Vendors (Google AdSense / DoubleClick): Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website or other websites. Google’s use of advertising cookies enables it and its partners to serve ads to you based on your visit to MapCue and/or other sites on the Internet.',
          'You may opt out of personalized advertising by visiting Google Ads Settings (https://adssettings.google.com) or aboutads.info. When you click outbound Google Maps or Amazon affiliate links, those external services apply their own privacy policies.',
        ],
      },
      cookies: {
        title: 'Cookies Policy',
        paragraphs: [
          'Essential Local Storage: MapCue uses browser localStorage strictly to remember your preferred language, cookie consent choice, and locally saved map drafts.',
          'Advertising Cookies: If you accept all cookies, Google AdSense (ca-pub-4319665628083464) and DoubleClick may store cookies to measure ad performance and display relevant ads without affecting layout stability.',
          'You can update your preference anytime from the Cookie Preferences button in the footer or clear site data in your browser settings.',
        ],
      },
      legal: {
        title: 'Legal Notice',
        paragraphs: [
          'Domain & Publisher: MapCue is published at https://mapcue.bastelar.com as a free informational and creative cartography tool.',
          'Accuracy Disclaimer: Maps generated by MapCue are stylized visual summaries for creative, educational, event, and hospitality guidance. They are not certified navigational, topographic, or emergency routing instruments. Users must verify real-world conditions, road closures, and property permissions independently.',
        ],
      },
      contact: {
        title: 'Contact',
        paragraphs: [
          'For bug reports, accessibility feedback, translation suggestions, or legal inquiries regarding MapCue (mapcue.bastelar.com), please reach out via email at contact@bastelar.com.',
          'Please do not send sensitive personal documents, passwords, or private residential addresses of third parties.',
        ],
      },
    },
    closeLabel: 'Close',
    canvasStrings: {
      legendTitle: 'LEGEND',
      scaleLabel: 'APPROX. SCALE',
      northLabel: 'N',
    },
  },

  es: {
    langCode: 'es',
    dir: 'ltr',
    seo: {
      title: 'MapCue — Creador de Mapas Ilustrados de Rutas, Zonas y Paradas',
      description:
        'Crea mapas estéticos de trayectos, gincanas y guías de alojamiento en segundos. Enlaza Google Maps, elige estilo fantasía o editorial, descarga PNG y comparte.',
      howToName: 'Cómo crear un mapa ilustrado de trayecto, gincana o alojamiento con MapCue',
      howToDescription:
        'Diseña un mapa temático a partir de una ruta, zona o secuencia de puntos con enlaces a Google Maps, exportación PNG y enlace compartible.',
    },
    nav: {
      builder: 'Creador',
      workflow: 'Cómo Funciona',
      guide: 'Guía Editorial',
      faq: 'Preguntas',
      languageLabel: 'Idioma',
    },
    hero: {
      h1: 'Generador de Mapas Estéticos de Rutas, Zonas y Puntos',
      subtitle:
        'Convierte tu trayecto diario al trabajo, una gincana al aire libre o la guía de llegada de tu alojamiento en un mapa ilustrado en menos de un minuto, con enlace directo a Google Maps y descarga PNG sin servidores.',
      presetLabel: 'Preajustes rápidos',
      presets: {
        commuteFantasy: 'Trayecto al Trabajo (Estilo Fantasía)',
        scavengerHunt: 'Gincana / Búsqueda del Tesoro',
        accommodationGuide: 'Guía de Alojamiento y Entorno',
        urbanMeetup: 'Zona Urbana y Puntos de Encuentro',
      },
    },
    controls: {
      themeSection: '1. Estética Visual del Mapa',
      themes: {
        fantasy: { name: 'Pergamino Fantasía', desc: 'Estilo épico con rosa de los vientos, colinas y senderos' },
        editorial: { name: 'Editorial Moderno', desc: 'Cartografía web nítida en índigo y esmeralda' },
        blueprint: { name: 'Plano Arquitectónico', desc: 'Cuadrícula técnica Blueprint con cotas y precisión' },
        accommodation: { name: 'Guía de Alojamiento', desc: 'Tonos cálidos ámbar ideales para huéspedes' },
        vintage: { name: 'Cartografía Vintage', desc: 'Atlas clásico de exploración en papel antiguo' },
      },
      modeSection: '2. Tipo de Mapa',
      modes: {
        route: 'Trayecto / Ruta',
        zone: 'Zona / Área',
        points: 'Multipunto / Guía',
      },
      detailsSection: '3. Datos del Mapa y Enlace a Google Maps',
      mapTitleLabel: 'Título del Mapa',
      mapSubtitleLabel: 'Subtítulo o Resumen',
      zoneLabel: 'Etiqueta de Zona o Comarca',
      distanceLabel: 'Distancia (ej. 6,4 km)',
      durationLabel: 'Tiempo est. (ej. 24 min)',
      googleMapsLabel: 'Búsqueda o Enlace de Google Maps',
      googleMapsPlaceholder: 'Ciudad, punto de interés o https://maps.google.com/...',
      syncBaseMapBtn: 'Sincronizar Mapa Base',
      syncingBtn: 'Buscando...',
      fitBoundsBtn: 'Encuadrar Puntos',
      zoomInBtn: 'Acercar',
      zoomOutBtn: 'Alejar',
      geocodeError: 'No se hallaron coordenadas. Pega una URL de Google Maps con @lat,lng o escribe lat, lng.',
      openGoogleSearch: 'Abrir Lugar en Google Maps',
      openGoogleRoute: 'Abrir Ruta Multipunto en Google Maps',
      layersSection: '4. Capas Visibles en el Lienzo',
      layers: {
        showBaseTiles: 'Mostrar mapa base real estilizado',
        showPath: 'Mostrar trazado de ruta o perímetro de zona',
        showCompass: 'Mostrar rosa de los vientos',
        showNotes: 'Mostrar números de parada y notas',
        showMetrics: 'Mostrar insignia de distancia y tiempo',
        showLegend: 'Mostrar leyenda y escala',
      },
      stopsSection: '5. Puntos y Paradas (Waypoints)',
      addStop: 'Añadir Punto',
      clickToPlaceHint: 'Selecciona una parada y haz clic en cualquier zona del mapa para situarla.',
      placingActive: 'Haz clic en el lienzo para ubicar el punto activo',
      placeOnMapBtn: 'Ubicar en Mapa',
      stopNameLabel: 'Nombre del Punto',
      stopIconLabel: 'Icono / Tipo',
      stopNoteLabel: 'Pista de Gincana o Nota de Llegada',
      stopGoogleRefLabel: 'Enlace Google Maps o Coordenadas del Punto',
      stopGoogleRefPlaceholder: 'URL de Google Maps, lat,lng o lugar',
      syncStopBtn: 'Ubicar Punto',
      openStopInMaps: 'Ver Punto en Google Maps',
      stopXLabel: 'X %',
      stopYLabel: 'Y %',
      moveUp: 'Subir',
      moveDown: 'Bajar',
      deleteStop: 'Eliminar',
      icons: {
        start: 'Inicio / Casa',
        checkpoint: 'Pista / Control',
        landmark: 'Lugar / Alojamiento',
        food: 'Café / Parada',
        goal: 'Meta / Trabajo',
      },
      storageSection: '6. Guardado Local y Copia JSON',
      saveMapBtn: 'Guardar en Navegador',
      savedNotice: 'Guardado localmente',
      exportJsonBtn: 'Exportar JSON',
      importJsonBtn: 'Importar JSON',
      resetBtn: 'Restablecer Preajuste',
      savedLibraryTitle: 'Mapas Guardados en el Navegador',
      noSavedMaps: 'Aún no hay mapas guardados. Guarda el mapa actual para recuperarlo rápido.',
      loadBtn: 'Cargar',
      removeSavedBtn: 'Borrar',
      importError: 'El archivo JSON no es válido para MapCue. Revisa su formato e inténtalo de nuevo.',
    },
    preview: {
      downloadPng: 'Descargar Mapa PNG',
      printMap: 'Imprimir Limpio',
      copyLink: 'Copiar Enlace',
      copiedLink: 'Enlace Copiado',
      shareWhatsapp: 'Compartir por WhatsApp',
      stopsCountLabel: 'Paradas',
      distanceMetricLabel: 'Distancia',
      durationMetricLabel: 'Tiempo est.',
      themeMetricLabel: 'Estética',
      printSummaryTitle: 'Listado de Puntos y Notas de Ruta',
      whatsappIntro: 'Te comparto este mapa de ruta creado con MapCue:',
    },
    workflow: {
      heading: 'Cómo Une MapCue Google Maps con la Cartografía Ilustrada',
      subheading: 'Renderizado determinista 100 % en tu navegador, sin APIs de pago ni registro.',
      step1Title: '1. Referencia en Google Maps',
      step1Desc: 'Consulta coordenadas o lugares reales en Google Maps y enlaza la ruta al instante.',
      step2Title: '2. Estiliza y Añade Notas',
      step2Desc: 'Elige entre pergamino fantasía, editorial, plano blueprint, guía de viaje o vintage.',
      step3Title: '3. Descarga PNG o Comparte',
      step3Desc: 'Exporta un PNG nítido, imprime sin anuncios o envía el enlace exacto (#m=...) por WhatsApp.',
    },
    editorial: {
      heading: 'Cómo Crear un Mapa Temático de Trayecto, Gincana o Alojamiento con Google Maps',
      intro:
        'Las aplicaciones convencionales de GPS están pensadas para conducir, no para contar una historia ni dar la bienvenida a tus invitados. MapCue combina referencias directas a Google Maps con un motor determinista en HTML5 Canvas para diseñar mapas visuales en menos de un minuto.',
      blocks: [
        {
          title: 'Estilos Temáticos: Pergamino de Fantasía, Editorial, Plano y Guía Rural',
          body: 'La estética define cómo se recuerda un recorrido. Con el estilo Pergamino Fantasía puedes transformar tu trayecto diario en un mapa inspirado en la Tierra Media con colinas, rosa de los vientos y senderos punteados. Para webs de casas rurales y apartamentos turísticos, Guía de Alojamiento ofrece tonos cálidos ideales para señalar el parking, la panadería y el acceso. También dispones de Editorial Moderno, Plano Arquitectónico Blueprint y Cartografía Vintage.',
        },
        {
          title: 'Google Maps como Base de Referencia sin Iframes Pesados',
          body: 'Introduce el nombre de una zona o pega un enlace de Google Maps como referencia. Con un clic podrás abrir la búsqueda exacta o las indicaciones multipunto directamente en google.com/maps usando tus paradas, evitando claves API de pago y manteniendo tu lámina visual limpia y ligera.',
        },
        {
          title: 'Casos de Uso Reales: Gincanas, Turismo, Eventos y Rutas Diarias',
          body: 'Usa el modo Zona para delimitar un parque o barrio en pruebas de orientación y gincanas, añadiendo pistas numeradas en cada estación. Los anfitriones de alojamientos crean mapas de bienvenida imprimibles con puntos clave del entorno, y quienes van en bici o transporte público diseñan cartografías motivadoras de su camino diario.',
        },
        {
          title: 'Exportación PNG, Impresión Limpia y Enlaces Exactos por WhatsApp',
          body: 'Descarga el mapa en PNG de alta resolución para insertarlo en tu web, dosier de bienvenida o redes sociales. También puedes imprimir una hoja limpia sin menús ni anuncios (@media print) o enviar el enlace codificado (#m=...) por WhatsApp para que cualquier persona abra el mismo mapa al instante.',
        },
      ],
      disclaimerTitle: 'Aviso Transparente de Privacidad y Uso Orientativo',
      disclaimerText:
        '100% client-side aesthetic route, zone & multi-stop map builder with Google Maps reference links, deterministic canvas rendering, PNG export, and shareable link summary. Educational and creative utility only — not a certified navigation, surveying, or emergency routing system; always verify real-world roads, safety, and access permissions. Never enter private home addresses of third parties, IDs, or passwords. All maps, waypoints, notes, and shared links run locally in your browser without a backend or AI API calls.',
    },
    faq: {
      heading: 'Preguntas Frecuentes',
      items: [
        {
          question: '¿Necesito una clave API de Google Maps o pagar suscripciones?',
          answer:
            'No. MapCue genera los gráficos en tu propio navegador mediante Canvas y abre enlaces estándar de Google Maps para consultar el recorrido real sin costes ni claves.',
        },
        {
          question: '¿Cómo funciona el enlace compartible (#m=...) sin servidor?',
          answer:
            'Toda la configuración del mapa (estética, modo, título, métricas, capas y paradas) se comprime en el fragmento #m= de la URL, de modo que quien lo abra verá exactamente el mismo mapa sin pasar por bases de datos.',
        },
        {
          question: '¿Puedo mover los puntos directamente haciendo clic en el mapa?',
          answer:
            'Sí. Pulsa el botón de ubicar en una parada o selecciónala y haz clic en cualquier punto del lienzo para reubicarla al instante, o ajusta sus porcentajes X e Y.',
        },
        {
          question: '¿Es seguro usarlo para eventos o webs de alojamientos?',
          answer:
            'Sí, siempre que utilices referencias públicas o puntos de encuentro generales. Evita introducir direcciones postales privadas de terceros o datos personales sensibles.',
        },
      ],
    },
    affiliate: {
      heading: 'Equipamiento Útil para Rutas, Gincanas y Láminas',
      disclosure:
        'Aviso de afiliación: Como Afiliado de Amazon (etiqueta bastelar-21), podemos obtener ingresos por compras adscritas sin coste adicional para ti.',
      viewOnAmazon: 'Ver en Amazon',
      items: [
        {
          title: 'Brújulas de Orientación y Linternas Frontales',
          desc: 'Material práctico para gincanas nocturnas, rutas de senderismo y juegos al aire libre.',
          query: 'brujula orientacion linterna frontal senderismo',
        },
        {
          title: 'Cuadernos de Viaje y Libretas de Campo',
          desc: 'Libretas resistentes para anotar pistas, bocetos de rutas y recomendaciones locales.',
          query: 'cuaderno viaje libreta campo bolsillo',
        },
        {
          title: 'Marcos para Imprimir Mapas Decorativos',
          desc: 'Marcos en madera o negro mate para colgar tus mapas exportados en PNG.',
          query: 'marco laminas A3 A4 madera mapa',
        },
        {
          title: 'Baterías Externas USB-C y Soportes de Móvil',
          desc: 'Autonomía extra para consultar Google Maps durante excursiones y trayectos en bici.',
          query: 'bateria externa usb c soporte movil bicicleta',
        },
      ],
    },
    consent: {
      title: 'Preferencias de Cookies y Privacidad',
      message:
        'MapCue guarda tus mapas localmente en el navegador y utiliza cookies de Google AdSense para mantener la herramienta gratuita. Puedes aceptar todas o usar solo almacenamiento esencial.',
      acceptAll: 'Aceptar Todas',
      essentialOnly: 'Solo Esenciales',
      learnMore: 'Política de Cookies',
    },
    footer: {
      tagline: 'Generador determinista de mapas ilustrados de rutas, zonas y paradas.',
      copyright: '© 2026 MapCue (mapcue.bastelar.com). Todos los derechos reservados.',
      cookiePrefs: 'Preferencias de Cookies',
      links: {
        about: 'Acerca de',
        privacy: 'Privacidad',
        cookies: 'Cookies',
        legal: 'Aviso Legal',
        contact: 'Contacto',
      },
    },
    legalPages: {
      about: {
        title: 'Acerca de MapCue',
        paragraphs: [
          'MapCue (https://mapcue.bastelar.com) es una aplicación web 100 % client-side diseñada para crear mapas ilustrados de trayectos, gincanas, eventos y guías para alojamientos en menos de un minuto.',
          'Todo el procesamiento y la generación de imágenes PNG ocurren localmente en tu navegador sin enviar datos a servidores externos.',
        ],
      },
      privacy: {
        title: 'Política de Privacidad',
        paragraphs: [
          'MapCue no solicita registro ni almacena tus mapas en servidores propios. Los borradores guardados permanecen exclusivamente en el almacenamiento local (localStorage) de tu dispositivo o en los enlaces compartidos (#m=...) que decidas enviar.',
          'Publicidad y terceros (Google AdSense / DoubleClick): Proveedores externos, incluido Google, utilizan cookies para mostrar anuncios basados en visitas anteriores a este u otros sitios web. El uso de cookies de publicidad permite a Google y sus socios ofrecer anuncios relevantes.',
          'Puedes inhabilitar la publicidad personalizada en la Configuración de Anuncios de Google (https://adssettings.google.com). Los enlaces salientes a Google Maps y Amazon se rigen por sus propias políticas de privacidad.',
        ],
      },
      cookies: {
        title: 'Política de Cookies',
        paragraphs: [
          'Almacenamiento esencial: Utilizamos localStorage para recordar tu idioma, tus mapas guardados y tu preferencia de consentimiento.',
          'Cookies publicitarias: Si aceptas todas las cookies, Google AdSense (ca-pub-4319665628083464) y DoubleClick pueden utilizar cookies publicitarias en espacios reservados sin desplazamiento de diseño (CLS).',
          'Puedes cambiar tu elección en cualquier momento desde el enlace de Preferencias de Cookies en el pie de página.',
        ],
      },
      legal: {
        title: 'Aviso Legal',
        paragraphs: [
          'Titular y dominio oficial: MapCue opera en https://mapcue.bastelar.com como utilidad creativa y divulgativa gratuita.',
          'Exención de responsabilidad: Los mapas generados tienen carácter meramente orientativo y decorativo. No sustituyen a sistemas oficiales de navegación, señalización vial ni servicios de emergencia.',
        ],
      },
      contact: {
        title: 'Contacto',
        paragraphs: [
          'Para sugerencias, correcciones de traducción o consultas legales sobre MapCue (mapcue.bastelar.com), puedes escribir a contact@bastelar.com.',
          'No envíes contraseñas, documentos de identidad ni direcciones privadas de terceras personas.',
        ],
      },
    },
    closeLabel: 'Cerrar',
    canvasStrings: {
      legendTitle: 'LEYENDA',
      scaleLabel: 'ESCALA APROX.',
      northLabel: 'N',
    },
  },

  fr: {
    langCode: 'fr',
    dir: 'ltr',
    seo: {
      title: 'MapCue — Générateur de Cartes Esthétiques de Trajets et Chasses au Trésor',
      description:
        'Créez des cartes illustrées d’itinéraires, chasses au trésor et guides d’hébergement. Liens Google Maps, thèmes fantaisie ou éditorial, export PNG et partage.',
      howToName: 'Comment créer une carte esthétique de trajet ou de chasse au trésor',
      howToDescription:
        'Transformez une zone, un itinéraire ou une liste d’étapes en carte illustrée avec liens Google Maps et export PNG.',
    },
    nav: {
      builder: 'Créateur',
      workflow: 'Fonctionnement',
      guide: 'Guide',
      faq: 'FAQ',
      languageLabel: 'Langue',
    },
    hero: {
      h1: 'Générateur de Cartes Esthétiques de Trajets, Zones et Étapes',
      subtitle:
        'Transformez votre trajet quotidien, une chasse au trésor ou le guide d’accueil d’un gîte en carte illustrée en moins d’une minute, avec liens Google Maps et export PNG local.',
      presetLabel: 'Modèles rapides',
      presets: {
        commuteFantasy: 'Trajet Quotidien (Style Fantaisie)',
        scavengerHunt: 'Chasse au Trésor / Jeu de Piste',
        accommodationGuide: 'Guide d’Hébergement & Quartier',
        urbanMeetup: 'Zone Urbaine & Points de Rendez-vous',
      },
    },
    controls: {
      themeSection: '1. Esthétique Visuelle',
      themes: {
        fantasy: { name: 'Parchemin Fantaisie', desc: 'Parchemin ancien, rose des vents et collines' },
        editorial: { name: 'Éditorial Moderne', desc: 'Cartographie claire en indigo et émeraude' },
        blueprint: { name: 'Plan Blueprint', desc: 'Grille technique d’architecture et repères nets' },
        accommodation: { name: 'Guide Voyage & Gîte', desc: 'Tons ambrés chaleureux pour vos hôtes' },
        vintage: { name: 'Cartographie Vintage', desc: 'Atlas d’expédition classique aux teintes olive' },
      },
      modeSection: '2. Mode de Carte',
      modes: {
        route: 'Itinéraire',
        zone: 'Zone / Périmètre',
        points: 'Guide Multi-Points',
      },
      detailsSection: '3. Détails & Référence Google Maps',
      mapTitleLabel: 'Titre de la Carte',
      mapSubtitleLabel: 'Sous-titre ou Résumé',
      zoneLabel: 'Nom de la Zone',
      distanceLabel: 'Distance (ex. 6,4 km)',
      durationLabel: 'Durée (ex. 24 min)',
      googleMapsLabel: 'Lieu ou Lien Google Maps',
      googleMapsPlaceholder: 'Ville, lieu ou https://maps.google.com/...',
      syncBaseMapBtn: 'Synchroniser le Fond',
      syncingBtn: 'Recherche...',
      fitBoundsBtn: 'Ajuster la Vue',
      zoomInBtn: 'Zoom +',
      zoomOutBtn: 'Zoom -',
      geocodeError: 'Lieu introuvable. Collez un lien Google Maps avec @lat,lng ou saisissez lat, lng.',
      openGoogleSearch: 'Ouvrir le lieu dans Google Maps',
      openGoogleRoute: 'Ouvrir l’itinéraire dans Google Maps',
      layersSection: '4. Calques sur le Canevas',
      layers: {
        showBaseTiles: 'Afficher la carte de base stylisée',
        showPath: 'Afficher le tracé ou la zone',
        showCompass: 'Afficher la rose des vents',
        showNotes: 'Afficher numéros et notes d’étape',
        showMetrics: 'Afficher distance et durée',
        showLegend: 'Afficher la légende et l’échelle',
      },
      stopsSection: '5. Étapes & Points Clés',
      addStop: 'Ajouter une Étape',
      clickToPlaceHint: 'Sélectionnez une étape puis cliquez sur l’aperçu pour la positionner.',
      placingActive: 'Cliquez sur la carte pour placer l’étape active',
      placeOnMapBtn: 'Placer sur la Carte',
      stopNameLabel: 'Nom du Point',
      stopIconLabel: 'Type de Marqueur',
      stopNoteLabel: 'Indice ou Note d’Arrivée',
      stopGoogleRefLabel: 'Lien Google Maps ou Coordonnées',
      stopGoogleRefPlaceholder: 'URL Google Maps, lat,lng ou lieu',
      syncStopBtn: 'Synchroniser',
      openStopInMaps: 'Voir dans Google Maps',
      stopXLabel: 'X %',
      stopYLabel: 'Y %',
      moveUp: 'Monter',
      moveDown: 'Descendre',
      deleteStop: 'Supprimer',
      icons: {
        start: 'Départ / Maison',
        checkpoint: 'Indice / Étape',
        landmark: 'Lieu / Hébergement',
        food: 'Café / Pause',
        goal: 'Arrivée / Bureau',
      },
      storageSection: '6. Sauvegarde Locale & JSON',
      saveMapBtn: 'Enregistrer',
      savedNotice: 'Enregistré localement',
      exportJsonBtn: 'Exporter JSON',
      importJsonBtn: 'Importer JSON',
      resetBtn: 'Réinitialiser',
      savedLibraryTitle: 'Cartes Enregistrées',
      noSavedMaps: 'Aucune carte enregistrée. Sauvegardez votre carte pour y accéder rapidement.',
      loadBtn: 'Charger',
      removeSavedBtn: 'Effacer',
      importError: 'Fichier JSON invalide pour MapCue.',
    },
    preview: {
      downloadPng: 'Télécharger PNG',
      printMap: 'Imprimer',
      copyLink: 'Copier le Lien',
      copiedLink: 'Lien Copié',
      shareWhatsapp: 'Partager sur WhatsApp',
      stopsCountLabel: 'Étapes',
      distanceMetricLabel: 'Distance',
      durationMetricLabel: 'Durée est.',
      themeMetricLabel: 'Style',
      printSummaryTitle: 'Étapes et Notes d’Itinéraire',
      whatsappIntro: 'Voici une carte d’itinéraire créée avec MapCue :',
    },
    workflow: {
      heading: 'Comment MapCue Relie Google Maps et Cartographie Illustrée',
      subheading: 'Rendu déterministe 100 % côté client sans clé API ni serveur.',
      step1Title: '1. Référence Google Maps',
      step1Desc: 'Vérifiez vos points sur Google Maps et associez un lien direct d’itinéraire.',
      step2Title: '2. Style & Annotations',
      step2Desc: 'Choisissez entre Parchemin Fantaisie, Éditorial, Blueprint, Guide ou Vintage.',
      step3Title: '3. Export PNG & Partage',
      step3Desc: 'Téléchargez un PNG haute résolution, imprimez ou partagez le lien exact (#m=...).',
    },
    editorial: {
      heading: 'Créer une Carte Esthétique de Trajet, Jeu de Piste ou Guide d’Accueil',
      intro:
        'Les applications GPS classiques privilégient la conduite au détriment du récit visuel. MapCue vous permet de concevoir en quelques clics des cartes illustrées claires et mémorables directement dans votre navigateur.',
      blocks: [
        {
          title: 'Cinq Styles Cartographiques pour Chaque Projet',
          body: 'Adoptez le style Parchemin Fantaisie pour transformer un trajet vélo ou train en quête épique, Éditorial Moderne pour une balade urbaine lisible, Blueprint pour un plan de festival, Guide Voyage pour accueillir des voyageurs en gîte ou Retro Vintage pour un parcours patrimonial.',
        },
        {
          title: 'Liens Directs Google Maps Sans Clé API',
          body: 'Collez une recherche ou une URL Google Maps pour garder un repère réel. D’un clic, vos participants ou locataires ouvrent l’itinéraire réel multi-étapes dans Google Maps tout en profitant de votre carte illustrée.',
        },
        {
          title: 'Idéal pour Chasses au Trésor, Locations et Événements',
          body: 'Le mode Zone encadre un parc ou un quartier pour les jeux de piste, tandis que le mode Multi-Points détaille parkings, boulangeries et points de rendez-vous. Aucune donnée n’est envoyée à un serveur.',
        },
        {
          title: 'Export PNG Haute Définition, Impression et WhatsApp',
          body: 'Téléchargez votre carte en PNG, imprimez une fiche épurée via @media print ou partagez l’état exact par lien (#m=...) sur WhatsApp.',
        },
      ],
      disclaimerTitle: 'Mention de Confidentialité et d’Usage Indicatif',
      disclaimerText:
        '100% client-side aesthetic route, zone & multi-stop map builder with Google Maps reference links, deterministic canvas rendering, PNG export, and shareable link summary. Educational and creative utility only — not a certified navigation, surveying, or emergency routing system; always verify real-world roads, safety, and access permissions. Never enter private home addresses of third parties, IDs, or passwords. All maps, waypoints, notes, and shared links run locally in your browser without a backend or AI API calls.',
    },
    faq: {
      heading: 'Questions Fréquentes',
      items: [
        {
          question: 'Faut-il une clé API Google Maps ?',
          answer:
            'Non. Le rendu est effectué localement sur Canvas HTML5 et les boutons ouvrent simplement les liens standards Google Maps.',
        },
        {
          question: 'Comment fonctionne le lien de partage (#m=...) ?',
          answer:
            'Toutes les données de la carte sont encodées dans le hash de l’URL sans base de données externe.',
        },
        {
          question: 'Puis-je déplacer les points sur la carte ?',
          answer:
            'Oui, cliquez sur « Placer sur la Carte » puis cliquez directement sur le canevas ou ajustez X % et Y %.',
        },
        {
          question: 'Mes cartes sont-elles privées ?',
          answer:
            'Oui, elles restent dans votre localStorage. Évitez toutefois de saisir des adresses privées de tiers.',
        },
      ],
    },
    affiliate: {
      heading: 'Équipement Recommandé pour Sorties & Impressions',
      disclosure:
        'Mention d’affiliation : En tant que Partenaire Amazon (tag : bastelar-21), nous percevons une commission sur les achats éligibles sans surcoût pour vous.',
      viewOnAmazon: 'Voir sur Amazon',
      items: [
        {
          title: 'Boussoles d’Orientation et Lampes Frontales',
          desc: 'Indispensables pour les jeux de piste et randonnées.',
          query: 'boussole orientation lampe frontale randonnee',
        },
        {
          title: 'Carnets de Voyage et Terrain',
          desc: 'Pour noter vos étapes, indices et croquis en extérieur.',
          query: 'carnet de voyage terrain poche',
        },
        {
          title: 'Cadres pour Cartes Imprimées',
          desc: 'Encadrez vos exports PNG en format A4 ou A3.',
          query: 'cadre photo bois A3 A4 affiche',
        },
        {
          title: 'Batteries Externes USB-C & Supports Vélo',
          desc: 'Gardez Google Maps actif lors de vos trajets.',
          query: 'batterie externe usb c support telephone velo',
        },
      ],
    },
    consent: {
      title: 'Préférences de Cookies',
      message:
        'MapCue utilise le stockage local du navigateur et Google AdSense pour rester gratuit. Acceptez tous les cookies ou limitez-vous à l’essentiel.',
      acceptAll: 'Tout Accepter',
      essentialOnly: 'Essentiels Uniquement',
      learnMore: 'Politique de Cookies',
    },
    footer: {
      tagline: 'Générateur déterministe de cartes illustrées de trajets et d’étapes.',
      copyright: '© 2026 MapCue (mapcue.bastelar.com). Tous droits réservés.',
      cookiePrefs: 'Préférences de Cookies',
      links: {
        about: 'À propos',
        privacy: 'Confidentialité',
        cookies: 'Cookies',
        legal: 'Mentions Légales',
        contact: 'Contact',
      },
    },
    legalPages: {
      about: {
        title: 'À propos de MapCue',
        paragraphs: [
          'MapCue (https://mapcue.bastelar.com) est un outil web client-side permettant de créer des cartes illustrées pour trajets, jeux de piste et hébergements.',
          'Tout fonctionne localement dans votre navigateur sans serveur ni API payante.',
        ],
      },
      privacy: {
        title: 'Politique de Confidentialité',
        paragraphs: [
          'MapCue ne collecte ni ne stocke vos cartes sur serveur. Vos brouillons restent dans localStorage ou dans vos liens partagés (#m=...).',
          'Publicité (Google AdSense / DoubleClick) : Des fournisseurs tiers, dont Google, utilisent des cookies pour diffuser des annonces selon vos visites précédentes. Vous pouvez désactiver la personnalisation via Google Ads Settings.',
        ],
      },
      cookies: {
        title: 'Politique de Cookies',
        paragraphs: [
          'Le stockage local sert à mémoriser la langue, le consentement et vos cartes sauvegardées.',
          'Si vous acceptez tous les cookies, Google AdSense (ca-pub-4319665628083464) peut utiliser des cookies publicitaires sans perturber la mise en page.',
        ],
      },
      legal: {
        title: 'Mentions Légales',
        paragraphs: [
          'Site officiel : https://mapcue.bastelar.com.',
          'Les cartes produites sont purement indicatives et créatives ; vérifiez toujours les itinéraires réels sur le terrain.',
        ],
      },
      contact: {
        title: 'Contact',
        paragraphs: [
          'Pour toute question ou remarque sur MapCue, écrivez à contact@bastelar.com.',
          'Ne transmettez jamais de données sensibles ou d’adresses privées de tiers.',
        ],
      },
    },
    closeLabel: 'Fermer',
    canvasStrings: {
      legendTitle: 'LÉGENDE',
      scaleLabel: 'ÉCHELLE APPROX.',
      northLabel: 'N',
    },
  },

  de: {
    langCode: 'de',
    dir: 'ltr',
    seo: {
      title: 'MapCue — Generator für Ästhetische Routen-, Zonen- & Stop-Karten',
      description:
        'Erstelle illustrierte Routen-, Schnitzeljagd- und Unterkunftskarten im Browser. Google Maps-Links, Fantasy- & Editorial-Stile, PNG-Export und Teilen.',
      howToName: 'Eigene ästhetische Routen- oder Schnitzeljagdkarte erstellen',
      howToDescription:
        'Verwandle Wege, Zonen und Wegpunkte in illustrierte Karten mit Google Maps-Verknüpfung und PNG-Export.',
    },
    nav: {
      builder: 'Karteneditor',
      workflow: 'Ablauf',
      guide: 'Leitfaden',
      faq: 'FAQ',
      languageLabel: 'Sprache',
    },
    hero: {
      h1: 'Ästhetischer Routen-, Zonen- & Mehrpunkt-Kartengenerator',
      subtitle:
        'Verwandle deinen Arbeitsweg, eine Schnitzeljagd oder die Anreisebeschreibung für Feriengäste in unter einer Minute in eine illustrierte Karte – inklusive Google Maps-Links und PNG-Export.',
      presetLabel: 'Schnellvorlagen',
      presets: {
        commuteFantasy: 'Arbeitsweg (Fantasy-Pergament)',
        scavengerHunt: 'Schnitzeljagd / Rallye',
        accommodationGuide: 'Unterkunft & Umgebungsguide',
        urbanMeetup: 'Stadtzone & Treffpunkte',
      },
    },
    controls: {
      themeSection: '1. Visueller Kartenstil',
      themes: {
        fantasy: { name: 'Fantasy-Pergament', desc: 'Altes Pergament, Windrose, Hügel & Pfade' },
        editorial: { name: 'Modernes Editorial', desc: 'Klare Web-Kartografie in Indigo & Smaragd' },
        blueprint: { name: 'Blueprint-Plan', desc: 'Technisches Raster mit präzisen Markierungen' },
        accommodation: { name: 'Gäste- & Reiseführer', desc: 'Warme Bernsteintöne für Gastgeber' },
        vintage: { name: 'Retro-Kartografie', desc: 'Klassischer Expeditionsatlas in Oliv & Granat' },
      },
      modeSection: '2. Kartenmodus',
      modes: {
        route: 'Routenverlauf',
        zone: 'Zone / Bereich',
        points: 'Mehrpunkt-Guide',
      },
      detailsSection: '3. Kartendaten & Google Maps-Referenz',
      mapTitleLabel: 'Kartentitel',
      mapSubtitleLabel: 'Untertitel oder Kurzinfo',
      zoneLabel: 'Zonen- / Regionsname',
      distanceLabel: 'Distanz (z. B. 6,4 km)',
      durationLabel: 'Dauer (z. B. 24 Min.)',
      googleMapsLabel: 'Google Maps Ort oder Link',
      googleMapsPlaceholder: 'Stadt, Ort oder https://maps.google.com/...',
      syncBaseMapBtn: 'Basiskarte Abgleichen',
      syncingBtn: 'Suche...',
      fitBoundsBtn: 'Punkte Einpassen',
      zoomInBtn: 'Vergrößern',
      zoomOutBtn: 'Verkleinern',
      geocodeError: 'Ort nicht gefunden. Google Maps-Link mit @lat,lng oder Koordinaten eingeben.',
      openGoogleSearch: 'Ort in Google Maps öffnen',
      openGoogleRoute: 'Route in Google Maps öffnen',
      layersSection: '4. Sichtbare Kartenebenen',
      layers: {
        showBaseTiles: 'Gestylte Basiskarte anzeigen',
        showPath: 'Routenpfad oder Zonengrenze zeigen',
        showCompass: 'Windrose anzeigen',
        showNotes: 'Stop-Nummern & Notizen zeigen',
        showMetrics: 'Distanz- & Zeitabzeichen zeigen',
        showLegend: 'Legende & Maßstab zeigen',
      },
      stopsSection: '5. Wegpunkte & Stationen',
      addStop: 'Punkt hinzufügen',
      clickToPlaceHint: 'Station wählen und auf die Kartenvorschau klicken, um sie zu verschieben.',
      placingActive: 'Auf die Karte klicken, um Station zu setzen',
      placeOnMapBtn: 'Auf Karte setzen',
      stopNameLabel: 'Stationsname',
      stopIconLabel: 'Symboltyp',
      stopNoteLabel: 'Hinweis oder Rätsel-Tipp',
      stopGoogleRefLabel: 'Google Maps-Link oder Koordinaten',
      stopGoogleRefPlaceholder: 'Google Maps-URL, Lat,Lng oder Ort',
      syncStopBtn: 'Abgleichen',
      openStopInMaps: 'In Google Maps öffnen',
      stopXLabel: 'X %',
      stopYLabel: 'Y %',
      moveUp: 'Hoch',
      moveDown: 'Runter',
      deleteStop: 'Entfernen',
      icons: {
        start: 'Start / Zuhause',
        checkpoint: 'Station / Hinweis',
        landmark: 'Wahrzeichen / Unterkunft',
        food: 'Café / Pause',
        goal: 'Ziel / Büro',
      },
      storageSection: '6. Lokale Bibliothek & JSON',
      saveMapBtn: 'Im Browser speichern',
      savedNotice: 'Lokal gespeichert',
      exportJsonBtn: 'JSON exportieren',
      importJsonBtn: 'JSON importieren',
      resetBtn: 'Zurücksetzen',
      savedLibraryTitle: 'Gespeicherte Karten',
      noSavedMaps: 'Noch keine Karten gespeichert. Speichere deinen Entwurf lokal im Browser.',
      loadBtn: 'Laden',
      removeSavedBtn: 'Löschen',
      importError: 'Ungültige MapCue-JSON-Datei.',
    },
    preview: {
      downloadPng: 'Als PNG speichern',
      printMap: 'Sauber drucken',
      copyLink: 'Link kopieren',
      copiedLink: 'Link kopiert',
      shareWhatsapp: 'Per WhatsApp teilen',
      stopsCountLabel: 'Stationen',
      distanceMetricLabel: 'Distanz',
      durationMetricLabel: 'Zeit ca.',
      themeMetricLabel: 'Stil',
      printSummaryTitle: 'Stationen & Routenhinweise',
      whatsappIntro: 'Schau dir diese mit MapCue erstellte Routenkarte an:',
    },
    workflow: {
      heading: 'So verbindet MapCue Google Maps mit illustrierter Kartografie',
      subheading: 'Deterministisches Browser-Rendering ohne API-Schlüssel oder Server.',
      step1Title: '1. Google Maps Referenz',
      step1Desc: 'Prüfe echte Orte in Google Maps und verlinke die Route direkt.',
      step2Title: '2. Stil & Notizen wählen',
      step2Desc: 'Wähle Fantasy-Pergament, Editorial, Blueprint, Reiseführer oder Vintage.',
      step3Title: '3. PNG, Druck oder Link',
      step3Desc: 'Lade hochauflösendes PNG herunter, drucke sauber oder teile den #m=-Link.',
    },
    editorial: {
      heading: 'Ästhetische Routen-, Schnitzeljagd- und Unterkunftskarten erstellen',
      intro:
        'Klassische Navigations-Apps sind auf reine Fahranweisungen ausgelegt. MapCue verbindet zuverlässige Google Maps-Referenzen mit einem lokalen HTML5-Canvas-Renderer für individuelle Karten in unter einer Minute.',
      blocks: [
        {
          title: 'Fünf Stile von Fantasy-Pergament bis Blueprint',
          body: 'Gestalte deinen Arbeitsweg als Fantasy-Karte mit Bergen und Windrose, nutze Clean Editorial für Stadtspaziergänge, Blueprint für Festivalgelände, Warm Travel Guide für Ferienwohnungen oder Retro Vintage für Wanderwege.',
        },
        {
          title: 'Direkte Google Maps-Links ohne API-Kosten',
          body: 'Hinterlege einen Suchbegriff oder Google Maps-Link. Über direkte Links öffnest du einzelne Orte oder komplette Mehrpunkt-Routen in Google Maps, während dein Handout übersichtlich bleibt.',
        },
        {
          title: 'Perfekt für Schnitzeljagden, Gastgeber und Events',
          body: 'Im Zonen-Modus markierst du Spielbereiche und Stationen samt Rätselhinweisen. Gastgeber erstellen Anreise- und Umgebungskarten mit Parkplätzen und Bäckereien – komplett lokal im Browser.',
        },
        {
          title: 'PNG-Export, Druckansicht und WhatsApp-Sharing',
          body: 'Exportiere gestochen scharfe PNG-Grafiken, drucke ohne Menüs und Werbung (@media print) oder teile deinen exakten Kartenstand via #m= per WhatsApp.',
        },
      ],
      disclaimerTitle: 'Transparenter Hinweis zu Datenschutz & Nutzung',
      disclaimerText:
        '100% client-side aesthetic route, zone & multi-stop map builder with Google Maps reference links, deterministic canvas rendering, PNG export, and shareable link summary. Educational and creative utility only — not a certified navigation, surveying, or emergency routing system; always verify real-world roads, safety, and access permissions. Never enter private home addresses of third parties, IDs, or passwords. All maps, waypoints, notes, and shared links run locally in your browser without a backend or AI API calls.',
    },
    faq: {
      heading: 'Häufige Fragen',
      items: [
        {
          question: 'Benötige ich einen Google Maps API-Schlüssel?',
          answer:
            'Nein. MapCue rendert die Karte lokal im Browser und nutzt Standard-Links zu Google Maps.',
        },
        {
          question: 'Wie funktioniert der Teil-Link (#m=...) ohne Datenbank?',
          answer:
            'Alle Kartenoptionen und Stationen werden direkt im URL-Hash gespeichert und beim Öffnen lokal wiederhergestellt.',
        },
        {
          question: 'Kann ich Punkte direkt auf der Karte verschieben?',
          answer:
            'Ja, klicke auf „Auf Karte setzen“ und dann auf die gewünschte Stelle im Vorschau-Canvas.',
        },
        {
          question: 'Werden meine Eingaben auf einem Server gespeichert?',
          answer:
            'Nein. Alles bleibt in deinem Browser-localStorage. Gib bitte dennoch keine privaten Wohnadressen Dritter ein.',
        },
      ],
    },
    affiliate: {
      heading: 'Nützliche Ausrüstung für Touren & Drucke',
      disclosure:
        'Affiliate-Hinweis: Als Amazon-Partner (Tag: bastelar-21) verdienen wir an qualifizierten Käufen ohne Mehrkosten für dich.',
      viewOnAmazon: 'Bei Amazon ansehen',
      items: [
        {
          title: 'Orientierungskompass & Stirnlampe',
          desc: 'Zuverlässige Begleiter für Schnitzeljagden und Outdoor-Routen.',
          query: 'kompass orientierung stirnlampe outdoor',
        },
        {
          title: 'Reise- & Feldnotizbücher',
          desc: 'Robuste Notizbücher für Hinweise, Skizzen und Wegbeschreibungen.',
          query: 'reisetagebuch feldnotizbuch tasche',
        },
        {
          title: 'Bilderrahmen für gedruckte Karten',
          desc: 'Hochwertige Rahmen im Format A3 oder A4 für exportierte PNG-Karten.',
          query: 'bilderrahmen holz A3 A4 poster',
        },
        {
          title: 'USB-C Powerbank & Handyhalterung',
          desc: 'Ausdauer für Navigation auf Fahrradtouren und Tagesausflügen.',
          query: 'powerbank usb c fahrrad handyhalterung',
        },
      ],
    },
    consent: {
      title: 'Cookie- & Datenschutzeinstellungen',
      message:
        'MapCue speichert Entwürfe lokal und nutzt Google AdSense Cookies, um dieses kostenlose Tool bereitzustellen.',
      acceptAll: 'Alle akzeptieren',
      essentialOnly: 'Nur notwendige',
      learnMore: 'Cookie-Richtlinie',
    },
    footer: {
      tagline: 'Deterministischer Generator für illustrierte Routen- und Stationskarten.',
      copyright: '© 2026 MapCue (mapcue.bastelar.com). Alle Rechte vorbehalten.',
      cookiePrefs: 'Cookie-Einstellungen',
      links: {
        about: 'Über uns',
        privacy: 'Datenschutz',
        cookies: 'Cookies',
        legal: 'Impressum',
        contact: 'Kontakt',
      },
    },
    legalPages: {
      about: {
        title: 'Über MapCue',
        paragraphs: [
          'MapCue (https://mapcue.bastelar.com) ist ein reines Client-Side-Tool zur Erstellung ästhetischer Routen-, Zonen- und Stationskarten.',
          'Die gesamte Darstellung erfolgt deterministisch im Browser ohne Server-Uploads.',
        ],
      },
      privacy: {
        title: 'Datenschutzerklärung',
        paragraphs: [
          'MapCue speichert keine Kartendaten auf eigenen Servern; Entwürfe verbleiben im localStorage Ihres Browsers.',
          'Werbung (Google AdSense / DoubleClick): Drittanbieter wie Google verwenden Cookies zur Anzeigenschaltung basierend auf vorherigen Besuchen. Sie können personalisierte Werbung in den Google-Anzeigeneinstellungen deaktivieren.',
        ],
      },
      cookies: {
        title: 'Cookie-Richtlinie',
        paragraphs: [
          'Essenzielle Speicherung in localStorage dient nur für Sprache, Einwilligung und lokale Kartenentwürfe.',
          'Bei Zustimmung verwendet Google AdSense (ca-pub-4319665628083464) Werbe-Cookies in reservierten Bereichen ohne Layout-Shift.',
        ],
      },
      legal: {
        title: 'Impressum & Rechtliche Hinweise',
        paragraphs: [
          'Offizielle Domain: https://mapcue.bastelar.com.',
          'Erstellte Karten dienen kreativen und orientierenden Zwecken und ersetzen keine zertifizierte Navigation.',
        ],
      },
      contact: {
        title: 'Kontakt',
        paragraphs: [
          'Bei Fragen oder Feedback zu MapCue schreiben Sie bitte an contact@bastelar.com.',
          'Bitte senden Sie keine sensiblen Ausweisdaten oder privaten Adressen Dritter.',
        ],
      },
    },
    closeLabel: 'Schließen',
    canvasStrings: {
      legendTitle: 'LEGENDE',
      scaleLabel: 'CA.-MASSSTAB',
      northLabel: 'N',
    },
  },

  pt: {
    langCode: 'pt',
    dir: 'ltr',
    seo: {
      title: 'MapCue — Gerador de Mapas Estéticos de Rotas, Zonas e Paradas',
      description:
        'Crie mapas ilustrados de trajetos, gincanas e guias de hospedagem. Links para Google Maps, temas fantasia ou editorial, exportação PNG e link compartilhável.',
      howToName: 'Como criar um mapa ilustrado de rota ou gincana no MapCue',
      howToDescription:
        'Transforme trajetos, áreas e pontos de interesse em mapas visuais com referência no Google Maps e exportação PNG.',
    },
    nav: {
      builder: 'Criador',
      workflow: 'Como Funciona',
      guide: 'Guia',
      faq: 'FAQ',
      languageLabel: 'Idioma',
    },
    hero: {
      h1: 'Gerador de Mapas Estéticos de Rotas, Zonas e Paradas',
      subtitle:
        'Transforme seu trajeto diário, uma gincana ao ar livre ou o guia de chegada da sua hospedagem em um mapa ilustrado em menos de um minuto — com links do Google Maps e PNG em alta resolução.',
      presetLabel: 'Modelos rápidos',
      presets: {
        commuteFantasy: 'Trajeto ao Trabalho (Estilo Fantasia)',
        scavengerHunt: 'Gincana / Caça ao Tesouro',
        accommodationGuide: 'Guia de Hospedagem e Entorno',
        urbanMeetup: 'Zona Urbana e Pontos de Encontro',
      },
    },
    controls: {
      themeSection: '1. Estética Visual',
      themes: {
        fantasy: { name: 'Pergaminho Fantasia', desc: 'Pergaminho épico, rosa dos ventos e colinas' },
        editorial: { name: 'Editorial Moderno', desc: 'Cartografia limpa em índigo e esmeralda' },
        blueprint: { name: 'Planta Blueprint', desc: 'Grade técnica arquitetônica com cotas' },
        accommodation: { name: 'Guia de Hospedagem', desc: 'Tons quentes âmbar para receber hóspedes' },
        vintage: { name: 'Cartografia Vintage', desc: 'Atlas clássico de exploração em papel antigo' },
      },
      modeSection: '2. Modo do Mapa',
      modes: {
        route: 'Trajeto / Rota',
        zone: 'Zona / Área',
        points: 'Guia Multiponto',
      },
      detailsSection: '3. Detalhes e Referência Google Maps',
      mapTitleLabel: 'Título do Mapa',
      mapSubtitleLabel: 'Subtítulo ou Resumo',
      zoneLabel: 'Nome da Zona / Região',
      distanceLabel: 'Distância (ex. 6,4 km)',
      durationLabel: 'Duração (ex. 24 min)',
      googleMapsLabel: 'Local ou Link do Google Maps',
      googleMapsPlaceholder: 'Cidade, ponto ou https://maps.google.com/...',
      syncBaseMapBtn: 'Sincronizar Base',
      syncingBtn: 'Buscando...',
      fitBoundsBtn: 'Ajustar Pontos',
      zoomInBtn: 'Mais Zoom',
      zoomOutBtn: 'Menos Zoom',
      geocodeError: 'Local não encontrado. Cole um link do Google Maps com @lat,lng ou digite lat, lng.',
      openGoogleSearch: 'Abrir Local no Google Maps',
      openGoogleRoute: 'Abrir Rota no Google Maps',
      layersSection: '4. Camadas do Mapa',
      layers: {
        showBaseTiles: 'Mostrar mapa base estilizado',
        showPath: 'Mostrar traçado da rota ou zona',
        showCompass: 'Mostrar rosa dos ventos',
        showNotes: 'Mostrar números e notas das paradas',
        showMetrics: 'Mostrar distância e tempo',
        showLegend: 'Mostrar legenda e escala',
      },
      stopsSection: '5. Pontos e Paradas',
      addStop: 'Adicionar Ponto',
      clickToPlaceHint: 'Selecione um ponto e clique na prévia do mapa para posicioná-lo.',
      placingActive: 'Clique no mapa para mover o ponto selecionado',
      placeOnMapBtn: 'Posicionar no Mapa',
      stopNameLabel: 'Nome do Ponto',
      stopIconLabel: 'Ícone',
      stopNoteLabel: 'Pista da Gincana ou Nota de Chegada',
      stopGoogleRefLabel: 'Link Google Maps ou Coordenadas',
      stopGoogleRefPlaceholder: 'URL Google Maps, lat,lng ou local',
      syncStopBtn: 'Sincronizar',
      openStopInMaps: 'Abrir no Google Maps',
      stopXLabel: 'X %',
      stopYLabel: 'Y %',
      moveUp: 'Subir',
      moveDown: 'Descer',
      deleteStop: 'Remover',
      icons: {
        start: 'Início / Casa',
        checkpoint: 'Pista / Controle',
        landmark: 'Ponto / Hospedagem',
        food: 'Café / Parada',
        goal: 'Destino / Trabalho',
      },
      storageSection: '6. Biblioteca Local e JSON',
      saveMapBtn: 'Salvar no Navegador',
      savedNotice: 'Salvo localmente',
      exportJsonBtn: 'Exportar JSON',
      importJsonBtn: 'Importar JSON',
      resetBtn: 'Restaurar Modelo',
      savedLibraryTitle: 'Mapas Salvos',
      noSavedMaps: 'Nenhum mapa salvo ainda. Salve seu mapa atual no navegador.',
      loadBtn: 'Carregar',
      removeSavedBtn: 'Excluir',
      importError: 'Arquivo JSON inválido para o MapCue.',
    },
    preview: {
      downloadPng: 'Baixar Mapa PNG',
      printMap: 'Imprimir Limpo',
      copyLink: 'Copiar Link',
      copiedLink: 'Link Copiado',
      shareWhatsapp: 'Compartilhar no WhatsApp',
      stopsCountLabel: 'Paradas',
      distanceMetricLabel: 'Distância',
      durationMetricLabel: 'Tempo est.',
      themeMetricLabel: 'Estilo',
      printSummaryTitle: 'Pontos e Notas do Percurso',
      whatsappIntro: 'Confira este mapa de rota criado no MapCue:',
    },
    workflow: {
      heading: 'Como o MapCue Integra Google Maps e Cartografia Ilustrada',
      subheading: 'Renderização determinística 100% no navegador, sem chaves de API.',
      step1Title: '1. Referência no Google Maps',
      step1Desc: 'Busque locais no Google Maps e crie links diretos de rota a partir das paradas.',
      step2Title: '2. Personalize a Estética',
      step2Desc: 'Escolha Pergaminho Fantasia, Editorial, Blueprint, Guia de Viagem ou Vintage.',
      step3Title: '3. Exporte PNG ou Compartilhe',
      step3Desc: 'Baixe PNG de alta resolução, imprima sem anúncios ou envie o link #m= no WhatsApp.',
    },
    editorial: {
      heading: 'Como Criar um Mapa Temático de Rota, Gincana ou Hospedagem',
      intro:
        'Aplicativos comuns de GPS focam em direção passo a passo, não em experiência visual. O MapCue combina links práticos do Google Maps com renderização local em HTML5 Canvas para criar mapas memoráveis em segundos.',
      blocks: [
        {
          title: 'Cinco Estilos Visuais para Cada Ocasião',
          body: 'Use Pergaminho Fantasia para transformar seu trajeto ao trabalho em uma jornada épica, Editorial Moderno para passeios urbanos, Planta Blueprint para mapas de eventos, Guia de Hospedagem para pousadas e casas de temporada ou Cartografia Vintage para trilhas.',
        },
        {
          title: 'Google Maps como Base sem Iframes Pesados',
          body: 'Insira um local ou link do Google Maps como referência. Com um clique você ou seus convidados abrem as direções reais no Google Maps mantendo o cartão visual leve e elegante.',
        },
        {
          title: 'Casos de Uso: Gincanas, Turismo e Boas-Vindas',
          body: 'No modo Zona, delimite parques ou bairros para gincanas com pistas numeradas. Anfitriões criam mapas de chegada destacando estacionamento, padarias e acessos, tudo processado localmente.',
        },
        {
          title: 'Download PNG, Impressão e Envio pelo WhatsApp',
          body: 'Exporte em PNG nítido, imprima uma folha limpa via @media print ou copie o link (#m=...) para enviar diretamente pelo WhatsApp.',
        },
      ],
      disclaimerTitle: 'Aviso Transparente de Uso Local e Orientativo',
      disclaimerText:
        '100% client-side aesthetic route, zone & multi-stop map builder with Google Maps reference links, deterministic canvas rendering, PNG export, and shareable link summary. Educational and creative utility only — not a certified navigation, surveying, or emergency routing system; always verify real-world roads, safety, and access permissions. Never enter private home addresses of third parties, IDs, or passwords. All maps, waypoints, notes, and shared links run locally in your browser without a backend or AI API calls.',
    },
    faq: {
      heading: 'Perguntas Frequentes',
      items: [
        {
          question: 'Preciso de chave de API do Google Maps?',
          answer:
            'Não. O mapa é desenhado localmente no Canvas e os botões abrem links padrão do Google Maps.',
        },
        {
          question: 'Como funciona o link compartilhável (#m=...) sem servidor?',
          answer:
            'Todos os dados do mapa são codificados no fragmento da URL e reconstruídos no navegador de quem abre.',
        },
        {
          question: 'Posso mover os pontos clicando no mapa?',
          answer:
            'Sim, clique em "Posicionar no Mapa" e clique em qualquer ponto da prévia ou ajuste X% e Y%.',
        },
        {
          question: 'Meus dados ficam salvos em algum servidor?',
          answer:
            'Não. Tudo fica no localStorage do seu navegador. Evite inserir endereços residenciais privados de terceiros.',
        },
      ],
    },
    affiliate: {
      heading: 'Itens Úteis para Trilhas, Gincanas e Impressão',
      disclosure:
        'Divulgação de afiliados: Como Associado da Amazon (tag: bastelar-21), podemos receber comissões por compras qualificadas sem custo extra.',
      viewOnAmazon: 'Ver na Amazon',
      items: [
        {
          title: 'Bússolas e Lanternas Frontais',
          desc: 'Equipamento prático para gincanas ao ar livre e trilhas.',
          query: 'bussola orientacao lanterna cabeca trilha',
        },
        {
          title: 'Cadernos de Viagem e Campo',
          desc: 'Para anotar pistas, rotas e dicas locais.',
          query: 'caderno viagem campo bolso',
        },
        {
          title: 'Molduras para Mapas Impressos',
          desc: 'Exiba seus mapas exportados em PNG na parede.',
          query: 'moldura madeira A3 A4 poster',
        },
        {
          title: 'Baterias USB-C e Suportes de Celular',
          desc: 'Energia garantida para usar mapas em passeios de bicicleta.',
          query: 'power bank usb c suporte celular bicicleta',
        },
      ],
    },
    consent: {
      title: 'Preferências de Cookies e Privacidade',
      message:
        'O MapCue salva mapas localmente e utiliza cookies do Google AdSense para manter o serviço gratuito.',
      acceptAll: 'Aceitar Todos',
      essentialOnly: 'Apenas Essenciais',
      learnMore: 'Política de Cookies',
    },
    footer: {
      tagline: 'Gerador determinístico de mapas ilustrados de rotas, zonas e paradas.',
      copyright: '© 2026 MapCue (mapcue.bastelar.com). Todos os direitos reservados.',
      cookiePrefs: 'Preferências de Cookies',
      links: {
        about: 'Sobre',
        privacy: 'Privacidade',
        cookies: 'Cookies',
        legal: 'Aviso Legal',
        contact: 'Contato',
      },
    },
    legalPages: {
      about: {
        title: 'Sobre o MapCue',
        paragraphs: [
          'O MapCue (https://mapcue.bastelar.com) é uma ferramenta 100% client-side para criar mapas ilustrados de trajetos, gincanas e guias de hospedagem.',
          'Toda a renderização ocorre no navegador sem envio de dados para servidores.',
        ],
      },
      privacy: {
        title: 'Política de Privacidade',
        paragraphs: [
          'Não coletamos nem armazenamos seus mapas em servidores próprios; seus rascunhos permanecem no localStorage.',
          'Publicidade (Google AdSense / DoubleClick): Terceiros, incluindo o Google, usam cookies para exibir anúncios com base em visitas anteriores. Você pode gerenciar ou desativar anúncios personalizados nas Configurações de Anúncios do Google.',
        ],
      },
      cookies: {
        title: 'Política de Cookies',
        paragraphs: [
          'O armazenamento local guarda apenas seu idioma, consentimento e rascunhos de mapas.',
          'Ao aceitar todos os cookies, o Google AdSense (ca-pub-4319665628083464) pode usar cookies publicitários em áreas reservadas sem deslocamento de layout.',
        ],
      },
      legal: {
        title: 'Aviso Legal',
        paragraphs: [
          'Domínio oficial: https://mapcue.bastelar.com.',
          'Os mapas têm caráter criativo e orientativo; verifique sempre as condições reais das vias.',
        ],
      },
      contact: {
        title: 'Contato',
        paragraphs: [
          'Para dúvidas ou sugestões sobre o MapCue, envie um e-mail para contact@bastelar.com.',
          'Nunca envie documentos confidenciais ou endereços privados de terceiros.',
        ],
      },
    },
    closeLabel: 'Fechar',
    canvasStrings: {
      legendTitle: 'LEGENDA',
      scaleLabel: 'ESCALA APROX.',
      northLabel: 'N',
    },
  },
};
