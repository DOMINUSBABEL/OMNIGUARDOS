# OmniGuardOS: The Edge-Computing Operational Intelligence OS

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Status](https://img.shields.io/badge/status-active-success.svg)
![Environment](https://img.shields.io/badge/env-Node.js%20%7C%20Edge%20AI-brightgreen.svg)

## 📖 Abstract

**OmniGuardOS** is a hardware-agnostic Edge Operational Intelligence OS and IoT security broker. Engineered in modular Node.js, it facilitates local camera/sensor streams (PIR, LPR), Edge AI processing, and real-time dashboard analytics via Socket.io. The CLI features high-resolution terminal styling, while the core daemon processes simulated hardware interrupts, feeding operational metrics into a visual Web interface.

---

## 🏛️ System Architecture

The application is structured into decoupled command-line tools, local processing agents, and a centralized Express/Socket.io gateway.

```mermaid
graph TD
    SensorAgent[Simulated IoT Sensor Agent] -->|Edge Telemetry / WebSockets| EdgeGateway[Edge Gateway server.js]
    EdgeGateway -->|CLI Broker| LocalCLI[OmniGuard CLI cli.js]
    EdgeGateway -->|Real-time Socket.io| WebUI[Operational Web Dashboard]
```

### Key Modules:
1. **OmniGuard CLI (`bin/cli.js`)**: Interactive command-line portal offering launch controls, system diagnostics, and status monitoring using boxen, cfonts, and gradient text formatting.
2. **Edge Gateway Service (`src/server.js`)**: Express server acting as the communication broker, streaming hardware interrupts to web frontends.
3. **Simulated Sensor Agent (`src/agent/simulated_agent.js`)**: Emulates local Edge hardware events (motion detection, license plate scans) and pipes data to the gateway.

---

## 🚀 Getting Started

### Prerequisites:
- **Node.js** (v18 or higher)
- **NPM**

### Setup & Launch:
1. Install system dependencies:
   ```bash
   npm install
   ```
2. Start the core Edge Gateway and Dashboard:
   ```bash
   npm run start
   # or run using the global binary shortcut
   node bin/cli.js start
   ```
3. Check agent status:
   ```bash
   node bin/cli.js status
   ```

Developed under the operational guidelines of the Actagen / Babylon.IA ecosystem.
