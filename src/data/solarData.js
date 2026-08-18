export const STATE_SOLAR_DATA = [
  {
    id: 'gujarat',
    name: 'Gujarat',
    discom: 'GUVNL / DGVCL / MGVCL / Torrent',
    avgTariff: 6.80, // Rs/kWh
    solarIrradiation: 5.6, // kWh/m2/day
    sunshineDays: 320,
    solarRooftopRank: 1,
    installedMW: 3150,
    potentialMW: 12500,
    stateSubsidyNote: 'Fastest net metering approval & Surajya Rooftop portal integration',
    cagr: '19.2%',
  },
  {
    id: 'maharashtra',
    name: 'Maharashtra',
    discom: 'MSEDCL (Mahavitaran) / Tata Power / Adani',
    avgTariff: 9.20, // Rs/kWh (high residential tariffs)
    solarIrradiation: 5.4,
    sunshineDays: 300,
    solarRooftopRank: 2,
    installedMW: 2450,
    potentialMW: 14200,
    stateSubsidyNote: 'High slab tariffs (>₹12/unit) drive <3.2 yr payback periods',
    cagr: '18.5%',
  },
  {
    id: 'rajasthan',
    name: 'Rajasthan',
    discom: 'JVVNL / AVVNL / JdVVNL',
    avgTariff: 7.40,
    solarIrradiation: 5.9,
    sunshineDays: 335,
    solarRooftopRank: 3,
    installedMW: 1890,
    potentialMW: 18000,
    stateSubsidyNote: 'Highest solar insolation in India; peak generation yield',
    cagr: '21.0%',
  },
  {
    id: 'karnataka',
    name: 'Karnataka',
    discom: 'BESCOM / HESCOM / MESCOM',
    avgTariff: 8.10,
    solarIrradiation: 5.3,
    sunshineDays: 290,
    solarRooftopRank: 4,
    installedMW: 1650,
    potentialMW: 9800,
    stateSubsidyNote: 'Strong tech-adoption among Bangalore & Mysore urban villas',
    cagr: '16.8%',
  },
  {
    id: 'tamil_nadu',
    name: 'Tamil Nadu',
    discom: 'TANGEDCO',
    avgTariff: 7.90,
    solarIrradiation: 5.4,
    sunshineDays: 305,
    solarRooftopRank: 5,
    installedMW: 1520,
    potentialMW: 11000,
    stateSubsidyNote: 'Gross/Net feed-in tariff options with high industrial-residential mix',
    cagr: '15.4%',
  },
  {
    id: 'delhi',
    name: 'Delhi NCR',
    discom: 'BSES Rajdhani / BSES Yamuna / TPDDL',
    avgTariff: 8.50,
    solarIrradiation: 5.1,
    sunshineDays: 285,
    solarRooftopRank: 6,
    installedMW: 850,
    potentialMW: 4500,
    stateSubsidyNote: 'Delhi Solar Policy 2024 offers ₹2-3/unit Generation Based Incentive (GBI)',
    cagr: '22.4%',
  },
  {
    id: 'uttar_pradesh',
    name: 'Uttar Pradesh',
    discom: 'UPPCL (PVVNL / DVVNL / MVVNL / PuVVNL)',
    avgTariff: 7.10,
    solarIrradiation: 5.2,
    sunshineDays: 295,
    solarRooftopRank: 7,
    installedMW: 980,
    potentialMW: 16500,
    stateSubsidyNote: 'State grant of ₹15,000/kW extra up to ₹30,000 on top of central CFA',
    cagr: '24.5%',
  },
  {
    id: 'kerala',
    name: 'Kerala',
    discom: 'KSEBL (Soura Project)',
    avgTariff: 7.80,
    solarIrradiation: 4.8,
    sunshineDays: 270,
    solarRooftopRank: 8,
    installedMW: 720,
    potentialMW: 5200,
    stateSubsidyNote: 'Dense independent bungalow rooftops; high green awareness',
    cagr: '17.2%',
  }
];

export const PM_SURYA_GHAR_SUBSIDY = {
  slab1kW: 33000,
  slab2kW: 66000,
  slab3kWPlus: 78000, // Maximum Central Subsidy
  specialRegionMax: 85800,
};

export const CUSTOMER_PERSONAS = [
  {
    id: 'urban_villa',
    title: 'Independent Villa / Bungalow Owner',
    tagline: 'High Consumption & Tech Savvy',
    monthlyBill: '₹8,000 - ₹25,000',
    typicalSystem: '5 - 8 kW',
    keyDrivers: ['Zero out top slab tariffs (>₹10/unit)', 'EV charging integration', 'Aesthetic black/bifacial panels'],
    painPoints: ['Complex DISCOM paperwork', 'Fear of roof waterproofing damage', 'Inverter aesthetics'],
    recommendedPitch: 'Premium turnkey EPC with microinverters, app monitoring, and 5-yr roof warranty.',
    icon: 'Home'
  },
  {
    id: 'tier2_homeowner',
    title: 'Tier-2/3 Town Homeowner',
    tagline: 'Value-First & Power Reliability',
    monthlyBill: '₹2,500 - ₹6,000',
    typicalSystem: '2 - 3 kW',
    keyDrivers: ['PM Surya Ghar 100% subsidy utilization', 'Zero-cost EMI lower than current bill', 'Backup during load-shedding'],
    painPoints: ['High initial cash capex', 'Fear of fly-by-night local installers', 'No local financing'],
    recommendedPitch: 'Zero down payment SBI Surya Ghar financing (₹1,400/mo EMI vs ₹3,000 current bill).',
    icon: 'Building'
  },
  {
    id: 'rwa_society',
    title: 'Gated Society / RWA Council',
    tagline: 'Bulk Common-Area Power Consumer',
    monthlyBill: '₹50,000 - ₹3,00,000',
    typicalSystem: '20 - 75 kW',
    keyDrivers: ['Slash maintenance fees for lifts, STP & clubhouse', 'Green building IGBC rating', 'Individual EV charger supply'],
    painPoints: ['Multi-stakeholder approval inertia', 'Rooftop shared rights', 'Metering architecture'],
    recommendedPitch: 'Virtual group net metering audit + Capex/Opex (RESCO) society financing model.',
    icon: 'Users'
  },
  {
    id: 'home_business',
    title: 'Home Enterprise / Semi-Commercial',
    tagline: 'Daytime Peak Load Optimizer',
    monthlyBill: '₹12,000 - ₹40,000',
    typicalSystem: '5 - 12 kW',
    keyDrivers: ['High daytime solar self-consumption (co-incidental peak)', '40% Accelerated Depreciation tax write-off'],
    painPoints: ['Intermittent machinery trips', 'String inverter reliability', 'Tariff cross-subsidy penalties'],
    recommendedPitch: 'Commercial TopCon bifacial system with hybrid battery peak shaving.',
    icon: 'Briefcase'
  }
];

export const ADOPTION_BARRIERS = [
  {
    category: '1. Upfront Capital Barrier',
    severity: 'Critical',
    percentageAffected: '72% of prospective consumers',
    problem: 'Typical 3kW-5kW residential system costs ₹1.8L to ₹3.2L upfront. Consumers hesitate to commit savings to a 25-year asset.',
    solution: 'Pre-approved Bank/NBFC loans with zero downpayment, subsidized 7% interest, and instant app-based e-KYC. Monthly EMI is structured to be less than the displaced utility bill.'
  },
  {
    category: '2. ROI & Performance Opacity',
    severity: 'High',
    percentageAffected: '64% of prospective consumers',
    problem: 'Consumers lack trust in installer generation claims. Uncertainty regarding monsoon dips, seasonal solar angles, and actual net metering bill offsets.',
    solution: 'Interactive Digital Twin ROI Calculator with localized satellite irradiance feeds + Smart IoT mobile monitoring with live generation and rupee savings ledger.'
  },
  {
    category: '3. DISCOM Friction & Permitting Delays',
    severity: 'High',
    percentageAffected: '58% of prospective consumers',
    problem: 'Net metering approvals, bi-directional meter testing, and DISCOM inspector visits take 60-120 days across unintegrated state utilities.',
    solution: 'End-to-end digital concierge on the PM Surya Ghar National Portal, automated single-window approval tracking, and standard DISCOM SLA management.'
  },
  {
    category: '4. Unorganized EPC & Maintenance Fear',
    severity: 'Medium',
    percentageAffected: '51% of prospective consumers',
    problem: 'Over 80% of rooftop installations are done by local unorganized technicians with no long-term O&M SLA, leaving panels uncleaned and losing 15-25% yield from dust/soiling.',
    solution: 'IoT-driven predictive dust detection alerts, gamified cleaning reminders, annual AMC guarantee with certified Tier-1 equipment warranties.'
  }
];

export const FINANCING_PROVIDERS = [
  {
    name: 'State Bank of India (SBI)',
    scheme: 'PM Surya Ghar Solar Loan',
    interestRate: 7.00, // %
    maxTenureYears: 10,
    maxLoanAmount: 'Up to ₹6 Lakhs (Collateral Free)',
    processingFee: 'Nil / Waived',
    highlights: 'Government supported priority lending rate (Repo Rate + 0.5%) for systems up to 3kW.',
    badge: 'Govt Preferred'
  },
  {
    name: 'Tata Capital CleanTech',
    scheme: 'Solar Rooftop Consumer Loan',
    interestRate: 8.50,
    maxTenureYears: 7,
    maxLoanAmount: 'Up to ₹10 Lakhs',
    processingFee: '0.5%',
    highlights: 'Instant digital in-principle sanction in 10 minutes via Aadhaar + Electricity bill upload.',
    badge: 'Fastest Approval'
  },
  {
    name: 'HDFC Bank',
    scheme: 'Green Energy Rooftop Loan',
    interestRate: 8.25,
    maxTenureYears: 8,
    maxLoanAmount: 'Up to ₹15 Lakhs',
    processingFee: '₹999 flat',
    highlights: 'Top-up facility for existing home loan customers; bundled comprehensive insurance.',
    badge: 'Best for Villas'
  },
  {
    name: 'Ecofy (NBFC)',
    scheme: 'CleanTech Instant Green EMI',
    interestRate: 9.25,
    maxTenureYears: 5,
    maxLoanAmount: 'Up to ₹5 Lakhs',
    processingFee: 'Zero',
    highlights: '100% paperless mobile onboarding; direct EPC installer disbursement on commissioning.',
    badge: '100% Digital'
  },
  {
    name: 'Credit Fair',
    scheme: 'Zero-Cost Solar EMI',
    interestRate: 0.00, // Subsidized by EPC
    maxTenureYears: 2,
    maxLoanAmount: 'Up to ₹3 Lakhs',
    processingFee: '2%',
    highlights: '12 to 24 month zero-interest EMI options with subsidized dealer subvention.',
    badge: 'Zero Interest'
  }
];

export const MARKET_METRICS = {
  marketSize2024: '$1.4 Billion',
  marketSize2030: '$4.5 Billion',
  cagr: '16.8%',
  targetHouseholds: '10 Million (PM Surya Ghar Target)',
  currentPenetration: '< 2.5% of eligible rooftops',
  avgCostPerKW: '₹55,000 - ₹62,000',
  lifetimeCO2OffsetPer3KW: '75 Metric Tons (Equal to planting ~1,200 trees)'
};
