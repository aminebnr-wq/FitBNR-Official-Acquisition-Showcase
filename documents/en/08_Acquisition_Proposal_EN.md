# FitBNR — Acquisition Proposal & Technical Partnership (English)

> **Proposition**: *Acquire FitBNR and take ownership of its agreed intellectual property and commercial potential, with the original developer available for continued development and technical support.*

---

## 1. Executive Deal Overview

This proposal outlines the complete acquisition of **FitBNR** (`com.fitriq.fitbnr`, **v1.9.2 / versionCode 17**), a native Android fitness, strength training, and AI-assisted nutrition application built in Kotlin and Jetpack Compose.

- **Seller / Original Developer**: Original creator and sole architect of the FitBNR codebase.
- **Buyer Profile**: Mobile app investors, fitness entrepreneurs, gym/health brands, or software companies seeking a high-craft bilingual Android fitness product ready for Google Play launch and monetization.
- **Disclosure**: FitBNR is currently distributed directly as an APK (`amndev.xyz/fitbnr`). It is not yet published on Google Play and does not claim active paying users or verified revenue.

---

## 2. Transaction Scope & Handover Components

Subject to a mutually executed Acquisition Agreement:

1. **Full Source Code Transfer**: Complete Android codebase (`app/`), Gradle build scripts, custom Compose components, ViewModels, repositories, and utility engines.
2. **Agreed Intellectual Property & Commercial Exploitation Rights**: Exclusive right for the buyer to brand, publish, operate, modify, and monetize FitBNR commercially worldwide.
3. **Branding & Visual Assets**: Custom FitBNR logo (`fitbnr-logo.png`), launcher icon assets, dual color palettes (`FitNightPalette` & `FitDayPalette`), and **56 custom `.webp` exercise illustrations**.
4. **Documentation & Architecture Guides**: Full technical documentation, Firestore schema overview, and marketing/pitch assets in `FITBNR_MARKETING/`.
5. **Backend & Infrastructure Handover Guidance**: Complete `firestore.rules` and data-model handover so the buyer can deploy cleanly onto their own Firebase, Gemini, and Groq accounts.
6. **App Signing & Deployment Assistance**: Secure, private handover of the release signing keystore (`fitbnr-release.jks`) and credentials **only after the agreed transaction is executed** (never via public repositories), plus `.aab` release build guidance.
7. **Technical Onboarding**: Structured codebase walkthrough sessions for the buyer or their engineering team.

---

## 3. IP Ownership vs. Third-Party Licenses (Important Distinction)

To ensure full legal clarity during due diligence:
- **Buyer Acquires**: Full agreed ownership of all **custom-written FitBNR Kotlin/Compose source code**, UI layouts, custom vector anatomical body maps, business logic, and custom branding assets created by the developer.
- **Subject to Third-Party Terms (Not Owned by Seller)**:
  - Open-source AndroidX, Jetpack Compose, Kotlin, and Material libraries (Apache 2.0 / MIT).
  - Third-party cloud & AI services: **Google Firebase** (Auth/Firestore), **Google Gemini API**, and **Groq API**, which the buyer operates under their own accounts and respective provider terms of service.
  - Exercise `.webp` illustration assets: Buyer should verify commercial licensing coverage or replace/refresh any desired assets prior to large-scale Play Store marketing.
  - Naming/Trademarks: No formal trademark registration is claimed for "FitBNR"; the buyer is free to keep the name or rebrand before Google Play launch.

---

## 4. Continued Role: Original Developer & Technical Partner

The seller is available post-acquisition as **Original Developer & Technical Partner** under separate, paid commercial terms. Retaining the original developer eliminates onboarding friction and accelerates time-to-market on Google Play.

### Optional Post-Acquisition Cooperation Models (Negotiated Separately)

| Model | Structure | Best Suited For |
| :--- | :--- | :--- |
| **A. Monthly Maintenance Retainer** | Fixed monthly fee for bug fixes, OS/targetSdk updates, Firebase monitoring, and minor UI tweaks | Buyers focused on marketing who want reliable technical peace of mind |
| **B. Paid Feature Development** | Scoped milestones (e.g., Google Play Billing, Backend AI Proxy, Health Connect, Wear OS) | Buyers expanding FitBNR into a full subscription SaaS |
| **C. Hourly Technical Consulting** | On-demand engineering/architecture support billed hourly | Buyers with an internal team needing fast guidance |
| **D. Long-Term Development Partnership** | Ongoing product engineering partnership (retainer + milestone bonuses or agreed revenue-share hybrid) | Strategic partners scaling FitBNR multi-platform |
| **E. Fixed-Price Update Packages** | Pre-agreed fixed price per release package (e.g., "Play Store Launch Readiness Pack" or "v2.0 Coach Portal") | Buyers preferring predictable per-deliverable budgeting |

*(Note: All post-acquisition development, feature additions, and ongoing support are billed separately under agreed terms; unlimited free updates or support are not included.)*

### Why Retain the Original Developer?
- **Zero Learning Curve**: Deep familiarity with all 70+ Kotlin files, Compose state flows, and Firestore transactions.
- **Faster Play Store Launch**: Can execute Play Store readiness tasks (removing sideload OTA, adding Google Play Billing, configuring AI key proxy, enabling R8) in days rather than weeks.
- **Architectural Continuity**: Prevents regressions across complex modules like the 3-Head Deltoid Recovery Engine and Multi-AI Nutrition failover.

---

## 5. Buyer FAQ

- **Q: Does FitBNR currently have active users or revenue?**  
  A: No verified user traction or revenue is claimed. FitBNR is offered as a complete, feature-rich product and codebase ready for the buyer's launch and monetization.
- **Q: Is it ready for Google Play today?**  
  A: The core app is `targetSdk 34` and builds cleanly, but Play Store submission requires removing the sideload OTA updater (`REQUEST_INSTALL_PACKAGES`), moving AI keys to a backend proxy, adding a Privacy Policy URL, and integrating Play Billing if monetizing via subscriptions.
- **Q: Can we rebrand FitBNR under our own company/gym name?**  
  A: Yes. Package ID, app name, logo, and theme colors (`Color.kt`) are cleanly centralized and straightforward to rebrand before Play Store publication.
- **Q: Is iOS supported?**  
  A: Currently FitBNR is native Android (Kotlin + Jetpack Compose). An iOS version (SwiftUI or Kotlin Multiplatform shared domain layer) can be scoped as a paid post-acquisition milestone.

---

## 6. Contact & Next Steps

> **Configurable Contact Section**: Update `fitbnr-showcase/assets/js/config.js` (or this section) with the seller's active email, LinkedIn/portfolio URL, and optional WhatsApp number prior to public sharing.

- **Role**: Original Developer & Technical Partner (FitBNR)
- **Preferred Channel**: Email / LinkedIn Inquiry (configurable at deployment)

**Suggested Next Steps**: Schedule a live technical demo & codebase walkthrough → Review due-diligence checklist → Agree on acquisition price & optional post-acquisition engineering model.
