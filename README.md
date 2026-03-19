# 🛵 SwiftShield — AI-Powered Parametric Income Insurance for Q-Commerce Delivery Partners

> **Protecting the last-mile heroes of India's 10-minute delivery economy.**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 📌 Table of Contents

1. [Project Overview](#project-overview)
2. [Live Demo](#live-demo)
3. [Tech Stack](#tech-stack)
4. [Getting Started](#getting-started)
5. [Project Structure](#project-structure)
6. [Features & Pages](#features--pages)
7. [Mock Data Architecture](#mock-data-architecture)
8. [Weekly Premium Model & Parametric Triggers](#weekly-premium-model--parametric-triggers)
9. [AI/ML Integration Plan](#aiml-integration-plan)
10. [Fraud Detection Architecture](#fraud-detection-architecture)
11. [ESLint & TypeScript](#eslint--typescript)
12. [Roadmap](#roadmap)
13. [Team](#team)

---

## Project Overview

**SwiftShield** is an AI-enabled parametric income insurance platform built exclusively for Q-Commerce delivery partners working with platforms like **Zepto**, **Blinkit**, and **Swiggy Instamart**. These riders operate on hyper-compressed 10–20 minute delivery windows across dense urban geographies, making them disproportionately exposed to sudden income loss from external disruptions.

When heavy rain floods streets, an AQI spike forces city-wide delivery suspensions, or a local curfew shuts down a dark store zone — these riders earn ₹0 that hour. No safety net exists. **SwiftShield changes that.**

**Key Differentiators:**
- ✅ Coverage is strictly for **income loss only** (no health, life, accidents, or vehicle repair)
- ✅ **Weekly premium model** aligned to gig payout cycles (₹29 / ₹59 / ₹99)
- ✅ **Parametric triggers** — no claim forms, no documentation, automatic payouts
- ✅ AI-driven **dynamic risk profiling** per rider, per zone, per week
- ✅ **Fraud detection** via GPS, activity signals, and anomaly scoring

> This repository contains the **frontend-only MVP** built with React + Vite. All data is mocked in-memory — no backend required to run the full application.

---

## Live Demo

> 🔗 [Add your deployment link here — Vercel / Netlify / GitHub Pages]

**Demo credentials (no login required):**
- The app auto-loads with a mock rider profile: **Ravi Kumar · Blinkit · Dharavi Zone 4 · Mumbai**
- All flows (onboarding, policy purchase, claim review, admin dashboard) are completable end-to-end using mock data.

---

## Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| **Framework** | React 18 + Vite 5 | Fast HMR, modern build tooling, team's core skill |
| **Styling** | Tailwind CSS 3 | Utility-first, mobile-first, no CSS bloat |
| **Routing** | React Router v6 | Declarative routing, nested layouts |
| **Charts** | Recharts | React-native, composable, lightweight |
| **Icons** | Lucide React | Consistent, tree-shakeable icon set |
| **Fonts** | DM Sans + Space Grotesk | Premium fintech aesthetic via Google Fonts |
| **State** | React Context + useState | No external state library needed for MVP |
| **Build Tool** | Vite (`@vitejs/plugin-react`) | Uses Oxc for transforms, fastest dev server available |

---

## Getting Started

### Prerequisites

- Node.js **18.x or higher**
- npm 9+ or yarn 1.22+

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-org/swiftshield.git
cd swiftshield

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be running at **http://localhost:5173** with Hot Module Replacement (HMR) enabled.

### Available Scripts

```bash
npm run dev       # Start development server (HMR enabled)
npm run build     # Build for production (outputs to /dist)
npm run preview   # Preview the production build locally
npm run lint      # Run ESLint across the codebase
```

### Vite Plugin Configuration

This project uses the official React plugin for Vite. Two options are available:

- [`@vitejs/plugin-react`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) — uses [Oxc](https://oxc.rs) for fast transforms (**default, currently active**)
- [`@vitejs/plugin-react-swc`](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) — uses [SWC](https://swc.rs/) for transforms (alternative)

To switch to SWC, update `vite.config.js`:
```js
// From:
import react from '@vitejs/plugin-react'
// To:
import react from '@vitejs/plugin-react-swc'
```

---

## Project Structure

```
swiftshield/
├── public/
│   └── favicon.svg
├── src/
│   ├── data/
│   │   └── mockData.js            ← All mock constants (rider, policy, claims, alerts, admin)
│   ├── components/
│   │   ├── Navbar.jsx             ← Top navigation bar
│   │   ├── BottomNav.jsx          ← Mobile bottom tab navigation
│   │   ├── StatusBadge.jsx        ← Reusable status pill (paid / review / rejected)
│   │   ├── KPICard.jsx            ← Summary metric card
│   │   ├── Toast.jsx              ← Auto-dismiss notification system
│   │   ├── TierCard.jsx           ← Insurance plan selection card
│   │   └── DisruptionAlert.jsx    ← Live alert banner component
│   ├── pages/
│   │   ├── Landing.jsx            ← Splash / hero page
│   │   ├── Onboarding.jsx         ← 5-step onboarding flow
│   │   ├── Dashboard.jsx          ← Rider home dashboard
│   │   ├── Policy.jsx             ← Policy management
│   │   ├── Claims.jsx             ← Claims history & details
│   │   ├── Analytics.jsx          ← Earnings insights & charts
│   │   └── Admin.jsx              ← Ops admin dashboard
│   ├── context/
│   │   └── AppContext.jsx         ← Global state: rider, policy, claims, alerts
│   ├── App.jsx                    ← Root component + router config
│   ├── main.jsx                   ← Vite entry point
│   └── index.css                  ← Tailwind directives + global styles
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .eslintrc.cjs
└── package.json
```

---

## Features & Pages

### `/` — Landing Page
Full-screen hero with animated gradient background, trust metrics ticker ("12,000+ riders protected · ₹28L+ payouts disbursed"), and CTAs routing to onboarding or the demo dashboard.

### `/onboarding` — 5-Step Onboarding Flow

| Step | Description |
|------|-------------|
| 1 | Phone number entry + mock OTP verification (auto-fills `1234`) |
| 2 | Basic profile — name, city, delivery platform |
| 3 | KYC — Aadhaar + Platform ID with mock DigiLocker verification |
| 4 | AI Risk Profiling — animated 3-step analysis, risk score gauge (62/100) |
| 5 | Plan selection (Basic ₹29 / Standard ₹59 / Pro ₹99) + mock UPI payment |

### `/dashboard` — Rider Dashboard
Live disruption alert banner (pulsing red when active), 4 KPI cards, 8-week stacked earnings chart (Recharts), live disruption feed, quick actions row, and AI insight card.

### `/policy` — Policy Management
Current policy card, auto-renew toggle, plan upgrade modal, dynamic premium formula explainer with SHAP-style breakdown, and 6-week policy history table.

### `/claims` — Claims History
Filterable claim cards (All / Paid / Under Review / Rejected), expandable claim details showing fraud score bar, trigger data sources, UPI reference, and event timeline.

### `/analytics` — Earnings Insights
Protection rate summary cards, earnings vs. unprotected line chart, disruption heatmap (CSS grid, weekday × time-of-day), claim type pie chart, and 3 AI recommendation cards.

### `/admin` — Ops Dashboard
Platform-wide KPIs (14,820 riders, ₹6.69L premiums, 42.9% loss ratio), zone risk table with color-coded scores, fraud review queue with approve/reject actions, payout volume stacked bar chart, and premium vs. payout trend lines.

---

## Mock Data Architecture

All data lives in `src/data/mockData.js`. No API calls are made anywhere in this MVP.

```js
// Key exports from mockData.js

export const mockRider            // Ravi Kumar · Blinkit · Dharavi Zone 4 · Mumbai
export const mockPolicy           // Standard tier · ₹59/week · ₹1,200 cap · Active
export const mockClaims           // 8 claims: 6 paid, 1 under review, 1 rejected
export const mockAlerts           // 2 live disruption alerts (1 Red, 1 Amber)
export const mockWeeklyEarnings   // 8-week earnings history with protected/lost split
export const mockAdminStats       // Platform ops: 14,820 riders, zone risk map, fraud queue
export const mockTiers            // 3 insurance tiers with features and exclusions
```

Global state is provided via `AppContext` which wraps the entire app and exposes rider profile, active policy, claims list, and live alerts — along with setter functions consumed by all pages.

---

## Weekly Premium Model & Parametric Triggers

### Why Weekly?

Gig workers receive earnings weekly from platforms like Zepto and Blinkit. A monthly premium creates cash flow mismatches. A weekly deduction right after payout is the only viable model for sustained adoption.

### Premium Tiers

| Tier | Weekly Premium | Coverage Cap | Best For |
|------|---------------|--------------|----------|
| Basic | ₹29 | ₹500/week | New riders, low-risk zones |
| Standard | ₹59 | ₹1,200/week | Metro riders, moderate risk |
| Pro | ₹99 | ₹2,500/week | High-disruption zones, peak seasons |

### Dynamic Premium Formula

```
Weekly_Premium = Base_Rate × Zone_Risk_Multiplier × Season_Factor × Rider_History_Factor

Where:
  Base_Rate          = Tier base (₹29 / ₹59 / ₹99)
  Zone_Risk_Mult     = 0.8 – 1.3  (90-day disruption frequency in zone)
  Season_Factor      = 0.9 – 1.4  (Monsoon: 1.4 · Winter Delhi: 1.3 · Summer: 1.2)
  Rider_History      = 0.85 – 1.1 (claim frequency vs. zone peer cohort)
```

### Parametric Triggers (Q-Commerce Specific)

| Disruption | Trigger Threshold | Data Source | Payout Logic |
|------------|------------------|-------------|--------------|
| Heavy Rain | ≥ 50mm rainfall/3hr | IMD API + OpenWeatherMap | Proportional to grounded hours |
| Severe Pollution | AQI ≥ 401 (GRAP Stage 4) | CPCB AQI API + State alerts | Full platform suspension hours |
| Extreme Heat | IMD Red Alert + platform suspension signal | IMD API + Platform API | Suspended hours × hourly rate |
| Flash Flood | Zone waterlogging + road closures | Google Maps API + civic feeds | Full inactive hours |
| Curfew / Bandh | Authority alert + zero assignments >2hr | Authority feeds + Platform API | Zero-assignment window duration |
| Platform Outage | Zero assignments for >3hr across zone | Platform API (mock/real) | Duration × hourly rate |

> At least **2 independent signals** must align before any payout triggers — preventing erroneous or fraudulent claims.

---

## AI/ML Integration Plan

> The ML components below are architected for Phase 2–3. The frontend MVP simulates their outputs via mock data.

### Dynamic Risk Profiling — XGBoost / LightGBM
Trained on zone disruption history, city tier, season, and rider earnings variance. Outputs a Zone Risk Score (0–1) feeding the premium multiplier. SHAP values generate plain-language explanations per rider: *"Your zone had 4 rain events last month — your premium is ₹8 higher this week."*

### Fraud Detection — Isolation Forest
Unsupervised anomaly detection on claims. Monitored signals: GPS location at trigger time, platform assignment data, claim frequency vs. peer cohort in same zone, time-gap between trigger fire and claim submission, cross-platform identity check (duplicate Aadhaar).

```
Fraud Score Bands:
  0  – 40  →  Auto Approve           ✅
  41 – 70  →  Approve + Monitor      🟡
  71 – 90  →  Manual Review          🟠
  91 – 100 →  Auto Reject + Flag     ❌
```

### Trigger Pipeline — Event-Driven Architecture
```
Weather API → Message Queue → Trigger Engine → Geo-fence Match
           → Policy Check → Fraud Scoring → Payout Approval → UPI Transfer
```
Latency target: trigger detection to payout initiation **< 30 minutes** of disruption onset.

### Explainability — SHAP
All AI-driven premium adjustments are explainable to the rider in plain language within the app. Premium adjustments are zone-based and seasonal — never based on personal identity attributes.

---

## Fraud Detection Architecture

```
                  ┌────────────────────────┐
                  │    CLAIM EVENT FIRES    │
                  └───────────┬────────────┘
                              │
             ┌────────────────▼──────────────────┐
             │          RULE-BASED LAYER          │
             │  • Is rider in the affected zone?  │
             │  • Was policy active at event?     │
             │  • Is the trigger window valid?    │
             └────────────────┬──────────────────┘
                              │ PASS
             ┌────────────────▼──────────────────┐
             │        ML ANOMALY DETECTOR         │
             │  • Isolation Forest scoring        │
             │  • Peer cohort comparison          │
             │  • GPS trace validation            │
             └────────────────┬──────────────────┘
                              │
             ┌────────────────▼──────────────────┐
             │         FRAUD SCORE OUTPUT         │
             │   0–40  →  Auto Approve        ✅  │
             │  41–70  →  Approve + Monitor   🟡  │
             │  71–90  →  Manual Review       🟠  │
             │   91+   →  Auto Reject + Flag  ❌  │
             └───────────────────────────────────┘
```

---

## ESLint & TypeScript

### Current ESLint Setup

This project uses a flat ESLint config with React-specific rules. Run linting with:

```bash
npm run lint
```

### Upgrading to TypeScript (Recommended for Production)

The **React Compiler is not enabled** in this template due to its impact on dev and build performance. For a production application, we recommend migrating to TypeScript with type-aware lint rules:

1. Reference the [Vite TypeScript template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts)
2. Integrate [`typescript-eslint`](https://typescript-eslint.io) for type-aware linting
3. To enable the React Compiler, see the [official installation guide](https://react.dev/learn/react-compiler/installation)

Update your `eslint.config.js` for TypeScript:

```js
import tseslint from 'typescript-eslint'
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config({
  extends: [
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.stylisticTypeChecked,
  ],
  plugins: {
    'react-x': reactX,
    'react-dom': reactDom,
  },
  rules: {
    ...reactX.configs['recommended-typescript'].rules,
    ...reactDom.configs.recommended.rules,
  },
})
```

---

## Roadmap

| Phase | Timeline | Status | Deliverables |
|-------|----------|--------|-------------|
| **Phase 1: Ideation & Foundation** | Mar 4 – Mar 20 | ✅ Complete | README, persona research, system design, frontend MVP |
| **Phase 2: Core Backend Build** | Mar 21 – Apr 3 | 🔲 Upcoming | Node.js API, FastAPI ML service, PostgreSQL schema, policy engine |
| **Phase 3: Intelligence & Automation** | Apr 4 – Apr 17 | 🔲 Upcoming | XGBoost risk model, trigger pipeline, Isolation Forest fraud detector |
| **Phase 4: Integration & Polish** | Apr 18 – May 1 | 🔲 Upcoming | Weather/AQI/Maps API integrations, Razorpay payout sandbox, demo video |

---

## Compliance & Ethical Considerations

- **IRDAI Compliance** — Operates under the IRDAI Sandbox framework for InsurTech pilots
- **Data Privacy** — Rider GPS and earnings data processed under consent, compliant with DPDP Act 2023
- **Explainability** — All AI premium adjustments are explained to the rider in plain language
- **No Discrimination** — Adjustments are zone-based and seasonal only; never based on personal identity

**Hard Exclusions (by design):**
- ❌ No health insurance payouts
- ❌ No accident or injury coverage
- ❌ No vehicle repair reimbursements
- ❌ No coverage for voluntary non-working periods

---

## Team

| Name | Role | GitHub |
|------|------|--------|
| *(Add name)* | Frontend / React | @username |
| *(Add name)* | Backend / Node.js | @username |
| *(Add name)* | ML / Python | @username |
| *(Add name)* | Product / Design | @username |

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

*SwiftShield — Because every delivery matters, and so does every rupee.*

