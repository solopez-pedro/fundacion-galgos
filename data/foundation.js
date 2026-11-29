export const FOUNDATION = {
  name: 'Fundación Galgos Chile',
  founded: 2018,
  realStats: {
    abandonedPerYear: 500,
    severeMalnutritionPct: 40,
    fullRecoveryPct: 60,
    igFollowers: '58K+'
  },
  pillars: [
    {
      id: 'donate',
      tone: 'acid',
      badge: { en: 'Monthly Shield', es: 'Escudo Mensual' },
      title: { en: 'Donate Monthly', es: 'Dona Mensualmente' },
      summary: { en: 'For the cost of a daily coffee, fund predictable surgeries, vaccines, and food.', es: 'Por el costo de un café diario, financia cirugías, vacunas y alimentación predecible.' },
      cta: { en: 'Choose a Plan', es: 'Elegir Plan' },
      action: 'scroll:plans'
    },
    {
      id: 'adopt',
      tone: 'aqua',
      badge: { en: 'Forever Home', es: 'Hogar Definitivo' },
      title: { en: 'Adopt a Galgo', es: 'Adopta un Galgo' },
      summary: { en: 'Calm, apartment-friendly companions matched through our 4-step Ley 21.020 process.', es: 'Compañeros tranquilos ideales para departamento con seguimiento bajo Ley 21.020.' },
      cta: { en: 'Meet the Pack', es: 'Ver La Manada' },
      action: 'scroll:pack'
    },
    {
      id: 'foster',
      tone: 'coral',
      badge: { en: 'Zero-Cost Program', es: 'Costo Cero' },
      title: { en: 'Foster at $0 Cost', es: 'Hogar Temporal $0' },
      summary: { en: 'Urgent need in Rancagua & Lampa. We cover 100% of food, vet care, and Martingale gear.', es: 'Urgencia en Rancagua y Lampa. Cubrimos el 100% de alimento, veterinario y Martingale.' },
      cta: { en: 'Apply as Foster', es: 'Postular a Temporal' },
      action: 'modal:foster'
    },
    {
      id: 'alert',
      tone: 'danger',
      badge: { en: 'Urgent Protection', es: 'Protección Urgente' },
      title: { en: 'Galgo in Danger?', es: '¿Galgo en Peligro?' },
      summary: { en: 'Report abandonment or illegal racing safely and log Fiscalía RUC evidence.', es: 'Reporta abandono o carreras ilegales de forma segura y registra tu RUC en Fiscalía.' },
      cta: { en: 'Send Alert', es: 'Enviar Alerta' },
      action: 'modal:dangerAlert'
    }
  ],
  regions: [
    {
      id: 'valpo',
      short: 'Valparaíso HQ',
      name: { en: 'Valparaíso HQ — Villa Alemana', es: 'Sede Valparaíso — Villa Alemana' },
      urgent: false,
      badge: { en: 'National Hub · Est. 2018', es: 'Centro Nacional · Desde 2018' },
      rescues: '140+', fosters: 18, vets: 5, ruc: 14,
      desc: {
        en: 'Operational coordination hub linking rescues sparked by Merlín (Quilicura, 2018) with national transport corridors, clinical intake, and Ley 21.020 adoption interviews.',
        es: 'Centro de coordinación que articula la red nacida tras el rescate de Merlín (Quilicura, 2018), gestionando traslados nacionales, ingreso clínico y entrevistas de adopción.'
      }
    },
    {
      id: 'rm',
      short: 'Santiago RM · Lampa',
      name: { en: 'Santiago RM — Lampa & Bellavista', es: 'Región Metropolitana — Lampa y Bellavista' },
      urgent: true,
      badge: { en: 'High Rescue Density · Lampa', es: 'Alta Densidad de Rescates · Lampa' },
      rescues: '195+', fosters: 26, vets: 8, ruc: 21,
      desc: {
        en: 'Concentrates urgent rural rescues in Lampa alongside urban adoption fairs (Patio Bellavista) and Congressional anti-racing advocacy (#PongamosLaPata).',
        es: 'Concentra rescates rurales urgentes en Lampa junto a ferias urbanas de adopción (Patio Bellavista) e incidencia legislativa contra carreras ilegales (#PongamosLaPata).'
      }
    },
    {
      id: 'ohiggins',
      short: "O'Higgins · Rancagua",
      name: { en: "O'Higgins — Rancagua Summer Hub", es: "O'Higgins — Hub Verano Rancagua" },
      urgent: true,
      badge: { en: 'Urgent Fosters Needed · Summer Hub', es: 'Urgen Temporales · Hub de Verano' },
      rescues: '88+', fosters: 14, vets: 4, ruc: 11,
      desc: {
        en: 'Critical demand for zero-cost foster homes in Rancagua and launchpad for the Dec–Feb Summer Campaign (Community Bingo, merch pop-ups, and Feb 1 Galgo-a-thon).',
        es: 'Demanda crítica de hogares temporales costo cero en Rancagua y sede de la Campaña de Verano Dic–Feb (Bingo Comunitario, tienda presencial y Galgo-a-thon 1 de febrero).'
      }
    },
    {
      id: 'maule',
      short: 'Maule Corridor',
      name: { en: 'Maule — Track Rescue Corridor', es: 'Región del Maule — Corredor de Rescate' },
      urgent: true,
      badge: { en: 'Priority Rural Rescues', es: 'Rescates Rurales Prioritarios' },
      rescues: '112+', fosters: 9, vets: 3, ruc: 19,
      desc: {
        en: 'High-priority corridor for greyhounds discarded after illegal dirt-track racing. Monthly subscriptions fund rapid transport and emergency trauma care.',
        es: 'Corredor prioritario de rescate frente a abandono en canódromos rurales. Las suscripciones mensuales financian traslados de urgencia y cirugías.'
      }
    },
    {
      id: 'biobio',
      short: 'Biobío & South',
      name: { en: 'Biobío & Southern Network', es: 'Biobío y Red Sur' },
      urgent: false,
      badge: { en: 'Expanding Network', es: 'Red en Expansión' },
      rescues: '74+', fosters: 11, vets: 3, ruc: 9,
      desc: {
        en: 'Growing network of rural foster homes, municipal empathy workshops, and partner clinics specialized in sighthound anesthesia.',
        es: 'Red creciente de hogares temporales rurales, talleres municipales de tenencia responsable y clínicas aliadas en anestesia de lebreles.'
      }
    }
  ],
  anatomyHotspots: [
    {
      num: 1,
      title: { en: 'Narrow Head & Muscular Neck — Anti-Slip Martingale Required', es: 'Cabeza Angosta y Cuello Fuerte — Collar Martingale Obligatorio' },
      body: {
        en: 'A greyhound’s head is narrower than its neck, so standard collars slip right off if startled. Martingale collars gently tighten without choking and are mandatory under our Ley 21.020 adoption contract.',
        es: 'La cabeza del galgo es más angosta que su cuello, por lo que los collares comunes se salen al asustarse. El collar Martingale se ajusta suavemente sin ahogar y es obligatorio al adoptar.'
      },
      ctaLabel: { en: 'Shop Anti-Slip Martingale →', es: 'Ver Collar Martingale →' },
      ctaHref: '#shop'
    },
    {
      num: 2,
      title: { en: 'Thin Ears & Low Fat — Thermal Knit Snood', es: 'Orejas Delgadas y Poca Grasa — Cuello Térmico (Snood)' },
      body: {
        en: 'With virtually zero insulating fat on their ears and neck, cold Chilean mornings drop their temperature quickly. Soft knit snoods keep delicate ears warm during walks.',
        es: 'Al casi no tener grasa subcutánea en orejas y cuello, pierden calor muy rápido en mañanas frías. Un snood tejido protege sus orejas en cada paseo.'
      },
      ctaLabel: { en: 'Shop Knit Snoods →', es: 'Ver Snoods Térmicos →' },
      ctaHref: '#shop'
    },
    {
      num: 3,
      title: { en: 'Deep Barrel Chest (~4% Body Fat) — Tailored Fleece Coat', es: 'Pecho Profundo (~4% Grasa Corporal) — Abrigo Anatómico' },
      body: {
        en: 'Standard dog coats fit poorly across a sighthound’s deep ribcage and tucked waist. Contoured polar fleece coats prevent post-walk chills and muscle stiffness.',
        es: 'Los abrigos comunes no calzan en su tórax profundo y cintura estrecha. Los abrigos de polar diseñados para galgos evitan frío y contracturas.'
      },
      ctaLabel: { en: 'Try "Dress Your Galgo" Studio →', es: 'Probar Estudio "Viste a tu Galgo" →' },
      ctaHref: '#shop'
    },
    {
      num: 4,
      title: { en: 'Track-Worn Paws — Gentle Urban Decompression', es: 'Almohadillas Sensibles — Descompresión Urbana Gradual' },
      body: {
        en: 'Rescued racing galgos frequently arrive with cracked pads or corns from hard tracks. Soft indoor bedding and calm 20-minute walks rebuild confidence rapidly.',
        es: 'Muchos galgos llegan con almohadillas heridas por pistas de tierra dura. Camas blandas en interior y paseos tranquilos de 20 minutos recuperan su confianza.'
      },
      ctaLabel: { en: 'Sponsor a Recovering Galgo →', es: 'Apadrinar un Galgo en Rehab →' },
      ctaHref: '#pack'
    },
    {
      num: 5,
      title: { en: 'Unique Blood Chemistry — Sighthound Anesthesia Protocol', es: 'Química Sanguínea Única — Protocolo de Anestesia Especial' },
      body: {
        en: 'Greyhounds naturally carry a higher hematocrit (50–65%) and process certain barbiturates slowly. Our partner clinics follow sighthound-safe propofol/isoflurane protocols.',
        es: 'Los galgos tienen hematocrito basal más alto (50–65%) y metabolizan lento ciertos barbitúricos. Nuestras clínicas aliadas usan protocolos seguros con propofol e isoflurano.'
      },
      ctaLabel: { en: 'See Clinical Baseline in Simulator →', es: 'Ver Línea Base Clínica en Simulador →' },
      ctaHref: '#impact'
    }
  ],
  packDogs: [
    {
      id: 'coco',
      name: 'Coco (Lampa, RM)',
      age: { en: '3 yrs · Male', es: '3 años · Macho' },
      location: 'Lampa, RM',
      category: 'adoption',
      status: { en: 'For Adoption', es: 'En Adopción' },
      badgeTone: 'aqua',
      goal: 150000, pct: 68,
      story: {
        en: 'Gentle male currently in a Lampa foster home. Calm indoors and ready to bond with a loving apartment or house family.',
        es: 'Macho dócil actualmente en hogar temporal en Lampa. Muy tranquilo en interior y listo para su familia definitiva.'
      }
    },
    {
      id: 'geronimo',
      name: 'Gerónimo (Maipú, RM)',
      age: { en: '4 yrs · Male', es: '4 años · Macho' },
      location: 'Maipú, RM',
      category: 'adoption',
      status: { en: 'For Adoption', es: 'En Adopción' },
      badgeTone: 'aqua',
      goal: 140000, pct: 76,
      story: {
        en: 'Affectionate dark-coat galgo in Maipú who already masters calm leash walks and sleeps 17 hours a day on the sofa.',
        es: 'Cariñoso galgo negro en Maipú que pasea impecable con correa y duerme 17 horas diarias en el sillón.'
      }
    },
    {
      id: 'luna',
      name: 'Luna (Maule)',
      age: { en: '3 yrs · Female', es: '3 años · Hembra' },
      location: 'Maule',
      category: 'rehab',
      status: { en: 'Vet Rehab', es: 'Rehab. Vet' },
      badgeTone: 'coral',
      goal: 180000, pct: 74,
      story: {
        en: 'Rescued from a rural track with severe malnutrition and a hind-leg injury. Monthly guardians fund her full 60-day recovery.',
        es: 'Rescatada de pista rural con desnutrición y lesión trasera. Los guardianes mensuales financian sus 60 días de rehabilitación.'
      }
    },
    {
      id: 'bowie',
      name: "Bowie (Rancagua, O'Higgins)",
      age: { en: '2 yrs · Male', es: '2 años · Macho' },
      location: "Rancagua, O'Higgins",
      category: 'foster',
      status: { en: 'Foster Needed', es: 'Urge Temporal' },
      badgeTone: 'danger',
      goal: 120000, pct: 85,
      story: {
        en: 'Playful young brindle sprinter near Rancagua needing an urgent $0 foster home while completing vaccinations.',
        es: 'Joven atigrado rescatado cerca de Rancagua que necesita un hogar temporal costo cero mientras termina sus vacunas.'
      }
    },
    {
      id: 'merlin2',
      name: 'Merlín II (Villa Alemana)',
      age: { en: '7 yrs · Senior Male', es: '7 años · Macho Senior' },
      location: 'Villa Alemana',
      category: 'adoption',
      status: { en: 'For Adoption', es: 'En Adopción' },
      badgeTone: 'aqua',
      goal: 130000, pct: 91,
      story: {
        en: 'Calm sugar-faced senior who loves sunny carpets and slow morning walks. Ideal first-time apartment greyhound.',
        es: 'Noble galgo senior de hocico canoso que ama el sol y paseos pausados. Ideal para primer adoptante en departamento.'
      }
    },
    {
      id: 'nube',
      name: 'Nube (Curicó, Maule)',
      age: { en: '2.5 yrs · Female', es: '2,5 años · Hembra' },
      location: 'Curicó, Maule',
      category: 'rehab',
      status: { en: 'Vet Rehab', es: 'Rehab. Vet' },
      badgeTone: 'coral',
      goal: 165000, pct: 58,
      story: {
        en: 'Rescued with anemia and paw lacerations near Curicó. Receiving iron-rich nutrition and weekly sighthound clinic care.',
        es: 'Rescatada con anemia y heridas en almohadillas cerca de Curicó. Recibe nutrición clínica y controles semanales.'
      }
    }
  ],
  testimonials: [
    { dog: 'Nino', adopter: 'Javier', year: 2019, tag: { en: 'Prosthetic Rehab', es: 'Rehab. con Prótesis' }, note: { en: 'Rescued greyhound thriving with a custom prosthetic limb—proof that consistent medical care changes everything.', es: 'Galgo rescatado que volvió a caminar feliz con prótesis a medida gracias a tratamiento constante.' } },
    { dog: 'Bob', adopter: 'Macarena Ciudad', year: 2019, tag: { en: 'Foster → Forever', es: 'Temporal → Adopción' }, note: { en: 'Afghan sighthound rescued at 9 months after two abandonments; his foster home became his permanent family.', es: 'Galgo afgano rescatado a los 9 meses tras dos abandonos; su hogar temporal se volvió su familia definitiva.' } },
    { dog: 'Brad', adopter: 'Matías', year: 2020, tag: { en: 'Bottle-Fed Rescue', es: 'Rescate Recién Nacido' }, note: { en: 'Raised with round-the-clock care since he was just 5 days old into a confident, joyful companion.', es: 'Criado a mamadera desde los 5 días de vida hasta convertirse en un compañero sano y feliz.' } },
    { dog: 'Calcetín & Chalupa', adopter: 'Rafaella', year: 2021, tag: { en: 'Senior Adoption', es: 'Adopción Senior' }, note: { en: 'Adopted together as seniors—showing that older sighthounds are the coziest companions imaginable.', es: 'Adoptados juntos en su etapa senior, demostrando lo cariñosos y tranquilos que son los galgos mayores.' } },
    { dog: 'Cindy', adopter: 'Alexandra', year: 2022, tag: { en: 'Second Chance', es: 'Segunda Oportunidad' }, note: { en: 'Decompressed from track anxiety into an affectionate, calm family member within weeks.', es: 'Dejó atrás el miedo de la pista para convertirse en una integrante dulce y serena en pocas semanas.' } },
    { dog: 'Emi', adopter: 'Natalia', year: 2023, tag: { en: 'Apartment Life', es: 'Vida en Depto' }, note: { en: 'Thriving in an urban apartment with daily calm strolls and endless naps under warm blankets.', es: 'Feliz en departamento con paseos tranquilos y largas siestas bajo frazadas calentitas.' } },
    { dog: 'Gala', adopter: 'Cindy', year: 2019, tag: { en: 'Foster Fail Love', es: 'De Temporal a Hogar' }, note: { en: 'Arrived as a temporary foster and stole her family’s heart in the very first week.', es: 'Llegó como hogar temporal y conquistó a su familia definitiva en la primera semana.' } },
    { dog: 'Iker (ex Fermín)', adopter: 'Luis', year: 2020, tag: { en: 'Full Recovery', es: 'Recuperación Total' }, note: { en: 'Overcame severe track stress through patient decompression and calm neighborhood walks.', es: 'Superó el estrés post-pista gracias a descompresión paciente y paseos tranquilos.' } },
    { dog: 'Negrita', adopter: 'Macarena', year: 2019, tag: { en: 'Beloved Companion', es: 'Compañera Inseparable' }, note: { en: 'Sleek dark-coat galga who proves rescued racing sighthounds are the gentlest family dogs.', es: 'Galga negra que demuestra que los lebreles rescatados son los compañeros más nobles.' } }
  ],
  adoptionJourney: [
    {
      step: '01',
      title: { en: 'Online Match Form', es: 'Formulario de Vinculación' },
      desc: { en: 'Tell us your daily routine, home layout, and whether you live with kids or cats.', es: 'Cuéntanos tu rutina, tipo de vivienda y si convives con niños o gatos.' }
    },
    {
      step: '02',
      title: { en: 'Family Video Interview', es: 'Entrevista Familiar' },
      desc: { en: 'Our Valparaíso & RM coordinators match your energy with the right sighthound personality.', es: 'Nuestros coordinadores emparejan tu ritmo de vida con el galgo ideal.' }
    },
    {
      step: '03',
      title: { en: 'Martingale & Ley 21.020', es: 'Martingale y Ley 21.020' },
      desc: { en: 'Anti-slip collar fit-check, microchip transfer, and indoor cozy bed setup.', es: 'Prueba de collar Martingale anti-escape, traspaso de microchip y cama interior.' }
    },
    {
      step: '04',
      title: { en: 'Forever Couch Support', es: 'Seguimiento Continuo' },
      desc: { en: 'Post-adoption vet & behavior guidance through your galgo’s first 60 days home.', es: 'Acompañamiento veterinario y conductual durante los primeros 60 días.' }
    }
  ]
};
