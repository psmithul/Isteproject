
export const teamMembers = [
  'Achutha P', 'Banni Atharva', 'Akhand Bhardwaj',
  'Deekshith', 'Bharath Choudary', 'Aditi Gurjar',
];
export const mentors = ['Mithul Sourav', 'Chethana'];

export const marketStats = {
  globalMarket: '$1.17T',
  indiaMarket: '$56B',
  cagr: '7.8%',
  annualConsumption: '6B+ L',
  newDrinkersPerYear: '17M+',
  ldaPopulation: '950M+',
};

export const segments = [
  { name: 'Whiskey', size: '₹1.26L Cr', cagr: '8.4%', share: 62 },
  { name: 'Vodka', size: '₹10,500 Cr', cagr: '11.2%', share: 14 },
  { name: 'Brandy', size: '₹46,200 Cr', cagr: '5.1%', share: 24 },
];

export const priceTiers = [
  { tier: 'Economy', whiskey: '< ₹500 · McDowell\'s · Royal Stag', vodka: '< ₹700 · Romanov · Magic Moments', brandy: '< ₹600 · Honey Bee · Mansion House' },
  { tier: 'Premium', whiskey: '₹500–₹4,000 · Black Dog · Chivas 12', vodka: '₹700–₹2,500 · Smirnoff · Absolut', brandy: '₹5,000+ · Hennessy XO' },
  { tier: 'Ultra Premium', whiskey: '₹4,000+ · Macallan · JW Blue', vodka: '₹2,500+ · Grey Goose · Belvedere', brandy: '₹5,000+ · Hennessy XO · Louis XIII' },
];

export const majorPlayers = [
  { company: 'United Spirits (Diageo)', revenue: '₹10,200 Cr', share: '~26%', brands: 'McDowell\'s, Royal Challenge, Signature' },
  { company: 'Allied Blenders & Distillers', revenue: '₹8,800 Cr', share: '~22%', brands: 'Officer\'s Choice, Sterling Reserve' },
  { company: 'Pernod Ricard India', revenue: '₹8,100 Cr', share: '~21%', brands: 'Royal Stag, Imperial Blue, Seagram\'s' },
];

export const valueChain = [
  { stage: 'Raw Materials', margin: '~5%', details: 'Grain (barley, corn, wheat) · Sugarcane & molasses · Agave (tequila), grapes (brandy)' },
  { stage: 'Production', margin: '~20%', details: 'Fermentation & distillation · Aging (3–12 yrs for premium) · Blending & quality control' },
  { stage: 'Branding', margin: '~15%', details: 'Packaging & design · Advertising · Ad spend: 6–10% of revenue' },
  { stage: 'Distribution', margin: '~10%', details: 'State-approved distributors only · Logistics & cold chain · Excise compliance per state' },
  { stage: 'Retail', margin: '~15%', details: 'Govt stores (TASMAC, Bevco) · Licensed private liquor shops · E-commerce: Swiggy, Blinkit (6%)' },
  { stage: 'Consumer', margin: '', details: '950M+ legal drinking age pop. · Pays state-fixed MRP · Excise = 40–60% of bottle price' },
];

export const qdiScoring = [
  { label: '0.8 – 1.0', level: 'Very High', desc: 'Immediate threat, incumbents under pressure now', color: '#FF4757' },
  { label: '0.6 – 0.79', level: 'High', desc: 'Active disruption, structural shift underway', color: '#FFA502' },
  { label: '0.4 – 0.59', level: 'Medium', desc: 'Early signals, watch closely', color: '#ECCC68' },
  { label: '0 – 0.39', level: 'Low', desc: 'Minimal disruption, stable', color: '#2ED573' },
];

export const qdiFormula = 'QDI = (Growth Rate Score × 25%) + (Share Loss Score × 25%) + (Adoption Speed × 20%) + (Barrier Ease × 15%) + (New Entrant Count × 15%)';

export const disruptionMetrics = [
  {
    id: 'premiumisation',
    name: 'Premiumisation',
    qdi: 73,
    color: '#ADC6FF',
    icon: 'workspace_premium',
    definition: 'Consumer shift from mass-market spirits toward premium, super-premium, and ultra-premium categories.',
    whyDisruptive: 'Kills incumbents\' scale advantage. Volume stays flat but value shifts upward — mass brands lose relevance.',
    dataPoints: [
      'Premium spirits CAGR: 8.1% vs standard: 1.9% (IWSR 2023)',
      'Avg US bottle price: $18.40 (2015) → $27.80 (2023) = +51% (DISCUS)',
      'Super-premium tequila: +22.3% YoY (2023)',
      'Diageo premium portfolio = 60%+ of net sales (FY23)',
      'Ultra-premium scotch: +11% YoY (SWA)',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 8.1, weighted: 20.25 },
      { param: 'Incumbent Share Loss', weight: 25, score: 7.0, weighted: 17.50 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 8.0, weighted: 16.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 6.0, weighted: 9.00 },
      { param: 'New Entrant Count', weight: 15, score: 7.0, weighted: 10.50 },
    ],
    total: 73.25,
  },
  {
    id: 'rtd',
    name: 'RTD & Cocktail Shift',
    qdi: 87,
    color: '#38DEBB',
    icon: 'local_bar',
    definition: 'Pre-mixed cocktails or spirit-based drinks packaged in cans/bottles ready for immediate consumption.',
    whyDisruptive: 'Convenience economy + home consumption trend + younger demographic adoption driving explosive growth.',
    dataPoints: [
      'Global RTD cocktail market (2024): $3.21B → $7.57B by 2030',
      'CAGR (2025–2030): ~15.5%',
      '68% of younger consumers prefer RTD due to convenience',
      'RTD sales grew 16.4% YoY even when total alcohol sales declined',
      '52% of RTD buyers willing to pay premium for craft-quality ingredients',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 10.0, weighted: 25.00 },
      { param: 'Incumbent Share Loss', weight: 25, score: 8.0, weighted: 20.00 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 9.0, weighted: 18.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 7.0, weighted: 10.50 },
      { param: 'New Entrant Count', weight: 15, score: 9.0, weighted: 13.50 },
    ],
    total: 87,
  },
  {
    id: 'genz',
    name: 'Gen Z Behavioural Shift',
    qdi: 80,
    color: '#BDF4FF',
    icon: 'group',
    definition: 'Gen Z drinking less, choosing different categories, discovering via social — not advertising.',
    whyDisruptive: 'Next primary consumer cohort rejecting legacy brands. Long-term volume sustainability under threat.',
    dataPoints: [
      '26% of Gen Z = non-drinkers, highest ever recorded (Berenberg 2023)',
      'Gen Z drinks 20% less per capita vs Millennials at same age (IWSR)',
      'Whiskey preference: 18% Gen Z vs 41% Boomers (YouGov 2023)',
      '43% of Gen Z discover brands via TikTok/Instagram (Mintel 2023)',
      'Brand loyalty: Gen Z 40% lower than Boomers for legacy spirits (Kantar)',
      'CAC for Gen Z: 3–4x higher for legacy brands (McKinsey)',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 7.5, weighted: 18.75 },
      { param: 'Incumbent Share Loss', weight: 25, score: 8.5, weighted: 21.25 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 8.0, weighted: 16.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 9.0, weighted: 13.50 },
      { param: 'New Entrant Count', weight: 15, score: 7.0, weighted: 10.50 },
    ],
    total: 80,
  },
  {
    id: 'craft',
    name: 'Craft Penetration',
    qdi: 80.5,
    color: '#ECCC68',
    icon: 'science',
    definition: 'Market share of craft or small-batch alcoholic beverages vs mass-produced brands.',
    whyDisruptive: 'Premium positioning + product differentiation + local authenticity + experimental flavours.',
    dataPoints: [
      '45% of consumers prefer premium craft-inspired RTDs',
      'Premium spirits increasingly used in RTD cocktails',
      'Craft-style formulations are a major growth driver in RTD launches',
      'Characteristics: small batch, local distilleries, premium ingredients, unique flavours',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 9.5, weighted: 23.75 },
      { param: 'Incumbent Share Loss', weight: 25, score: 7.5, weighted: 18.75 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 7.0, weighted: 14.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 6.0, weighted: 9.00 },
      { param: 'New Entrant Count', weight: 15, score: 10.0, weighted: 15.00 },
    ],
    total: 80.5,
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce & D2C',
    qdi: 73,
    color: '#FF6B81',
    icon: 'shopping_cart',
    definition: 'Alcohol brands selling/delivering directly to consumers, bypassing the traditional three-tier distribution system.',
    whyDisruptive: 'Erodes distributor relevance, compresses margins, gives brands direct consumer data access.',
    dataPoints: [
      'Online alcohol sales penetration: 3% (2019) → 12% (2023) (IWSR)',
      'US online alcohol market value: $8.3B in 2023 (Statista)',
      'Delivery app orders grew ~200% post-COVID in India (RedSeer)',
      'Drizly processed $300M+ in annual GMV before Uber acquisition',
      '32% of consumers purchased alcohol online at least once in 2023 (Nielsen IQ)',
      'D2C direct shipping laws expanded to 47 US states by 2023',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 8.5, weighted: 21.25 },
      { param: 'Incumbent Share Loss', weight: 25, score: 6.5, weighted: 16.25 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 7.5, weighted: 15.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 7.0, weighted: 10.50 },
      { param: 'New Entrant Count', weight: 15, score: 6.5, weighted: 9.75 },
    ],
    total: 72.75,
  },
  {
    id: 'nolalc',
    name: 'No/Low Alcohol Movement',
    qdi: 71,
    color: '#A29BFE',
    icon: 'water_drop',
    definition: 'Consumer shift to zero/reduced ABV beverages driven by health, wellness, and sober-curious trends.',
    whyDisruptive: 'Only disruption that shrinks the TAM itself — not just shifting share within liquor.',
    dataPoints: [
      'No/Low market: $11B (2023), CAGR 7% (IWSR)',
      '26% of Gen Z = non-drinkers (Berenberg 2023)',
      'Athletic Brewing: $90M revenue (2023) — fastest growing craft brand (Forbes)',
      'No-alc spirits (Seedlip, Monday): +35% YoY in premium retail (Nielsen)',
      '38% of under-30s actively reducing alcohol intake (Mintel 2023)',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 7.0, weighted: 17.50 },
      { param: 'Incumbent Share Loss', weight: 25, score: 6.0, weighted: 15.00 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 7.5, weighted: 15.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 8.5, weighted: 12.75 },
      { param: 'New Entrant Count', weight: 15, score: 7.0, weighted: 10.50 },
    ],
    total: 70.75,
  },
  {
    id: 'digital',
    name: 'Digital & Social Commerce',
    qdi: 79,
    color: '#FD79A8',
    icon: 'trending_up',
    definition: 'Brand discovery, trial, and purchase shifting from traditional advertising to TikTok, Instagram, YouTube.',
    whyDisruptive: 'Advertising spend advantage — the moat protecting major brands for decades — is neutralized.',
    dataPoints: [
      '43% of Gen Z discover new alcohol brands via TikTok/Instagram (Mintel 2023)',
      'TikTok alcohol-related content generates 4B+ views monthly',
      'Influencer campaigns deliver ~3x ROI vs traditional TV advertising (Nielsen)',
      'Digital/social ad spend in alcohol: $1.2B (2023), up from $400M (2018)',
      'Spindrift grew from $10M → $200M revenue largely via social media',
      'Budweiser Super Bowl ROI dropped 40% from 2018–2023 (Kantar)',
    ],
    qdiBreakdown: [
      { param: 'Market Growth Rate', weight: 25, score: 7.5, weighted: 18.75 },
      { param: 'Incumbent Share Loss', weight: 25, score: 7.0, weighted: 17.50 },
      { param: 'Consumer Adoption Speed', weight: 20, score: 8.5, weighted: 17.00 },
      { param: 'Regulatory Barrier Ease', weight: 15, score: 9.0, weighted: 13.50 },
      { param: 'New Entrant Count', weight: 15, score: 8.0, weighted: 12.00 },
    ],
    total: 78.75,
  },
];

export const risks = [
  {
    risk: 'Taxation',
    what: 'State excise hikes compress margins overnight, no warning',
    mitigation: 'Premiumization — premium margins absorb tax hikes better',
    icon: 'account_balance',
  },
  {
    risk: 'Policy Instability',
    what: 'Licences + distribution govt-controlled, arbitrary revision anytime',
    mitigation: 'Geographic diversification across 20+ states, strong govt relations',
    icon: 'policy',
  },
  {
    risk: 'Trade Barriers',
    what: 'Geopolitical tariffs inflate imported input costs',
    mitigation: 'Domestic sourcing + multi-supplier contracts, reduce import dependency',
    icon: 'block',
  },
  {
    risk: 'Health Trends',
    what: 'Gen Z\'s no alcohol attitude structurally reducing alcohol demand',
    mitigation: 'Launch No/Low-ABV portfolio, "Better-for-You" product lines',
    icon: 'health_and_safety',
  },
  {
    risk: 'Input Volatility',
    what: 'Grain/Raw Material price swings hit production costs unpredictably',
    mitigation: 'Long-term supplier contracts',
    icon: 'grain',
  },
  {
    risk: 'Digital Backlash',
    what: 'One viral post — drunk driving, brand controversy — causes disproportionate damage in hours',
    mitigation: 'Diversified influencer portfolio; 24/7 social listening',
    icon: 'crisis_alert',
  },
  {
    risk: 'Counterfeiting',
    what: '₹20,000–25,000 Cr fake market annually (~5–6% of total); refilled original bottles cause health casualties',
    mitigation: 'QR code per bottle linked to batch · Blockchain traceability · Hologram + tamper seals',
    icon: 'security',
  },
  {
    risk: 'Climate & Water Risk',
    what: '1 litre spirits needs 8–10 litres water; drought in Maharashtra, Telangana, Karnataka = production shutdown risk',
    mitigation: 'Recycle process water (40–60% reduction) · ZLD systems · Rainwater harvesting',
    icon: 'water',
  },
];

export const strategicImperatives = [
  { title: 'Premium Product Portfolios', icon: 'workspace_premium' },
  { title: 'RTD and Craft Innovation', icon: 'science' },
  { title: 'Digital Marketing & Social Commerce', icon: 'campaign' },
  { title: 'No/Low-ABV Product Lines', icon: 'water_drop' },
  { title: 'Geographic Diversification', icon: 'public' },
];

export const excisePolicies = [
  {
    state: 'Karnataka',
    subtitle: 'Market Autonomy and Global Standards',
    color: '#ADC6FF',
    points: [
      'Adopted Alcohol-in-Beverage (AIB) system — taxes based on actual alcohol content',
      'Completely deregulated price fixation — manufacturers set own prices',
      'Reduced pricing slabs from 16 to 8 + auto-renewal for licenses',
      'Blockchain-based tracking + geo-fenced e-locks for liquor dispatches',
    ],
  },
  {
    state: 'Uttar Pradesh',
    subtitle: 'Streamlined Retail and Export Growth',
    color: '#38DEBB',
    points: [
      '"Composite Shops" merging beer and foreign liquor outlets into single unit',
      'Dedicated Excise Export Policy (2026-29) — export duty slashed to ₹0.50/bulk litre',
      'Mandatory e-lottery system for shop allocations — prevents local monopolies',
      'All transactions and license registrations via unified online portal',
    ],
  },
];

export const industryMetrics = [
  { label: 'Premiumization Index', desc: 'Upward price-tier migration & revenue share from higher-margin SKUs' },
  { label: 'Category Migration Rate', desc: 'Consumer movement from economy → premium segments' },
  { label: 'Share of Voice (SoV) vs Share of Market (SoM)', desc: 'Brand awareness relative to market share' },
  { label: 'NPS (Net Promoter Score)', desc: 'Consumer loyalty and advocacy measurement' },
  { label: 'Innovation Rate', desc: 'New SKUs, lab-grown/accelerated aging tech adoption' },
  { label: 'Route-to-Market (RTM) Efficiency', desc: 'Distribution channel effectiveness and D2C penetration' },
];
