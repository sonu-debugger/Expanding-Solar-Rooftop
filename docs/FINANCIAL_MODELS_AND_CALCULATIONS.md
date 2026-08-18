# Solar Financial Modeling & Mathematical Formulations

## 1. System Sizing & Energy Yield Formulas

### Required Solar Capacity ($C_{\text{kW}}$):

$$C_{\text{kW}} = \min \left( \frac{E_{\text{monthly}}}{H_{\text{sun}} \times 30 \times \text{PR}}, \, \frac{A_{\text{roof}}}{A_{\text{per\_kW}}} \right)$$

Where:
- $E_{\text{monthly}}$: Homeowner's monthly electricity consumption in kilowatt-hours ($\text{Bill} / \text{Tariff}$).
- $H_{\text{sun}}$: Daily peak sun hours (typically $4.5 - 5.5 \text{ kWh/m}^2/\text{day}$ across India).
- $\text{PR}$: System Performance Ratio (standardized at **0.80** for inverter, thermal, and wiring losses).
- $A_{\text{roof}}$: Available shadow-free rooftop area in square feet.
- $A_{\text{per\_kW}}$: Rooftop area required per kW ($\approx 80 - 85 \text{ sq ft}$ for 550W TopCon panels).

---

## 2. Subsidy & Capital Expenditure Equations

### Central Financial Assistance (PM Surya Ghar Subsidy):

$$S_{\text{CFA}} = \begin{cases} 
₹33,000 & \text{if } C_{\text{kW}} \le 1 \\
₹66,000 & \text{if } 1 < C_{\text{kW}} \le 2 \\
₹78,000 & \text{if } C_{\text{kW}} \ge 3 
\end{cases}$$

### Net Capex ($K_{\text{net}}$):

$$K_{\text{gross}} = C_{\text{kW}} \times \text{Cost}_{\text{per\_kW}} + K_{\text{battery}}$$

$$K_{\text{net}} = K_{\text{gross}} - (S_{\text{CFA}} + S_{\text{state}})$$

---

## 3. Financial Return & Viability Metrics

### 1. Levelized Cost of Electricity (LCOE):

$$\text{LCOE} = \frac{K_{\text{net}} + \sum_{t=1}^{25} \frac{\text{O\&M}_t}{(1 + d)^t}}{\sum_{t=1}^{25} \frac{E_t}{(1 + d)^t}}$$

Where:
- $d$: Weighted Average Cost of Capital (Discount rate, assumed at **8.0%**).
- $\text{O\&M}_t$: Annual operations and maintenance cost ($1.0\%$ of Capex, escalating at $4\%/\text{yr}$).
- $E_t$: Annual electricity generation in Year $t$, accounting for module degradation:

$$E_t = E_1 \times (1 - \delta)^{t-1} \quad (\text{where } \delta = 0.0055 \text{ or } 0.55\%/\text{year})$$

**Indian Benchmark LCOE**:
- Solar Rooftop LCOE: **₹1.85 – ₹2.30 / kWh**
- Utility Discom Grid Tariff: **₹7.50 – ₹11.50 / kWh**

---

### 2. Simple Payback Period ($T_{\text{payback}}$):

$$T_{\text{payback}} = \frac{K_{\text{net}}}{\text{Annual Electricity Savings (Year 1)}}$$

$$\text{Annual Savings} = E_1 \times \text{Tariff}_{\text{grid}}$$

Typically results in **3.2 to 4.2 years** across Indian states.

---

### 3. Net Present Value (NPV):

$$\text{NPV} = -K_{\text{net}} + \sum_{t=1}^{25} \frac{\text{Savings}_t - \text{O\&M}_t}{(1 + d)^t}$$

Where $\text{Savings}_t = E_t \times \text{Tariff}_1 \times (1 + g_{\text{tariff}})^{t-1}$ ($g_{\text{tariff}} \approx 3.5\%$ annual tariff escalation).

---

### 4. Internal Rate of Return (IRR):

$$\text{NPV}(\text{IRR}) = -K_{\text{net}} + \sum_{t=1}^{25} \frac{\text{Cashflow}_t}{(1 + \text{IRR})^t} = 0$$

Residential rooftop projects consistently deliver an **IRR of 24.0% to 32.5% per annum**, far surpassing fixed deposits (7%) and real estate yields (3-5%).

---

## 4. Bank / NBFC Loan Equated Monthly Installment (EMI)

$$\text{EMI} = \frac{P \times r \times (1 + r)^n}{(1 + r)^n - 1}$$

Where:
- $P$: Principal loan amount ($K_{\text{net}} \times \text{LTV}$, where LTV is typically 80% to 95%).
- $r$: Monthly interest rate ($\text{Annual Rate} / 1200$).
- $n$: Total number of monthly installments ($\text{Tenure Years} \times 12$).
