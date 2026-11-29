export const CAMPAIGN = {
  window: { en: 'December – February (12 Weeks)', es: 'Diciembre – Febrero (12 Semanas)' },
  smartGoals: {
    attendees: 200,
    merchUnits: 300,
    csrSponsors: 5,
    conversionPct: 30,
    retentionTargetPct: 65
  },
  phases: [
    {
      month: { en: 'December', es: 'Diciembre' },
      weeks: { en: 'Weeks 1–4 · Setup', es: 'Semanas 1–4 · Preparación' },
      focus: {
        en: 'Organic merch production (2–3 wk lead), municipal permits, Rancagua venue lock, and 5 local CSR sponsors.',
        es: 'Producción de merch orgánico (2–3 sem), permisos municipales, recinto en Rancagua y 5 auspiciadores locales.'
      }
    },
    {
      month: { en: 'January', es: 'Enero' },
      weeks: { en: 'Weeks 5–8 · Momentum', es: 'Semanas 5–8 · Activación' },
      focus: {
        en: 'Boutique drop, #RunFreeArt2026 art contest, 24h Merlín Charity Stream, and Rancagua Summer Bingo Night.',
        es: 'Lanzamiento de tienda, concurso #RunFreeArt2026, Stream 24h por Merlín y Bingo Comunitario en Rancagua.'
      }
    },
    {
      month: { en: 'February', es: 'Febrero' },
      weeks: { en: 'Weeks 9–12 · Conversion', es: 'Semanas 9–12 · Conversión' },
      focus: {
        en: 'Feb 1 World Galgo Day Galgo-a-thon, Ley 21.020 kids workshop, and 30% attendee-to-monthly conversion push.',
        es: 'Galgo-a-thon 1 de febrero (Día Mundial del Galgo), taller infantil Ley 21.020 y meta de 30% conversión a socios.'
      }
    }
  ],
  events: [
    {
      id: 'e1',
      cat: 'flagship',
      badgeTone: 'coral',
      date: { en: 'Feb 1 · World Galgo Day', es: '1 Feb · Día Mundial del Galgo' },
      location: { en: 'Parque Comunal · Rancagua', es: 'Parque Comunal · Rancagua' },
      title: { en: 'Closing Galgo-a-thon 2026', es: 'Gran Galgo-a-thon de Cierre 2026' },
      desc: {
        en: 'Flagship summer festival: 3K solidarity walk, sighthound adoption booths, live acoustic set, and monthly guardian sign-up lounge.',
        es: 'Festival insignia de verano: caminata solidaria 3K, stands de adopción, música en vivo y módulo de socios mensuales.'
      },
      action: 'rsvp'
    },
    {
      id: 'e2',
      cat: 'community',
      badgeTone: 'teal',
      date: { en: 'Jan 24 · 19:00 CLT', es: '24 Ene · 19:00 hrs' },
      location: { en: 'Rancagua Community Hub', es: 'Centro Comunitario Rancagua' },
      title: { en: 'Summer Community Bingo Night', es: 'Bingo Comunitario por los Galgos' },
      desc: {
        en: 'Family-friendly bingo night with local CSR prizes, veggie snacks, and QR tables linking one-time tickets to $12k Guardian plans.',
        es: 'Noche familiar de bingo con premios de aliados locales, cafetería y QR en mesas para sumarse al plan Guardián.'
      },
      action: 'rsvp'
    },
    {
      id: 'e3',
      cat: 'creative',
      badgeTone: 'acid',
      date: { en: 'Jan 5 – Feb 5 · Online', es: '5 Ene – 5 Feb · Online' },
      location: { en: '#RunFreeArt2026 · Nationwide', es: '#RunFreeArt2026 · Todo Chile' },
      title: { en: '"Run Free" Greyhound Art Contest', es: 'Concurso de Arte "Run Free"' },
      desc: {
        en: 'Submit digital art, posters, or photography celebrating rescued galgos. Winning designs enter the Fall 2026 organic tee capsule.',
        es: 'Envía ilustración, afiche o fotografía celebrando a los galgos libres. El diseño ganador entra a la cápsula Otoño 2026.'
      },
      action: 'art'
    },
    {
      id: 'e4',
      cat: 'creative',
      badgeTone: 'aqua',
      date: { en: 'Jan 17 · 24h Live', es: '17 Ene · 24h en Vivo' },
      location: { en: 'Twitch & YouTube Live', es: 'Twitch y YouTube en Vivo' },
      title: { en: '"24h for Merlín" Charity Stream', es: 'Stream Solidario "24h por Merlín"' },
      desc: {
        en: '24-hour gaming & music marathon honoring Merlín (Quilicura, 2018) with live vet milestone unlocks every $250k CLP.',
        es: 'Maratón de 24 horas de gaming y música en honor a Merlín (Quilicura, 2018) desbloqueando metas veterinarias en vivo.'
      },
      action: 'rsvp'
    },
    {
      id: 'e5',
      cat: 'flagship',
      badgeTone: 'teal',
      date: { en: 'Jan 11 · 11:00–17:00', es: '11 Ene · 11:00–17:00' },
      location: { en: 'Patio Bellavista & Park', es: 'Patio Bellavista y Parque' },
      title: { en: 'Galgos Meet-Up & Adoption Fair', es: 'Encuentro de Galgos y Feria Adopción' },
      desc: {
        en: 'Meet Coco, Gerónimo, and adopted sighthounds in person. Free Martingale fit-checks and on-site foster orientation.',
        es: 'Conoce a Coco, Gerónimo y galgos adoptados en persona. Revisión gratuita de collares Martingale y orientación de temporales.'
      },
      action: 'rsvp'
    },
    {
      id: 'e6',
      cat: 'community',
      badgeTone: 'coral',
      date: { en: 'Feb 8 · 10:30 CLT', es: '8 Feb · 10:30 hrs' },
      location: { en: 'Plaza de los Héroes · Rancagua', es: 'Plaza de los Héroes · Rancagua' },
      title: { en: 'Kids Empathy & Ley 21.020 Workshop', es: 'Taller Infantil Empatía y Ley 21.020' },
      desc: {
        en: 'Interactive storytelling teaching kids responsible pet care, microchipping, and why greyhounds belong on sofas, not dirt tracks.',
        es: 'Cuentacuentos interactivo para niñas y niños sobre tenencia responsable, microchip y respeto hacia los lebreles.'
      },
      action: 'rsvp'
    }
  ],
  pollOptions: [
    { id: 'walk', label: { en: '3K Solidarity Walk with Galgos', es: 'Caminata Solidaria 3K con Galgos' }, baseVotes: 64 },
    { id: 'bingo', label: { en: 'Rancagua Summer Bingo Night', es: 'Bingo Comunitario en Rancagua' }, baseVotes: 51 },
    { id: 'art', label: { en: '#RunFreeArt2026 Illustration Contest', es: 'Concurso de Arte #RunFreeArt2026' }, baseVotes: 38 },
    { id: 'foster', label: { en: 'Zero-Cost Foster Info Session', es: 'Charla de Hogares Temporales $0' }, baseVotes: 42 }
  ],
  baselineCsrAllies: [
    { org: "Clínica Vet O'Higgins", tier: 'Gold Galgo-a-thon Lead Sponsor', amount: 600000, region: 'Rancagua' },
    { org: 'Tostaduría Valle Central', tier: 'Silver Bingo & Merch Partner', amount: 350000, region: "O'Higgins" },
    { org: 'PetShop Galgo Amigo', tier: 'Bronze Community Ally', amount: 150000, region: 'Santiago RM' }
  ],
  baselineArtworks: [
    { id: 'art-1', artist: '@camila.ilustra', title: 'Libertad en la Cordillera', medium: 'Digital Illustration', likes: 34 },
    { id: 'art-2', artist: '@diego.rgua', title: 'Siesta de 45 MPH', medium: 'Poster / Graphic Design', likes: 27 },
    { id: 'art-3', artist: '@sofia.foto', title: 'Atardecer con Merlín', medium: 'Photography', likes: 41 }
  ],
  baselineWallNotes: [
    { author: 'Catalina M.', city: 'Rancagua', msg: { en: 'Just signed up as a monthly guardian for Bowie! Let’s hit 210 guardians!', es: '¡Me sumé como guardiana mensual por Bowie! ¡Vamos por esos 210 socios!' }, time: '2h' },
    { author: 'Javier & Nino', city: 'Viña del Mar', msg: { en: 'Nino sends big sofa hugs to every rescued galgo waiting for home.', es: 'Nino manda abrazos desde el sillón a cada galgo que espera su familia.' }, time: '5h' },
    { author: 'Matías R.', city: 'Santiago', msg: { en: 'Ordered the Run Free organic tee + Martingale for our January meet-up.', es: 'Pedimos la polera Run Free y collar Martingale para el encuentro de enero.' }, time: '1d' }
  ],
  volunteerSquads: [
    {
      id: 'foster',
      tone: 'coral',
      trackValue: 'Zero-Cost Foster Home (Rancagua / Lampa / National)',
      badge: { en: 'Urgent · Rancagua & Lampa', es: 'Urgente · Rancagua y Lampa' },
      title: { en: 'Zero-Cost Foster Homes ($0)', es: 'Red de Temporales Costo Cero' },
      desc: {
        en: 'Offer a warm indoor spot for 30–60 days while we cover 100% of food, Martingale gear, and clinic visits.',
        es: 'Ofrece un lugar seguro en interior por 30–60 días mientras cubrimos el 100% de alimento, Martingale y veterinario.'
      }
    },
    {
      id: 'content',
      tone: 'aqua',
      trackValue: 'Content & Storytelling Team (Equipo de Contenidos)',
      badge: { en: 'Remote · Nationwide', es: 'Remoto · Todo Chile' },
      title: { en: 'Content & Storytelling Squad', es: 'Equipo de Contenidos' },
      desc: {
        en: 'Write adoption profiles, edit #PongamosLaPata reels, or design campaign graphics for our 58K+ community.',
        es: 'Redacta historias de adopción, edita reels de #PongamosLaPata o diseña piezas para nuestra comunidad de 58K+.'
      }
    },
    {
      id: 'field',
      tone: 'teal',
      trackValue: 'Field Volunteer (Fairs, Bingo & Transport)',
      badge: { en: 'Summer Events · Dec–Feb', es: 'Eventos Verano · Dic–Feb' },
      title: { en: 'Field & Bingo Volunteers', es: 'Voluntariado en Terreno' },
      desc: {
        en: 'Help run Rancagua Summer Bingo, Feb 1 Galgo-a-thon booths, adoption fairs, and safe rescue transfers.',
        es: 'Apoya el Bingo de Verano en Rancagua, stands del Galgo-a-thon 1 Feb, ferias y traslados seguros.'
      }
    }
  ]
};
