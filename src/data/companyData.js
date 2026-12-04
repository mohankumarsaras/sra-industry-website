// Real, authentic catalog data extracted directly from SRA Industries Raymond Roller Mill Catalogue

export const navigationLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'About Us', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const companyDetails = {
  name: 'SRA Industries',
  tagline: 'Raymond Roller Mill Machines | Mineral Grinding Machinery',
  seriesName: 'BM SERIES',
  headline: 'Industrial Mineral Grinding Solutions',
  description:
    'SRA Industries manufactures and supplies machinery and components for mineral grinding and allied industrial applications. The BM Series Raymond-type roller mills are offered in multiple configurations to suit different production requirements.',
  mobile: '+91 7904993403',
  phoneDisplay: '+91 79049 93403',
  email: 'sraindustriestn@gmail.com',
  website: 'sraindustries.in',
  gstin: '33EGXPS5440D1Z1',
  office: '290/1, Karungalpatty Main Road, Salem – 636006, Tamil Nadu',
  factory: '1/4, Linga Bhairavi Kovil, Saminaickenpatty, Omlur (Tk), Salem – 636011',
};

export const bmSeriesComparison = [
  {
    model: 'BM3',
    rollerConfiguration: '3 Rollers',
    rollSize: '12 inch',
    bullRingSize: '880 mm',
    capacity: '100 kg to 1.5 tons/hour',
    application: 'Mineral grinding',
    popularFor: 'Small to medium scale mineral pulverizing',
  },
  {
    model: 'BM4',
    rollerConfiguration: '4 Rollers',
    rollSize: '12 inch',
    bullRingSize: '1000 mm',
    capacity: '300 kg to 2.5 tons/hour',
    application: 'Mineral grinding',
    popularFor: 'Continuous medium volume processing',
  },
  {
    model: 'BM6',
    rollerConfiguration: '3 Rollers',
    rollSize: '20 inch',
    bullRingSize: '1385 mm',
    capacity: '1 to 8 tons/hour',
    application: 'Mineral grinding',
    popularFor: 'High capacity heavy industrial plants',
  },
  {
    model: 'BM8',
    rollerConfiguration: '4 Rollers',
    rollSize: '20 inch',
    bullRingSize: '1700 mm',
    capacity: '2 to 12 tons/hour',
    application: 'Mineral grinding',
    popularFor: 'Maximum commercial scale output',
  },
];

export const capacityDisclaimer =
  'Capacity figures are indicative and depend on mineral type and hardness, feed size, moisture, required fineness (mesh), classifier setting and operating conditions.';

export const typicalApplications = [
  {
    title: 'Industrial Mineral Powder Grinding',
    desc: 'Grinding of suitable industrial minerals into fine and ultrafine powder with high particle consistency.',
  },
  {
    title: 'Controlled Particle Size Processing',
    desc: 'Mineral processing plants requiring precision-controlled particle size and customized mesh fineness.',
  },
  {
    title: 'Customizable Mill Selection',
    desc: 'Tailored mill configuration and roller selections based specifically on feed material hardness and target mesh.',
  },
];

export const catalogueGallery = [
  {
    id: 'mill-plant',
    title: 'Raymond-type mineral grinding mill plant',
    caption: 'Raymond-type mineral grinding mill plant installation example',
    image: '/catalogue/image4.jpg',
    tag: 'Full Plant Setup',
  },
  {
    id: 'gear-assembly-close',
    title: 'Gear assembly – close-up view',
    caption: 'Precision machined heavy-duty internal gear assembly close-up view',
    image: '/catalogue/image5.jpg',
    tag: 'Transmission Component',
  },
  {
    id: 'gear-assembly-overall',
    title: 'Gear assembly – overall view',
    caption: 'Rugged gear assembly overall view engineered for high continuous torque',
    image: '/catalogue/image6.jpg',
    tag: 'Heavy Drive System',
  },
  {
    id: 'mill-housing',
    title: 'Machined mill housing / component',
    caption: 'Heavy-duty machined cast mill housing component for BM series roller mill',
    image: '/catalogue/image7.jpg',
    tag: 'Cast Mill Housing',
  },
  {
    id: 'mill-unit-1',
    title: 'BM Series Roller Mill Unit',
    caption: 'Complete assembled Raymond-type roller mill grinding unit ready for plant installation',
    image: '/catalogue/image1.jpg',
    tag: 'Grinding Unit',
  },
  {
    id: 'mill-unit-2',
    title: 'Mill Base & Drive Housing',
    caption: 'Sturdy structural base housing with drive transmission mount',
    image: '/catalogue/image2.jpg',
    tag: 'Structure & Base',
  },
  {
    id: 'mill-plant-overview',
    title: 'Industrial Grinding Plant Setup',
    caption: 'Overview of commercial mineral pulverizing plant utilizing Raymond roller mill system',
    image: '/catalogue/image3.jpg',
    tag: 'Commercial Plant',
  },
];

export const servicesCatalog = [
  {
    id: 'raymond-roller-mills',
    number: 'Service 01',
    title: 'Raymond Roller Grinding Machines',
    shortOverview:
      'Complete BM Series Raymond-type roller mills (BM3, BM4, BM6, BM8) engineered for high-efficiency industrial mineral grinding from 100 kg/hr to 12 tons/hr.',
    fullDescription:
      'SRA Industries manufactures and supplies heavy-duty BM Series Raymond-type roller grinding machines tailored for industrial mineral pulverizing. Available in 3-roller and 4-roller configurations with precision-machined gear assemblies and wear-resistant bull rings, our mills deliver consistent particle fineness across diverse mineral hardness levels.',
    keyFeatures: [
      'BM3, BM4, BM6, and BM8 standardized configurations',
      '12-inch and 20-inch heavy-duty roller sizes',
      '880 mm to 1700 mm bull ring diameters',
      'Adjustable classifier for controlled mesh fineness',
    ],
    applications: ['Calcite', 'Barite', 'Limestone', 'Dolomite', 'Magnesite', 'Bentonite'],
    hasBmSeries: true,
  },
  {
    id: 'jaw-crushers',
    number: 'Service 02',
    title: 'Jaw Crushers',
    shortOverview:
      'Heavy-duty primary crushing systems built for reducing hard, abrasive run-of-mine minerals into uniform feed sizes.',
    fullDescription:
      'Our jaw crushers are engineered for reliable primary size reduction in mineral processing plants. Built with rugged cast frames and replaceable manganese steel jaw plates, they prepare raw mineral lumps into consistent feed sizes suitable for downstream roller mills and ball mills.',
    keyFeatures: [
      'Deep symmetrical crushing chamber for high throughput',
      'Heavy-duty manganese steel jaw plates',
      'Simple mechanical adjustment for discharge size',
      'Low maintenance and high operational reliability',
    ],
    applications: ['Limestone', 'Iron Ore', 'Quartz', 'Magnesite', 'Granite & Basalt'],
    hasBmSeries: false,
  },
  {
    id: 'vibrators',
    number: 'Service 03',
    title: 'Vibrators',
    shortOverview:
      'Precision-engineered vibratory feeders and industrial vibrators for smooth, controlled bulk material flow.',
    fullDescription:
      'SRA Industries supplies industrial vibrators and vibratory feeders designed to regulate material flow from hoppers and silos into crushers, mills, and screeners. Consistent feed control prevents overloading and maximizes grinding efficiency.',
    keyFeatures: [
      'Uniform and controllable material feed rate',
      'Heavy-duty spring suspension and drive assembly',
      'Compact footprint for easy plant integration',
      'Continuous-duty operation for 24/7 plants',
    ],
    applications: ['Hopper Discharge', 'Mill Feeding', 'Crusher Feeding', 'Bulk Mineral Handling'],
    hasBmSeries: false,
  },
  {
    id: 'ball-mills',
    number: 'Service 04',
    title: 'Ball Mills',
    shortOverview:
      'Industrial ball mills for continuous fine and ultrafine grinding of hard minerals and ores.',
    fullDescription:
      'Our ball mills are designed for continuous grinding operations requiring fine particle size distribution. Suitable for both dry and wet mineral processing circuits, they are built with heavy-duty liners, precision girth gears, and reliable drive systems.',
    keyFeatures: [
      'Heavy-duty shell with replaceable wear liners',
      'Precision-machined girth gear and pinion drive',
      'Suitable for hard and abrasive mineral feeds',
      'Configurable for open or closed-circuit grinding',
    ],
    applications: ['Iron Ore', 'Quartz', 'Feldspar', 'Silica', 'Industrial Minerals'],
    hasBmSeries: false,
  },
  {
    id: 'screeners',
    number: 'Service 05',
    title: 'Screeners',
    shortOverview:
      'High-efficiency vibrating screeners for accurate particle size separation, grading, and classification.',
    fullDescription:
      'SRA Industries manufactures and supplies multi-deck vibrating screeners engineered for sharp particle size separation. Ideal for scalping oversized lumps before grinding or grading finished mineral powders into exact commercial mesh fractions.',
    keyFeatures: [
      'Single and multi-deck screening configurations',
      'Quick-change mesh frames for minimal downtime',
      'Balanced vibration for clean, clog-free separation',
      'Dust-tight enclosure options for fine powders',
    ],
    applications: ['Particle Grading', 'Scalping', 'De-dusting', 'Mesh Classification'],
    hasBmSeries: false,
  },
  {
    id: 'conveyors',
    number: 'Service 06',
    title: 'Conveyors',
    shortOverview:
      'Rugged belt and screw conveyors for seamless bulk material transport across mineral processing plants.',
    fullDescription:
      'Our conveyor systems connect crushers, hoppers, mills, and packaging stations into a continuous, automated workflow. Engineered for dusty and abrasive mineral environments, they reduce manual handling and improve plant safety.',
    keyFeatures: [
      'Belt conveyors and screw conveyors tailored to plant layout',
      'Heavy-duty rollers, idlers, and drive drums',
      'Dust covers and skirtboards for clean operation',
      'Custom lengths, widths, and incline angles',
    ],
    applications: ['Crusher-to-Mill Transfer', 'Powder Conveying', 'Bagging Line Feed', 'Stockpiling'],
    hasBmSeries: false,
  },
  {
    id: 'erection-commissioning',
    number: 'Service 07',
    title: 'Erection, Commissioning & Machine Running',
    shortOverview:
      'End-to-end on-site plant erection, mechanical alignment, commissioning, and operator training.',
    fullDescription:
      'Backed by 20+ experienced engineers with 100+ projects across India, SRA Industries provides complete on-site erection, commissioning, and machine running support. We ensure your grinding plant is properly aligned, tested under load, and handed over running at target capacity.',
    keyFeatures: [
      'Complete mechanical erection and foundation alignment',
      'No-load and full-load trial runs',
      'Classifier tuning for target mesh fineness',
      'Hands-on operator training and maintenance guidance',
    ],
    applications: ['New Plant Setup', 'Mill Overhaul', 'Capacity Optimization', 'Turnkey Handover'],
    hasBmSeries: false,
  },
];

export const mineralApplications = [
  {
    mineral: 'Calcite & Limestone',
    usage: 'Fine powder grinding for paint, plastic, rubber, and construction fillers using BM3–BM8 Raymond roller mills.',
  },
  {
    mineral: 'Barite & Dolomite',
    usage: 'Controlled mesh grinding for drilling mud, glass, ceramics, and industrial filler applications.',
  },
  {
    mineral: 'Magnesite & Bentonite',
    usage: 'Consistent particle size reduction for refractory, foundry, and agricultural mineral processing.',
  },
  {
    mineral: 'Iron Ore & Hard Minerals',
    usage: 'Primary jaw crushing followed by ball mill or roller mill grinding based on feed hardness and target capacity.',
  },
];

export const buyerFaqs = [
  {
    question: 'Which BM model suits 5 tons/hour of limestone or calcite?',
    answer:
      'The BM6 (3 Rollers, 20-inch roll size, 1385 mm bull ring, 1 to 8 tons/hour capacity) or BM8 (4 Rollers, 20-inch roll size, 1700 mm bull ring, 2 to 12 tons/hour capacity) are suited for 5 tons/hour depending on feed size, moisture, and required mesh fineness.',
  },
  {
    question: 'What is the difference between 3-roller and 4-roller Raymond mills?',
    answer:
      'In the BM Series, BM3 (12-inch rolls, 880 mm bull ring) and BM6 (20-inch rolls, 1385 mm bull ring) use 3 rollers, while BM4 (12-inch rolls, 1000 mm bull ring) and BM8 (20-inch rolls, 1700 mm bull ring) use 4 rollers for higher throughput.',
  },
  {
    question: 'What minerals can be ground in SRA Industries BM Series mills?',
    answer:
      'Our Raymond-type roller mills and grinding plants are used for calcite, barite, limestone, magnesite, dolomite, bentonite, iron ore, and other suitable industrial minerals.',
  },
  {
    question: 'Does SRA Industries provide erection and commissioning?',
    answer:
      'Yes. We provide end-to-end erection, mechanical alignment, commissioning, trial runs, and machine running support across India.',
  },
  {
    question: 'How do I request a quotation for a mineral grinding plant?',
    answer:
      'Share your mineral type, feed size, moisture level, required output mesh, and target tons/hour via our RFQ form or call +91 79049 93403.',
  },
];

export const productsCatalog = [
  {
    id: 'raymond-roller-mill',
    name: 'Raymond Roller Mill',
    seoTitle: 'Raymond Roller Mill Manufacturer in Salem | SRA Industries',
    seoDescription: 'BM Series Raymond roller mills (BM3-BM8, 100 kg/hr to 12 tons/hr) manufactured by SRA Industries in Salem, Tamil Nadu. Request a quote.',
    h1: 'Raymond Roller Mill Manufacturer in Salem, Tamil Nadu',
    intro: 'SRA Industries manufactures and supplies BM Series Raymond-type roller mills in Salem, Tamil Nadu for industrial mineral grinding across India. Offered in 3-roller and 4-roller configurations (BM3, BM4, BM6, BM8), our mills process calcite, barite, limestone, dolomite, magnesite, and bentonite with consistent mesh fineness.',
    specs: [
      { label: 'Models Available', value: 'BM3, BM4, BM6, BM8' },
      { label: 'Roller Configuration', value: '3 Rollers / 4 Rollers' },
      { label: 'Roll Sizes', value: '12 inch / 20 inch' },
      { label: 'Bull Ring Sizes', value: '880 mm to 1700 mm' },
      { label: 'Capacity Range', value: '100 kg/hr to 12 tons/hour' },
    ],
    guidance: 'Choose BM3 or BM4 (12-inch rolls) for small-to-medium output up to 2.5 tons/hour. Choose BM6 or BM8 (20-inch rolls) for commercial plants requiring 1 to 12 tons/hour.',
    relatedMinerals: ['calcite-grinding', 'barite-grinding', 'limestone-grinding', 'dolomite-grinding'],
  },
  ...bmSeriesComparison.map((m) => ({
    id: `${m.model.toLowerCase()}-raymond-mill`,
    name: `${m.model} Raymond Roller Mill`,
    seoTitle: `${m.model} Raymond Mill (${m.capacity}) | SRA Industries`,
    seoDescription: `${m.model} Raymond roller mill with ${m.rollerConfiguration}, ${m.rollSize} roll, ${m.bullRingSize} bull ring, ${m.capacity}. Manufactured in Salem, India.`,
    h1: `${m.model} Raymond Roller Mill (${m.capacity})`,
    intro: `The ${m.model} Raymond-type roller mill from SRA Industries, Salem features ${m.rollerConfiguration} with a ${m.rollSize} roll size and ${m.bullRingSize} bull ring, delivering ${m.capacity} for ${m.popularFor.toLowerCase()}.`,
    specs: [
      { label: 'Model', value: m.model },
      { label: 'Roller Configuration', value: m.rollerConfiguration },
      { label: 'Roll Size', value: m.rollSize },
      { label: 'Bull Ring Size', value: m.bullRingSize },
      { label: 'Production Capacity', value: m.capacity },
    ],
    guidance: `Ideal for ${m.popularFor.toLowerCase()}. Actual output depends on mineral hardness, feed size, moisture, and required mesh fineness.`,
    relatedMinerals: ['calcite-grinding', 'limestone-grinding', 'dolomite-grinding', 'bentonite-grinding'],
  })),
  {
    id: 'jaw-crusher',
    name: 'Jaw Crusher',
    seoTitle: 'Jaw Crusher Manufacturer in Tamil Nadu | SRA Industries',
    seoDescription: 'Heavy-duty jaw crushers for primary mineral crushing in Salem, Tamil Nadu. Built for limestone, iron ore, and hard minerals. Get a quote.',
    h1: 'Jaw Crusher Manufacturer in Salem, Tamil Nadu',
    intro: 'SRA Industries supplies heavy-duty jaw crushers in Salem, Tamil Nadu for primary size reduction of hard and abrasive minerals. Designed to feed downstream Raymond roller mills and ball mills, our jaw crushers reduce run-of-mine lumps into uniform feed sizes.',
    specs: [
      { label: 'Crushing Stage', value: 'Primary Size Reduction' },
      { label: 'Wear Parts', value: 'Manganese Steel Jaw Plates' },
      { label: 'Application', value: 'Limestone, Iron Ore, Quartz, Magnesite' },
    ],
    guidance: 'Pair a jaw crusher upstream of your BM Series Raymond roller mill or ball mill when raw mineral lumps exceed mill feed size limits.',
    relatedMinerals: ['iron-ore-grinding', 'limestone-grinding', 'magnesite-grinding'],
  },
  {
    id: 'ball-mill',
    name: 'Ball Mill',
    seoTitle: 'Ball Mill Manufacturer in Salem, India | SRA Industries',
    seoDescription: 'Industrial ball mills for fine mineral grinding in Salem, Tamil Nadu. Suitable for iron ore, quartz, and hard minerals. Request RFQ.',
    h1: 'Ball Mill Manufacturer in Salem, Tamil Nadu',
    intro: 'SRA Industries manufactures and supplies industrial ball mills in Salem, Tamil Nadu for continuous fine and ultrafine grinding of hard and abrasive minerals. Engineered with replaceable wear liners and precision girth gear drives.',
    specs: [
      { label: 'Grinding Type', value: 'Continuous Fine Grinding' },
      { label: 'Drive System', value: 'Precision Girth Gear & Pinion' },
      { label: 'Application', value: 'Hard Minerals & Ores' },
    ],
    guidance: 'Select a ball mill for highly abrasive ores like iron ore or quartz, or when closed-circuit fine grinding is required.',
    relatedMinerals: ['iron-ore-grinding', 'magnesite-grinding', 'dolomite-grinding'],
  },
  {
    id: 'vibratory-feeder',
    name: 'Vibratory Feeder & Vibrator',
    seoTitle: 'Vibratory Feeder Manufacturer Tamil Nadu | SRA Industries',
    seoDescription: 'Industrial vibrators and vibratory feeders for controlled mineral feeding in Salem, Tamil Nadu. Prevents mill overloading. Enquire now.',
    h1: 'Vibratory Feeder & Industrial Vibrator Supplier',
    intro: 'SRA Industries supplies industrial vibrators and vibratory feeders in Salem, Tamil Nadu to regulate bulk mineral flow from hoppers into jaw crushers, Raymond roller mills, and screeners.',
    specs: [
      { label: 'Function', value: 'Controlled Bulk Material Feeding' },
      { label: 'Duty Cycle', value: 'Continuous 24/7 Plant Operation' },
      { label: 'Integration', value: 'Hoppers, Crushers, Mills' },
    ],
    guidance: 'Use a vibratory feeder to maintain steady mill load and maximize grinding efficiency across BM3–BM8 plants.',
    relatedMinerals: ['calcite-grinding', 'limestone-grinding', 'barite-grinding'],
  },
  {
    id: 'screener',
    name: 'Vibrating Screener',
    seoTitle: 'Vibrating Screen & Screener Manufacturer | SRA Industries',
    seoDescription: 'Multi-deck vibrating screeners for mineral powder grading and mesh classification in Salem, Tamil Nadu. Request technical quote.',
    h1: 'Vibrating Screen & Screener Manufacturer in Salem',
    intro: 'Our vibrating screeners provide accurate particle size separation and mesh classification for mineral processing plants across Tamil Nadu and South India.',
    specs: [
      { label: 'Configuration', value: 'Single & Multi-Deck Screens' },
      { label: 'Application', value: 'Scalping, Grading & Classification' },
      { label: 'Enclosure', value: 'Dust-Tight Options Available' },
    ],
    guidance: 'Ideal for separating oversized feed before grinding or classifying finished mineral powders into commercial mesh grades.',
    relatedMinerals: ['calcite-grinding', 'dolomite-grinding', 'bentonite-grinding'],
  },
  {
    id: 'conveyors',
    name: 'Belt & Screw Conveyors',
    seoTitle: 'Belt & Screw Conveyor Supplier Tamil Nadu | SRA Industries',
    seoDescription: 'Industrial belt and screw conveyors for mineral processing plants in Salem, Tamil Nadu. Custom lengths and dust covers. Get a quote.',
    h1: 'Belt Conveyor & Screw Conveyor Manufacturer',
    intro: 'SRA Industries designs and supplies rugged belt conveyors and screw conveyors in Salem, Tamil Nadu for seamless bulk mineral and powder transport between crushers, mills, and bagging stations.',
    specs: [
      { label: 'Types', value: 'Belt Conveyors & Screw Conveyors' },
      { label: 'Customization', value: 'Custom Length, Width & Incline' },
      { label: 'Protection', value: 'Dust Covers & Skirtboards' },
    ],
    guidance: 'Belt conveyors suit lump transfer from jaw crushers; screw conveyors suit enclosed fine powder transfer.',
    relatedMinerals: ['limestone-grinding', 'barite-grinding', 'bentonite-grinding'],
  },
];

export const mineralsCatalog = [
  {
    id: 'calcite-grinding',
    mineral: 'Calcite',
    seoTitle: 'Calcite Grinding Machine & Powder Plant | SRA Industries',
    seoDescription: 'BM Series Raymond roller mills for calcite powder making (100 kg/hr to 12 T/hr) by SRA Industries, Salem, Tamil Nadu. Request a quote.',
    h1: 'Calcite Grinding Machine & Powder Plant',
    intro: 'SRA Industries supplies BM Series Raymond-type roller mills engineered for high-purity calcite powder grinding. Used across paint, plastic, rubber, and paper filler industries, our BM3–BM8 mills deliver consistent mesh fineness.',
    recommendedModels: 'BM3 (100 kg–1.5 T/hr), BM4 (300 kg–2.5 T/hr), BM6 (1–8 T/hr), BM8 (2–12 T/hr)',
  },
  {
    id: 'barite-grinding',
    mineral: 'Barite',
    seoTitle: 'Barite Grinding Mill & Powder Plant | SRA Industries',
    seoDescription: 'Heavy-duty Raymond roller mills for barite powder grinding in Salem, Tamil Nadu. Reliable throughput for drilling & industrial grades.',
    h1: 'Barite Grinding Mill & Powder Making Machine',
    intro: 'Our BM Series Raymond roller mills are built to handle high-specific-gravity barite ore, producing uniform barite powder for oilfield drilling mud, chemical, and filler applications.',
    recommendedModels: 'BM4 (300 kg–2.5 T/hr), BM6 (1–8 T/hr), BM8 (2–12 T/hr)',
  },
  {
    id: 'limestone-grinding',
    mineral: 'Limestone',
    seoTitle: 'Limestone Grinding Mill & Powder Machine | SRA Industries',
    seoDescription: 'Limestone grinding mills (100 kg/hr to 12 T/hr) manufactured by SRA Industries, Salem, Tamil Nadu. Ideal for industrial limestone powder.',
    h1: 'Limestone Grinding Mill & Powder Making Machine',
    intro: 'SRA Industries manufactures limestone grinding plants combining jaw crushers and BM Series Raymond roller mills for construction, agricultural, and industrial calcium carbonate applications.',
    recommendedModels: 'BM3, BM4, BM6, BM8 depending on target tons/hour',
  },
  {
    id: 'dolomite-grinding',
    mineral: 'Dolomite',
    seoTitle: 'Dolomite Grinding Mill Manufacturer India | SRA Industries',
    seoDescription: 'Dolomite powder grinding mills in Salem, Tamil Nadu. BM Series Raymond roller mills from 100 kg/hr to 12 tons/hour. Request RFQ.',
    h1: 'Dolomite Grinding Mill & Powder Plant',
    intro: 'Our BM Series Raymond roller mills process dolomite efficiently into controlled mesh powders for glass, ceramics, steel flux, and construction filler plants across India.',
    recommendedModels: 'BM4, BM6, BM8',
  },
  {
    id: 'magnesite-grinding',
    mineral: 'Magnesite',
    seoTitle: 'Magnesite Grinding Mill in Salem, TN | SRA Industries',
    seoDescription: 'Magnesite pulveriser and grinding mills manufactured in Salem, Tamil Nadu by SRA Industries. Reliable performance for refractory grades.',
    h1: 'Magnesite Grinding Mill Manufacturer in Salem',
    intro: 'Located in Salem—India’s magnesite hub—SRA Industries builds rugged Raymond roller mills and jaw crushers suited for raw and calcined magnesite grinding.',
    recommendedModels: 'BM3, BM4, BM6, BM8',
  },
  {
    id: 'bentonite-grinding',
    mineral: 'Bentonite',
    seoTitle: 'Bentonite Grinding Mill Manufacturer | SRA Industries',
    seoDescription: 'Bentonite powder making machines and Raymond roller mills by SRA Industries, Salem, Tamil Nadu. Consistent mesh for foundry & drilling.',
    h1: 'Bentonite Grinding Mill & Powder Plant',
    intro: 'SRA Industries supplies Raymond-type roller mills for bentonite grinding, delivering uniform particle size for foundry moulding, pelletizing, and drilling mud applications.',
    recommendedModels: 'BM4 (300 kg–2.5 T/hr), BM6 (1–8 T/hr), BM8 (2–12 T/hr)',
  },
  {
    id: 'iron-ore-grinding',
    mineral: 'Iron Ore',
    seoTitle: 'Iron Ore Grinding Mill & Jaw Crusher | SRA Industries',
    seoDescription: 'Heavy-duty jaw crushers and ball mills for iron ore grinding by SRA Industries, Salem, Tamil Nadu. Request technical quotation.',
    h1: 'Iron Ore Grinding Mill & Crushing Equipment',
    intro: 'For hard and abrasive iron ore processing, SRA Industries supplies primary jaw crushers, ball mills, screeners, and conveyors engineered for continuous heavy-duty operation.',
    recommendedModels: 'Jaw Crusher + Ball Mill + Vibrating Screener',
  },
];
