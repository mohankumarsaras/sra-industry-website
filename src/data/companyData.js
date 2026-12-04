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
