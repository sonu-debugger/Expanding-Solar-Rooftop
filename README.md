# Expanding Solar Rooftop — CleanTech GTM & Residential Solar Platform

<div align="center">

![CleanTech](https://img.shields.io/badge/CleanTech-Solar%20Energy-f59e0b?style=for-the-badge&logo=solar&logoColor=black)
![Market Size](https://img.shields.io/badge/TAM%202030-$4.5%20Billion-10b981?style=for-the-badge)
![CAGR](https://img.shields.io/badge/CAGR-15--18%25-3b82f6?style=for-the-badge)
![PM Surya Ghar](https://img.shields.io/badge/PM%20Surya%20Ghar-₹78,000%20Max%20Subsidy-8b5cf6?style=for-the-badge)
![Status](https://img.shields.io/badge/Deployment-Production%20Ready-emerald?style=for-the-badge)

**CleanTech GTM Strategy, Residential Market Analysis, Smart IoT Product Design & Bank/NBFC Financing Solutions**

[Explore Live Web App](#-quick-start) • [Market Analysis](#-market-analysis) • [Smart IoT Hub](#-smart-iot-telemetry--digital-twin) • [Financing & GTM](#-gtm--banknbfc-financing-architecture) • [Documentation](docs/)

</div>

---

## 🌟 Executive Project Overview

India's residential solar rooftop market is scaling rapidly towards **$4.5 Billion by 2030 (15–18% CAGR)**, catalyzed by the Government of India's **PM Surya Ghar: Muft Bijli Yojana** aiming to solarize **10 Million households**.

Despite compelling economics, consumer adoption has historically stalled under **2.5%** due to four critical barriers:
1. **High Upfront Capex**: ₹1.8L to ₹3.2L initial capital hurdle.
2. **ROI & Generation Opacity**: Consumer distrust of installer promises and weather variations.
3. **DISCOM Bureaucracy & Metering Delays**: Complex multi-month permitting.
4. **Post-Installation Fear**: Dust/soiling degradation and fragmented local EPCs without long-term SLAs.

**Expanding Solar Rooftop** delivers an integrated software & GTM strategy platform that dissolves each adoption barrier through **interactive satellite ROI sizing**, **smart IoT inverter telemetry with predictive soiling AI**, and **zero-downpayment bank/NBFC financing ensuring Day-1 Electricity Bill Neutrality**.

---

## 🏛️ Platform Architecture

```mermaid
graph TD
    A[Expanding Solar Rooftop Platform] --> B[Executive Market Intelligence]
    A --> C[Dynamic ROI Sizing Engine]
    A --> D[Smart IoT Telemetry & Inverter Twin]
    A --> E[GTM & Bank/NBFC Financing Hub]
    A --> F[Strategic Whitepapers & Docs]

    B --> B1[State-by-State Solar Potential Heatmap]
    B --> B2[4 Core Adoption Barriers Matrix]
    B --> B3[Consumer Persona Segmentation]

    C --> C1[Multi-Variable Bill & Roof Sizer]
    C --> C2[PM Surya Ghar DBT Subsidy Calculator]
    C --> C3[25-Year Cashflow & IRR/LCOE Modeler]

    D --> D1[Real-Time Diurnal Solar Curve]
    D --> D2[AI Predictive Soiling & Cleaning Alert]
    D --> D3[Mobile Companion App Digital Twin]

    E --> E1[SBI Surya Ghar 7.00% & NBFC EMI Architect]
    E --> E2[Day-1 Electricity Bill Neutrality Model]
    E --> E3[4-Pillar Scale Distribution Playbook]
```

---

## 🚀 Key Functional Modules

### 1. 📊 Residential Market Intelligence & State Rankings
- Comprehensive dataset across key Indian states (Gujarat, Maharashtra, Rajasthan, Karnataka, Tamil Nadu, Delhi NCR, UP, Kerala).
- Local DISCOM grid tariffs, average solar insolation ($kWh/m^2/day$), and state subsidies.
- Detailed ICP Personas: Suburban Villa Owner, Tier-2/3 Homeowner, RWA Society Council, Home Business/MSME.

### 2. ⚡ Dynamic ROI & Financial Sizing Engine
- **Multi-Slider Parameters**: Monthly electricity bill (₹1,500 to ₹35,000+), usable roof area (sq ft), panel tech (Mono-PERC, TopCon N-Type, Bifacial Glass-Glass), and hybrid battery storage.
- **Automated Subsidy Integration**: Central Financial Assistance (CFA) calculated as per latest PM Surya Ghar slabs (₹33,000 for 1kW, ₹66,000 for 2kW, ₹78,000 for ≥3kW).
- **Financial Metrics**: Simple Payback Period (3.2–4.2 yrs), Project IRR (24–32%), Levelized Cost of Electricity (LCOE ₹1.90–₹2.30/kWh vs Grid ₹8.00–₹11.50/kWh), and 25-Year Net Wealth Created.
- **Exportable Proposal**: Instant printable executive feasibility dossier.

### 3. 📱 Smart IoT Inverter Telemetry & Digital Twin
- **Diurnal Solar Curve**: Interactive hour-by-hour power simulation (6 AM to 6 PM) under dynamic weather conditions (Sunny, Cloudy, Monsoon, Dust Accumulation).
- **Inverter Telemetry**: Live DC voltage, string currents, heatsink temperature, grid frequency, and 98.4% MPPT efficiency.
- **AI Predictive Soiling Engine**: Compares theoretical satellite-derived yield with actual inverter output to detect dust loss and trigger automated cleaning dispatches.
- **Mobile Companion App**: Live smartphone twin preview displaying real-time generation (kWh), rupee savings ledger, and smart appliance peak-solar scheduling.

### 4. 🏦 GTM & Bank/NBFC Financing Architecture
- **Lending Partner Integrations**: SBI Surya Ghar Solar Loan (7.00% concessional priority lending), Tata Capital CleanTech (8.5%), HDFC Green Home Loan (8.25%), Ecofy NBFC (9.25%), Credit Fair (0% OEM Subvention).
- **The "Bill Neutrality" Model**: Demonstrates how `Monthly Solar EMI + Residual Grid Fee <= Displaced Utility Electricity Bill`, unlocking immediate positive monthly cashflow with ₹0 initial equity.
- **4-Pillar GTM Playbook**:
  1. *Digital D2C & Satellite Roof Assessment*
  2. *RWA & Gated Society Community Aggregation*
  3. *Certified Hyperlocal EPC & Technician Network*
  4. *Embedded FinTech & DISCOM Billing Integrations*

---

## 📂 Repository Structure

```
Expanding Solar Rooftop/
├── docs/                                 # In-depth Strategic Whitepapers
│   ├── MARKET_ANALYSIS_INDIA_SOLAR.md    # $4.5B TAM, state rankings, policy study
│   ├── GTM_AND_FINANCING_STRATEGY.md     # Bank/NBFC loan structures, bill neutrality
│   ├── SMART_IOT_PRODUCT_ARCHITECTURE.md # RS485 Modbus, MQTT, AI soiling algorithm
│   └── FINANCIAL_MODELS_AND_CALCULATIONS.md # Math formulas, IRR, NPV, LCOE derivations
├── src/
│   ├── components/
│   │   ├── Navbar.jsx                    # Top navigation & live PM Surya ticker
│   │   ├── MarketAnalysis.jsx            # State explorer, adoption barriers, personas
│   │   ├── ROICalculator.jsx             # Multi-slider financial & subsidy engine
│   │   ├── IoTSmartHub.jsx               # Inverter telemetry twin & mobile mockup
│   │   ├── GTMFinancing.jsx              # EMI architect & 4-pillar GTM playbook
│   │   ├── ExecutiveProposalModal.jsx    # Printable feasibility report modal
│   │   └── Footer.jsx                    # Links & platform credits
│   ├── data/
│   │   └── solarData.js                  # State tariffs, subsidies, loan partners
│   ├── App.jsx                           # Core React controller
│   ├── index.css                         # Tailwind CSS & Cleantech glassmorphism
│   └── main.jsx                          # Application entry point
├── index.html                            # Web application root HTML
├── package.json                          # Node.js dependencies & scripts
├── tailwind.config.js                    # Solar & Cleantech color theme
└── vite.config.js                        # Vite build configuration
```

---

## 💻 Quick Start & Local Execution

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/sonu-debugger/Expanding-Solar-Rooftop.git
cd Expanding-Solar-Rooftop

# 2. Install dependencies
npm install

# 3. Launch local development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Production Build

```bash
npm run build
```

---

## 📑 Strategic Whitepapers

Detailed research and architectural documentation can be found in the [`docs/`](docs/) directory:
- 📖 [Market Analysis & India Solar Landscape](docs/MARKET_ANALYSIS_INDIA_SOLAR.md)
- 📖 [Go-To-Market & Bank/NBFC Financing Strategy](docs/GTM_AND_FINANCING_STRATEGY.md)
- 📖 [Smart IoT Hardware & Telemetry Architecture](docs/SMART_IOT_PRODUCT_ARCHITECTURE.md)
- 📖 [Financial Modeling & Calculation Formulations](docs/FINANCIAL_MODELS_AND_CALCULATIONS.md)

---

## 🛡️ License & Attribution

Developed as a flagship CleanTech GTM & Residential Solar Platform. Distributed under the MIT License.
Repository: [https://github.com/sonu-debugger/Expanding-Solar-Rooftop](https://github.com/sonu-debugger/Expanding-Solar-Rooftop)
