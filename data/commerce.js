export const COMMERCE = {
  benchmarks: {
    source: 'Fundraising Effectiveness Project (2025)',
    currentRetentionPct: 35,
    annualDonorLossPct: 65,
    targetRetentionPct: 65,
    targetConversionPct: 30,
    targetRevenueLiftPct: 50,
    baselineSubscribers: 85,
    avgTicketCLP: 12000,
    monthlyVetBaselineCLP: 1102500,
    fullCoverageBudgetCLP: 2450000
  },
  plans: [
    {
      id: 'friend',
      name: { en: 'Galgo Friend', es: 'Amigo Galgo' },
      monthlyCLP: 5000,
      onetimeCLP: 10000,
      hasStoreDiscount: false,
      tagline: { en: 'Entry shield · Preventive care', es: 'Escudo inicial · Cuidado preventivo' },
      impactShort: {
        en: 'Covers monthly antiparasitics, microchip tracking, and quarterly transparency reports.',
        es: 'Cubre antiparasitarios mensuales, registro de microchip y reportes trimestrales transparentes.'
      },
      perks: [
        { en: 'Monthly parasite & preventive care', es: 'Antiparasitarios y prevención mensual', included: true },
        { en: 'Quarterly open-book rescue reports', es: 'Reportes trimestrales a libro abierto', included: true },
        { en: 'Apple Wallet-style Digital Card', es: 'Tarjeta Digital descargable en PNG', included: true },
        { en: '15% Boutique discount (Guardian+ only)', es: '15% OFF en Tienda (desde plan Guardián)', included: false }
      ]
    },
    {
      id: 'guardian',
      name: { en: 'Galgo Guardian', es: 'Guardián Galgo' },
      monthlyCLP: 12000,
      onetimeCLP: 25000,
      featured: true,
      hasStoreDiscount: true,
      tagline: { en: 'Most Popular · 15% Boutique OFF', es: 'Más Popular · 15% OFF en Tienda' },
      impactShort: {
        en: 'Funds balanced nutrition, $0 foster supplies, and unlocks 15% OFF all Galgo Gear.',
        es: 'Financia nutrición mensual, insumos de hogar temporal $0 y desbloquea 15% OFF en la Tienda.'
      },
      perks: [
        { en: 'Full monthly high-protein sighthound diet', es: 'Alimentación mensual alta en proteína', included: true },
        { en: '15% OFF Galgo Gear & Run Free Tees', es: '15% OFF en Equipamiento y Poleras Run Free', included: true },
        { en: 'Direct updates from your sponsored galgo', es: 'Actualizaciones de tu galgo apadrinado', included: true },
        { en: 'Priority Rancagua Bingo & Galgo-a-thon entry', es: 'Prioridad en Bingo Rancagua y Galgo-a-thon', included: true }
      ]
    },
    {
      id: 'protector',
      name: { en: 'Pack Protector', es: 'Protector de Manada' },
      monthlyCLP: 25000,
      onetimeCLP: 50000,
      hasStoreDiscount: true,
      tagline: { en: 'Clinical Rehab · Feb 1 VIP Pass', es: 'Rehab. Clínica · Pase VIP 1 Feb' },
      impactShort: {
        en: 'Funds specialized sighthound anesthesia, surgeries, 15% OFF boutique, and Feb 1 VIP pass.',
        es: 'Financia cirugías y anestesia especializada, 15% OFF en Tienda y pase VIP el 1 de febrero.'
      },
      perks: [
        { en: 'Specialized sighthound surgeries & vaccines', es: 'Cirugías especializadas y vacunas', included: true },
        { en: '15% OFF Boutique + Welcome Pin Set', es: '15% OFF en Tienda + Set de Pins de regalo', included: true },
        { en: 'VIP Feb 1 World Galgo Day Galgo-a-thon pass', es: 'Pase VIP Galgo-a-thon (1 feb Día Mundial)', included: true },
        { en: 'Named dog badge on Digital Member Card', es: 'Insignia dedicada en tu Tarjeta Digital', included: true }
      ]
    }
  ],
  allocation: [
    { id: 'vet', label: { en: 'Vet & Rehab', es: 'Vet y Rehab' }, pct: 45, color: '#0B585B' },
    { id: 'foster', label: { en: 'Food & $0 Fosters', es: 'Alimento y Temp.' }, pct: 28, color: '#D9551E' },
    { id: 'legal', label: { en: 'Legal RUC & Outreach', es: 'Legal RUC y Difusión' }, pct: 15, color: '#0D9D9C' },
    { id: 'digital', label: { en: 'Retention & Merch Ops', es: 'Retención y Merch' }, pct: 12, color: '#84BD00' }
  ],
  products: [
    {
      id: 'p1', cat: 'gear', price: 14900,
      name: { en: 'Anti-Slip Martingale Collar', es: 'Collar Martingale Anti-Escape' },
      tag: { en: 'Essential', es: 'Esencial' },
      desc: { en: '4cm wide padded webbing engineered for narrow sighthound heads.', es: 'Cinta acolchada de 4 cm diseñada para cabezas angostas de galgos.' },
      sizeGuide: { en: 'Size S/M: Neck 30–38 cm (Whippet / Small Galgo) · Size L: Neck 36–46 cm (Standard Galgo).', es: 'Talla S/M: Cuello 30–38 cm (Galgo pequeño) · Talla L: Cuello 36–46 cm (Galgo estándar).' }
    },
    {
      id: 'p2', cat: 'gear', price: 24900,
      name: { en: 'Thermal Fleece Galgo Coat', es: 'Abrigo Polar Anatómico Galgo' },
      tag: { en: 'Warmth', es: 'Térmico' },
      desc: { en: 'Deep-chest contoured polar fleece with high collar for 4% body fat sighthounds.', es: 'Polar grueso con corte de pecho profundo y cuello alto para 4% grasa corporal.' },
      sizeGuide: { en: 'Back length 65–72 cm · Deep chest girth 68–78 cm · Adjustable velcro belly strap.', es: 'Largo lomo 65–72 cm · Contorno pecho 68–78 cm · Cierre ajustable en cintura.' }
    },
    {
      id: 'p3', cat: 'gear', price: 9900,
      name: { en: 'Knit Ear-Warmer Snood', es: 'Snood Tejido Calienta-Orejas' },
      tag: { en: 'Cozy', es: 'Abrigador' },
      desc: { en: 'Soft stretchy knit tube that protects fragile ears on chilly mornings.', es: 'Cuello tubular tejido suave que protege sus orejas en mañanas frías.' },
      sizeGuide: { en: 'One-size stretchy sighthound fit · Length 26 cm · Machine washable cold.', es: 'Talla única elástica para lebreles · Largo 26 cm · Lavable en agua fría.' }
    },
    {
      id: 'p4', cat: 'gear', price: 13500,
      name: { en: 'Reflective Hands-Free Leash', es: 'Correa Reflectante Manos Libres' },
      tag: { en: 'Safety', es: 'Seguridad' },
      desc: { en: 'Cross-body shock-absorbing leash with luminous trim for calm urban walks.', es: 'Correa cruzada con amortiguación y costuras reflectantes para paseos seguros.' },
      sizeGuide: { en: 'Adjustable 1.4 m to 2.2 m · Heavy-duty swivel carabiner · 2.5 cm soft-touch nylon.', es: 'Ajustable de 1,4 m a 2,2 m · Mosquetón reforzado · Nylon suave de 2,5 cm.' }
    },
    {
      id: 'p5', cat: 'apparel', price: 16900,
      name: { en: '"Run Free" Organic Tee', es: 'Polera Orgánica "Run Free"' },
      tag: { en: 'Bestseller', es: 'Más Vendida' },
      desc: { en: '200gsm combed organic cotton tee. 100% net profit supports vet rehab.', es: 'Algodón orgánico 200g. El 100% de la utilidad neta financia rehabilitación vet.' },
      sizeGuide: { en: 'Unisex XS to XXL · Pre-shrunk boxy drape · Screen-printed with water-based inks.', es: 'Unisex XS a XXL · Corte relajado prelavado · Serigrafía con tintas al agua.' }
    },
    {
      id: 'p6', cat: 'apparel', price: 8900,
      name: { en: '"45 MPH Couch Potato" Tote', es: 'Tote Bag "45 MPH Couch Potato"' },
      tag: { en: 'Eco Canvas', es: 'Lona Eco' },
      desc: { en: 'Heavyweight 12oz natural cotton tote celebrating rescued couch-loving galgos.', es: 'Bolso resistente de lona natural celebrando a los galgos amantes del sillón.' },
      sizeGuide: { en: '38 cm × 42 cm · Reinforced 60 cm shoulder straps · Fits 16" laptop + groceries.', es: '38 cm × 42 cm · Asas reforzadas de 60 cm · Cabe notebook o compras diarias.' }
    },
    {
      id: 'p7', cat: 'apparel', price: 6500,
      name: { en: 'Merlín & Galgo Enamel Pin Set', es: 'Set de Pins Esmaltados Merlín' },
      tag: { en: 'Collectible', es: 'Colección' },
      desc: { en: 'Set of 2 hard-enamel lapel pins: Running Galgo + #PongamosLaPata badge.', es: 'Dúo de pins metálicos esmaltados: Galgo Corriendo + insignia #PongamosLaPata.' },
      sizeGuide: { en: '32 mm hard enamel · Dual secure rubber clutch backs · Presented on recycled card.', es: '32 mm esmalte duro · Doble broche de goma seguro · Cartón reciclado.' }
    },
    {
      id: 'p8', cat: 'bundle', price: 39900,
      name: { en: 'Summer Rescue Starter Bundle', es: 'Pack Rescate Verano (4 en 1)' },
      tag: { en: 'Best Value', es: 'Mejor Valor' },
      desc: { en: 'Martingale Collar + Run Free Tee + Eco Tote + 1 January Bingo Card.', es: 'Collar Martingale + Polera Run Free + Tote Bag + 1 Cartón Bingo de Enero.' },
      sizeGuide: { en: 'Saves $7.700 CLP vs. individual items · Counts as 3 units toward our 300-unit SMART goal.', es: 'Ahorra $7.700 CLP vs. compra separada · Suma 3 unidades a la meta SMART de verano.' }
    }
  ],
  csrTiers: [
    { id: 'bronze', name: 'Bronze Community Ally', amountCLP: 150000 },
    { id: 'silver', name: 'Silver Bingo & Merch Partner', amountCLP: 350000 },
    { id: 'gold', name: 'Gold Galgo-a-thon Lead Sponsor', amountCLP: 600000 }
  ]
};
