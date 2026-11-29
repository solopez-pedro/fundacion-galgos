export const INSTITUTIONAL = {
  origin: {
    eyebrow: { en: 'Our Origin · Quilicura, 2018', es: 'Nuestro Origen · Quilicura, 2018' },
    title: { en: 'It All Started With Merlín', es: 'Todo Comenzó Con Merlín' },
    body: {
      en: 'In 2018, Merlín was rescued in Quilicura, Santiago with severe malnutrition and a 3-month medical prognosis. Instead of giving up, citizen volunteers fought for his recovery—turning one dog’s survival into Chile’s national movement against illegal greyhound racing (#PongamosLaPata).',
      es: 'En 2018, Merlín fue rescatado en Quilicura con desnutrición extrema y un pronóstico de solo 3 meses de vida. La movilización ciudadana logró sacarlo adelante y dio origen a la red nacional contra las carreras ilegales de galgos (#PongamosLaPata).'
    },
    highlights: [
      { stat: '2018', label: { en: 'Founded after Merlín’s rescue', es: 'Fundada tras el rescate de Merlín' } },
      { stat: '500+', label: { en: 'Galgos abandoned yearly in Chile', es: 'Galgos abandonados al año en Chile' } },
      { stat: 'Ley 21.020', label: { en: 'Active legal & Fiscalía RUC defense', es: 'Defensa legal activa con RUC en Fiscalía' } }
    ]
  },
  rucSteps: [
    {
      step: '01',
      title: { en: 'Document Safely', es: 'Registra con Seguridad' },
      desc: {
        en: 'Never confront abusers. Record clear video/photos, exact comuna, street reference, and date from a safe distance.',
        es: 'Nunca enfrentes a agresores. Graba fotos o videos nítidos, comuna exacta, dirección de referencia y fecha desde distancia segura.'
      }
    },
    {
      step: '02',
      title: { en: 'File with Carabineros or PDI', es: 'Denuncia en Carabineros o PDI' },
      desc: {
        en: 'Present your evidence at the nearest Comisaría or PDI BIDEMA citing animal cruelty / abandonment under Ley 21.020.',
        es: 'Presenta los antecedentes en la Comisaría más cercana o PDI BIDEMA invocando maltrato o abandono bajo la Ley 21.020.'
      }
    },
    {
      step: '03',
      title: { en: 'Obtain Your Fiscalía RUC', es: 'Obtén tu Número RUC' },
      desc: {
        en: 'Request the official Rol Único de Causa (RUC) receipt. Without a RUC, prosecutors cannot track or escalate the case.',
        es: 'Solicita el comprobante oficial con el Rol Único de Causa (RUC). Sin RUC la Fiscalía no puede dar seguimiento formal.'
      }
    },
    {
      step: '04',
      title: { en: 'Share With Our Legal Team', es: 'Compártelo con Nuestro Equipo' },
      desc: {
        en: 'Register the RUC in our confidential alert portal so our legal & rescue coordinators can assist with veterinary reports.',
        es: 'Registra el RUC en nuestro portal confidencial de alertas para apoyar con informes veterinarios y seguimiento.'
      }
    }
  ],
  documents: [
    {
      id: 'd1', cat: 'care',
      title: { en: 'Adoption Contract Summary (Ley 21.020)', es: 'Resumen Contrato de Adopción (Ley 21.020)' },
      summary: { en: '4-step home interview, mandatory Martingale collar, microchip registration, and indoor sleep requirement.', es: 'Entrevista en 4 pasos, uso obligatorio de collar Martingale, microchip y compromiso de vida en interior.' },
      content: {
        en: 'FUNDACIÓN GALGOS CHILE — ADOPTION CONTRACT SUMMARY (LEY 21.020)\n\n1. Mandatory Equipment: Adopters agree to walk the greyhound exclusively with an anti-slip Martingale collar and fixed leash.\n2. Living Environment: Sighthounds have ~4% body fat and must sleep indoors with soft bedding.\n3. Legal Registration: Microchip transfer in Registro Nacional de Mascotas within 15 days.\n4. Veterinary Care: Annual vaccines, sighthound-safe anesthesia protocol (propofol/isoflurane), and zero racing or hunting.',
        es: 'FUNDACIÓN GALGOS CHILE — RESUMEN CONTRATO DE ADOPCIÓN (LEY 21.020)\n\n1. Equipamiento Obligatorio: Paseos exclusivos con collar Martingale anti-escape y correa fija.\n2. Vida en Interior: Por su bajo porcentaje de grasa (~4%), el galgo debe dormir dentro del hogar.\n3. Registro Legal: Inscripción de microchip en el Registro Nacional de Mascotas en máximo 15 días.\n4. Salud Veterinaria: Vacunas al día, protocolo seguro de anestesia (propofol/isoflurano) y prohibición total de carreras o caza.'
      }
    },
    {
      id: 'd2', cat: 'care',
      title: { en: 'Zero-Cost Foster Home Protocol', es: 'Protocolo Hogar Temporal Costo Cero' },
      summary: { en: 'How Fundación Galgos Chile covers 100% of food, vet appointments, and transport while you provide a sofa.', es: 'Cómo la Fundación cubre el 100% de alimento, veterinario y traslados mientras tú ofreces un espacio seguro.' },
      content: {
        en: 'ZERO-COST FOSTER PROGRAM (HOGAR TEMPORAL COSTO CERO)\n\n• Cost to Foster Family: $0 CLP.\n• Covered by Monthly Guardians: High-protein food, antiparasitics, clinic visits, Martingale collar, and thermal coat.\n• Priority Zones: Rancagua (O’Higgins) & Lampa (RM).\n• Commitment: Typically 30–60 days during decompression until permanent adoption match.',
        es: 'PROGRAMA HOGAR TEMPORAL COSTO CERO\n\n• Costo para la familia temporal: $0 CLP.\n• Cubierto por Guardianes Mensuales: Alimento premium, antiparasitarios, controles veterinarios, collar Martingale y abrigo.\n• Zonas Prioritarias: Rancagua (O’Higgins) y Lampa (RM).\n• Duración estimada: 30 a 60 días de descompresión hasta concretar la adopción definitiva.'
      }
    },
    {
      id: 'd3', cat: 'legal',
      title: { en: 'Fiscalía RUC Abuse Reporting Guide', es: 'Guía de Denuncia y RUC en Fiscalía' },
      summary: { en: 'Step-by-step legal checklist to file cruelty or illegal track racing reports under Chilean law.', es: 'Lista de verificación legal paso a paso para denunciar maltrato o carreras ilegales ante Carabineros/PDI.' },
      content: {
        en: 'FISCALÍA RUC REPORTING PROTOCOL (CHILE)\n\n1. Gather georeferenced photos/video safely.\n2. File formal complaint at Carabineros (133) or PDI BIDEMA citing Art. 291 bis Código Penal & Ley 21.020.\n3. Demand your RUC (Rol Único de Causa) number on paper.\n4. Log the RUC via our Galgo in Danger modal so partner vets can certify injuries.',
        es: 'PROTOCOLO DE DENUNCIA Y RUC EN FISCALÍA (CHILE)\n\n1. Reúne fotos/videos con fecha y ubicación sin exponerte.\n2. Denuncia formalmente en Carabineros o PDI BIDEMA invocando Art. 291 bis del Código Penal y Ley 21.020.\n3. Exige tu comprobante con número RUC (Rol Único de Causa).\n4. Ingresa el RUC en nuestra alerta confidencial para coordinar peritaje veterinario.'
      }
    },
    {
      id: 'd4', cat: 'legal',
      title: { en: 'Congressional Dossier (#PongamosLaPata)', es: 'Dossier Legislativo (#PongamosLaPata)' },
      summary: { en: 'Evidence summary supporting the nationwide ban on greyhound racing tracks and rural abandonment.', es: 'Síntesis de evidencia que respalda la prohibición nacional de carreras de galgos en Chile.' },
      content: {
        en: 'LEGISLATIVE BRIEF — #PONGAMOSLAPATA\n\n• Scale: 500+ greyhounds abandoned each year once their racing speed declines.\n• Clinical Reality: Over 40% arrive with severe malnutrition, untreated fractures, or stimulant exposure.\n• Policy Goal: Complete statutory prohibition of dog racing with enforceable municipal fines and rescue funding.',
        es: 'INFORME LEGISLATIVO — #PONGAMOSLAPATA\n\n• Magnitud: Más de 500 galgos abandonados cada año cuando baja su rendimiento en pista.\n• Realidad Clínica: Más del 40% ingresa con desnutrición severa, fracturas sin tratar o daño por estimulantes.\n• Meta: Prohibición legal definitiva de las carreras de perros con fiscalización municipal efectiva.'
      }
    },
    {
      id: 'd5', cat: 'care',
      title: { en: 'Sighthound Veterinary & Anesthesia Manual', es: 'Manual Veterinario y Anestesia de Galgos' },
      summary: { en: 'Clinical reference card for hematocrit ranges (50–65%) and safe sighthound anesthesia.', es: 'Ficha clínica de referencia sobre hematocrito basal (50–65%) y protocolos seguros de anestesia.' },
      content: {
        en: 'SIGHTHOUND CLINICAL REFERENCE CARD\n\n• Normal Hematocrit (PCV): 50–65% (higher than other breeds).\n• Anesthesia Safety: Avoid thiopental / slow-metabolized barbiturates; prefer propofol induction + isoflurane/sevoflurane maintenance.\n• Thermoregulation: Actively warm patient during surgery due to ~4% body fat.\n• Post-Op Bleeding: Monitor for delayed fibrinolysis; aminocaproic acid protocol available at partner clinics.',
        es: 'FICHA CLÍNICA DE REFERENCIA PARA GALGOS\n\n• Hematocrito Normal (PCV): 50–65% (más alto que otras razas).\n• Seguridad Anestésica: Evitar tiopental/barbitúricos de eliminación lenta; preferir propofol + isoflurano/sevoflurano.\n• Termorregulación: Mantener abrigo térmico activo en pabellón (~4% grasa corporal).\n• Post-Operatorio: Vigilar sangrado tardío por fibrinólisis; protocolo con ácido aminocaproico en clínicas aliadas.'
      }
    },
    {
      id: 'd6', cat: 'transparency',
      title: { en: 'Annual Open-Book Financial Ledger', es: 'Balance Transparente a Libro Abierto' },
      summary: { en: 'Monthly CLP cost structure: 45% Vet ($1.102.500 baseline), 28% Food/Fosters, 15% Legal, 12% Ops.', es: 'Estructura mensual en CLP: 45% Vet ($1.102.500 base), 28% Alimento/Temp., 15% Legal y 12% Operación.' },
      content: {
        en: 'OPEN-BOOK FINANCIAL ALLOCATION MODEL\n\n• Full-Coverage Monthly Care Target: $2.450.000 CLP / month.\n• 45% Veterinary & Rehabilitation ($1.102.500 CLP baseline): Surgeries, x-rays, bloodwork, vaccines.\n• 28% Food & Zero-Cost Fosters ($686.000 CLP): High-protein kibble, Martingales, winter coats.\n• 15% Legal RUC & Outreach ($367.500 CLP): Complaint filings, workshops, transport.\n• 12% Digital Retention & Merch Ops ($294.000 CLP): Recurring payment processing & transparent reporting.',
        es: 'MODELO FINANCIERO A LIBRO ABIERTO\n\n• Presupuesto Mensual Cobertura Total: $2.450.000 CLP / mes.\n• 45% Veterinaria y Rehabilitación ($1.102.500 CLP base): Cirugías, radiografías, exámenes y vacunas.\n• 28% Alimento y Temporales $0 ($686.000 CLP): Alimento alto en proteína, collares y abrigos.\n• 15% Legal RUC y Difusión ($367.500 CLP): Seguimiento legal, talleres y traslados.\n• 12% Retención Digital y Merch ($294.000 CLP): Pasarelas recurrentes y reportabilidad abierta.'
      }
    }
  ],
  faqs: [
    {
      q: { en: 'Can a rescued greyhound live happily in an apartment?', es: '¿Puede un galgo rescatado vivir feliz en un departamento?' },
      a: {
        en: 'Yes! Despite reaching 45 mph on a track, greyhounds are famously known as "45 mph couch potatoes." They sleep 16–18 hours a day and only need two calm 20-minute leash walks daily.',
        es: '¡Sí! Aunque en pista alcanzan gran velocidad, en casa duermen entre 16 y 18 horas al día. Con dos paseos tranquilos de 20 minutos diarios se adaptan perfecto a departamentos.'
      }
    },
    {
      q: { en: 'Why is an anti-slip Martingale collar mandatory?', es: '¿Por qué es obligatorio el collar Martingale anti-escape?' },
      a: {
        en: 'A sighthound’s head is narrower than its muscular neck, allowing regular buckle collars to slide off if startled. A Martingale tightens gently to prevent escape without choking.',
        es: 'La cabeza del galgo es más angosta que su cuello, por lo que los collares tradicionales se salen ante un susto. El Martingale se ajusta suavemente sin ahogar ni lastimar.'
      }
    },
    {
      q: { en: 'What does Zero-Cost Foster Care (Hogar Temporal Costo Cero) cover?', es: '¿Qué cubre exactamente el Hogar Temporal Costo Cero?' },
      a: {
        en: 'Fundación Galgos Chile covers 100% of high-protein food, antiparasitics, veterinary clinic visits, Martingale gear, and thermal coats. You simply offer a safe indoor space for 30–60 days.',
        es: 'La Fundación cubre el 100% de alimento, antiparasitarios, controles veterinarios, collar Martingale y abrigo. Tú solo brindas cariño y un espacio seguro en interior por 30 a 60 días.'
      }
    },
    {
      q: { en: 'Which monthly plans unlock the 15% Boutique discount?', es: '¿Qué planes mensuales desbloquean el 15% OFF en la Tienda?' },
      a: {
        en: 'Galgo Guardian ($12.000 CLP/mo) and Pack Protector ($25.000 CLP/mo) automatically activate 15% OFF across all Galgo Gear and Run Free tees. Galgo Friend ($5k) and One-Time gifts do not include the store perk.',
        es: 'Los planes Guardián Galgo ($12.000 CLP/mes) y Protector de Manada ($25.000 CLP/mes) activan automáticamente el 15% OFF en toda la tienda. Amigo Galgo ($5k) y aportes únicos no incluyen este beneficio.'
      }
    },
    {
      q: { en: 'Can I pause or cancel my monthly shield anytime?', es: '¿Puedo pausar o cancelar mi escudo mensual cuando quiera?' },
      a: {
        en: 'Absolutely—zero lock-in contracts. You receive quarterly open-book CLP reports showing exactly how funds cover our $1.102.500 CLP/mo veterinary baseline.',
        es: 'Totalmente, sin amarres ni permanencia mínima. Además recibes reportes trimestrales a libro abierto detallando cómo tu aporte sostiene la línea base veterinaria de $1.102.500 CLP/mes.'
      }
    },
    {
      q: { en: 'How do I report a greyhound in danger or illegal racing?', es: '¿Cómo denuncio un galgo en peligro o carreras ilegales?' },
      a: {
        en: 'Stay safe, gather clear photos/video with location, file a formal report at Carabineros or PDI BIDEMA under Ley 21.020 to obtain a Fiscalía RUC number, and log it in our confidential alert portal.',
        es: 'Sin exponerte, reúne fotos o videos con dirección exacta, denuncia en Carabineros o PDI BIDEMA bajo Ley 21.020 para obtener tu número RUC en Fiscalía, y regístralo en nuestra alerta confidencial.'
      }
    }
  ],
  timeline: [
    { year: '2018', title: { en: 'Merlín’s Rescue in Quilicura', es: 'Rescate de Merlín en Quilicura' }, desc: { en: 'Given a 3-month prognosis, Merlín’s survival sparks Fundación Galgos Chile.', es: 'Con pronóstico de 3 meses, la lucha por Merlín da origen a la Fundación.' } },
    { year: '2019', title: { en: '#PongamosLaPata National Movement', es: 'Campaña Nacional #PongamosLaPata' }, desc: { en: 'Public figures and citizens rally nationwide to push legislation banning dog racing.', es: 'Figuras públicas y ciudadanía impulsan el proyecto para prohibir carreras de galgos.' } },
    { year: '2021–23', title: { en: 'Multi-Region Rescue & Senior Adoptions', es: 'Red Multirregional y Adopciones Senior' }, desc: { en: 'Expanded partner clinics across Valparaíso, RM, O’Higgins & Maule with 9+ documented milestone adoptions.', es: 'Expansión clínica en Valparaíso, RM, O’Higgins y Maule con adopciones senior y prótesis.' } },
    { year: '2026', title: { en: 'Monthly Shield & Rancagua Summer Hub', es: 'Escudo Mensual y Hub Verano Rancagua' }, desc: { en: 'Launching recurring subscriptions (35% → 65% retention) to fund 100% of our $1.102.500 CLP/mo vet baseline.', es: 'Lanzamiento de suscripciones recurrentes (35% → 65% retención) para cubrir el 100% de la línea base veterinaria.' } }
  ],
  vetClinics: [
    { city: 'Villa Alemana · Valparaíso', name: 'Clínica Lebrel Pacífico', specialty: { en: 'Propofol/Isoflurane Anesthesia · Trauma', es: 'Anestesia Propofol/Isoflurano · Trauma' }, badge: '24/7' },
    { city: 'Lampa / Santiago · RM', name: 'Hospital Vet Zona Norte', specialty: { en: 'Orthopedic Rehab · Bloodwork (PCV 50–65%)', es: 'Rehab. Ortopédica · Hematología Galgo' }, badge: 'Partner' },
    { city: "Rancagua · O'Higgins", name: "Centro Clínico O'Higgins", specialty: { en: 'Summer Hub Intake · Microchip & Vaccines', es: 'Ingreso Hub Verano · Microchip y Vacunas' }, badge: 'Hub' },
    { city: 'Talca · Maule', name: 'Red Vet Corredor Maule', specialty: { en: 'Track Malnutrition & Emergency Intake', es: 'Desnutrición Severa y Urgencia Rural' }, badge: 'Urgent' }
  ]
};
