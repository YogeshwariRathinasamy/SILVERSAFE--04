# SilverSafe

**SilverSafe** is an accessible, senior-friendly safety, legal awareness, and emergency assistance web/Android application built for users in India.

## App Details

| Field | Value |
| --- | --- |
| **App Name** | SilverSafe |
| **App ID** | `com.silversafe.app` |
| **Version** | `0.1.0` |
| **Platform** | Web / PWA / Android (Capacitor + Gradle) |
| **Repository** | https://github.com/YogeshwariRathinasamy/SILVERSAFE--04.git |
| **APK Builds (CI)** | https://github.com/YogeshwariRathinasamy/SILVERSAFE--04/actions |

## End Users

- **Senior Citizens** — simple, high-contrast daily check-ins, medication reminders, elder rights, and one-tap emergency calling.
- **Caregivers & Family Members** — quick visibility into daily safety status and trusted contact coordination.
- **Women & General Citizens** — 24/7 Indian helpline directory, women safety tips, cybersecurity awareness, and complaint filing guidance.

## Features

- **Design System & Custom Logo** — accessible, senior-friendly theme with SVG shield logo and favicon.
- **Welcome, Login & Sign Up** — onboarding flow with Senior / Caregiver role toggle and form validation.
- **Home & Main Dashboard** — daily check-in, medication reminders, activity timeline, safety streak, and SOS button.
- **Navigation** — connected navigation across all 16 HTML pages.
- **Indian Legal Information** — Senior Citizens Act 2007, DPDP Act 2023 privacy summary, and national helplines.
- **Basic Legal Rights** — Fundamental Rights, free legal aid (Article 39A / NALSA), RTI Act 2005, and consumer rights.
- **Women Safety** — 24/7 helplines (`181`, `1091`, `112`, NCW), travel safety tips, and Zero FIR guidance.
- **Cybersecurity Awareness** — OTP/KYC/phishing scam prevention, digital safety checklist, and `1930` Cyber Crime Helpline.
- **Emergency Contacts** — one-tap `tel:` links for `112`, `108`, `100`, `101`, `14567`, `181`, `1930`, and personal contacts.
- **Search** — instant keyword search across pages, helplines, legal rights, and safety tips.
- **Information Categories** — structured topic hub backed by `data/categories.json`.
- **Complaints Guidance & Bookmarks** — step-by-step complaint guides with `localStorage` bookmark saving and custom bookmark manager.
- **Feedback** — rating and feedback submission form saved locally.
- **Database Service Layer** — modular `SilverSafeDB` adapter (`localStorage` by default, ready for Supabase/Firebase/REST).
- **Input Validation & Security** — email/Indian phone validation, XSS escaping, input sanitization, and contact masking.
- **Automated Testing** — Node.js test suite (`tests/run-tests.js`) covering all pages, data, and utilities.
- **Android Build (Capacitor + Gradle)** — PWA manifest, offline service worker, `build-gradle.ps1`, and automated GitHub Actions APK workflow.

## Technical Flow

```mermaid
flowchart LR
    A["Welcome Page"] --> B["Login / Sign Up"]
    B --> C["Validation & Security Utils"]
    C --> D["Home & Main Dashboard"]
    D --> E["Emergency Contacts & SOS"]
    D --> F["Legal, Rights, Women & Cyber Safety"]
    D --> G["Search, Categories & Complaints"]
    G --> H["Bookmarks & Feedback"]
    H --> I["SilverSafeDB (localStorage / Remote API)"]
    I --> J["Capacitor + Gradle (Android APK)"]
```

## Project Structure

```
SILVERSAFE--04/
├── .github/
│   └── workflows/
│       └── build-apk.yml          # GitHub Actions workflow (Capacitor + Gradle APK)
├── README.md                      # Project overview & documentation
└── silversafe/
    ├── index.html                 # Main landing & overview page
    ├── package.json               # Project metadata and scripts
    ├── capacitor.config.json      # Capacitor Android app config (com.silversafe.app)
    ├── manifest.json              # PWA manifest for mobile install
    ├── service-worker.js          # Offline caching service worker
    ├── build-gradle.ps1           # Local Gradle APK build script
    ├── data/
    │   └── categories.json        # Structured information categories
    ├── docs/
    │   ├── android.md             # Android & Capacitor build guide
    │   ├── database.md            # Database schema & remote adapter guide
    │   └── security.md            # Client-side security guidelines
    ├── public/
    │   ├── icons/
    │   │   ├── silversafe-logo.svg
    │   │   └── favicon.svg
    │   └── images/
    ├── src/
    │   ├── app.js                 # Core application entry point
    │   ├── components/
    │   ├── pages/                 # 15 feature pages (welcome, login, signup, home,
    │   │                          # dashboard, legal, rights, women-safety, cyber-security,
    │   │                          # emergency-contacts, search, categories, complaints,
    │   │                          # bookmarks, feedback)
    │   ├── services/
    │   │   └── database.js        # Unified database service layer
    │   ├── styles/                # Modular CSS (theme, components, welcome, auth, home, dashboard)
    │   └── utils/                 # search.js, bookmarks.js, validation.js, security.js
    └── tests/
        └── run-tests.js           # Automated verification suite
```

## Getting Started

### Run Locally (Web Preview)
Open `silversafe/index.html` in a browser, or run a local server inside `silversafe/`:
```bash
npm start
```

### Run Tests
```bash
node silversafe/tests/run-tests.js
```

### Build Android APK (Gradle)
- **Cloud (Automatic):** Go to **Actions → Build SilverSafe Android APK → Artifacts → `SilverSafe-APK`**.
- **Local:** Run `silversafe/build-gradle.ps1` (requires Node.js, Java 21, and Android SDK).

## Repository Link

- **GitHub:** https://github.com/YogeshwariRathinasamy/SILVERSAFE--04.git
