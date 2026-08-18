# Smart IoT Product Design & Inverter Telemetry Architecture

## 1. System Architecture Overview

The **SolarPulse Smart IoT Ecosystem** bridges rooftop hardware (solar PV modules, hybrid/string inverters, bidirectional smart meters) with a cloud-native time-series analytics engine and an intuitive consumer mobile companion app.

```mermaid
graph TD
    A[Solar PV Array] -->|DC String Power| B[Solar Inverter]
    B -->|RS485 / Modbus RTU| C[Smart IoT Gateway Dongle]
    C -->|MQTT over TLS 1.3 / 4G LTE-M| D[Cloud IoT Ingestion Broker]
    D --> E[Time-Series DB & Analytics Engine]
    E --> F[AI Predictive Soiling & Fault Detection]
    E --> G[Homeowner Mobile App]
    E --> H[EPC Fleet Monitoring Dashboard]
```

---

## 2. Edge Hardware & Communication Layer

### Hardware Specifications:
- **Processor**: Dual-core ESP32-S3 / ARM Cortex-M4 running FreeRTOS with secure boot.
- **Physical Interface**: Isolated RS485 transceiver (half-duplex) with 15kV ESD protection.
- **Inverter Protocol Support**: Modbus RTU master compliant with SunSpec Alliance protocols (compatible with Growatt, Solis, Sungrow, GoodWe, Microtek, Havells, Luminous).
- **Dual Connectivity**:
  - Primary: Wi-Fi 802.11 b/g/n (2.4 GHz) with WPA3 security.
  - Secondary / Failover: Integrated 4G LTE-M / NB-IoT eSIM with automatic roaming across Airtel/Jio networks.
- **Edge Storage**: 32MB SPI Flash for local telemetry caching during network blackouts (up to 30 days of offline data).

---

## 3. Data Telemetry Parameters (30-Second Cadence)

| Parameter Code | Description | Data Type | Units | Nominal Operating Range |
| :--- | :--- | :--- | :--- | :--- |
| `V_DC_1` | String 1 DC Voltage | Float32 | Volts (V) | 280.0 – 480.0 V |
| `I_DC_1` | String 1 DC Current | Float32 | Amperes (A) | 0.0 – 13.5 A |
| `P_PV_TOTAL`| Instantaneous Solar PV Power | Float32 | Kilowatts (kW) | 0.0 – 10.0 kW |
| `V_AC_L1` | Grid Phase 1 AC Voltage | Float32 | Volts (V) | 220.0 – 245.0 V |
| `F_AC` | Grid Frequency | Float32 | Hertz (Hz) | 49.80 – 50.20 Hz |
| `E_TODAY` | Accumulated Daily Energy Yield | Float32 | Kilowatt-hours (kWh) | 0.0 – 45.0 kWh |
| `T_INV` | Inverter Internal Heat Sink Temp | Float32 | Celsius (°C) | 25.0 – 65.0 °C |
| `EFF_INV` | MPPT Inversion Efficiency | Float32 | Percentage (%) | 97.5 – 98.8 % |
| `NET_EXPORT`| Bi-directional Grid Export Rate | Float32 | Kilowatts (kW) | -5.0 to +10.0 kW |

---

## 4. AI Predictive Soiling & Cleaning Optimization Algorithm

Dust, particulate matter (PM2.5/PM10), and avian residue reduce optical transmittance on PV surfaces, costing residential owners **15% to 25% of annual power output**.

### Soiling Ratio (SR) Computation:

$$\text{SR}(t) = \frac{P_{\text{actual}}(t)}{P_{\text{model}}(G_{\text{sat}}(t), T_{\text{cell}}(t))}$$

Where:
- $P_{\text{actual}}(t)$: Measured instantaneous DC power from inverter telemetry.
- $G_{\text{sat}}(t)$: Real-time solar irradiance fetched from satellite API for the precise GPS rooftop coordinates.
- $T_{\text{cell}}(t)$: Ambient-corrected PV cell temperature estimated via module thermal equation:

$$T_{\text{cell}} = T_{\text{ambient}} + \left(\frac{\text{NOCT} - 20}{800}\right) \times G_{\text{sat}}$$

### Decision Engine & Action Trigger:
1. When $\text{SR}(t) < 0.82$ for 3 consecutive days during clear-sky conditions:
   - System flags a **High Soiling Event**.
   - Calculates financial loss: $\Delta \text{Revenue} = (1 - \text{SR}) \times \text{Expected Gen} \times \text{Tariff}$.
   - Triggers mobile push notification: *"Your solar panels have accumulated dust, causing a ₹64/day revenue loss. Click here to schedule a certified water wash."*

---

## 5. Consumer Mobile App Companion Features

1. **Live Energy Flow Diagram**: Visual animation of power streaming from rooftop solar into domestic appliances and surplus flowing back into the DISCOM grid.
2. **Rupee Earnings Ledger**: Real-time monetary valuation of generated green electricity and cumulative DISCOM billing credits.
3. **Smart Appliance Scheduling**: Recommends optimal daytime windows for running high-load appliances (washing machines, dishwashers, EV chargers, water pumps) to achieve **₹0 marginal cost**.
4. **DISCOM Net Metering Reconciliation**: Direct comparison between inverter-logged export energy and DISCOM monthly electricity bill to dispute metering discrepancies.
5. **One-Tap AMC Support**: Instant technician booking with GPS-tracked service arrival and post-service photo verification.
