# Keel Crypto Risk Watch

Build a single-page landing for "[PRODUCT]", a fictional app that tracks a crypto
portfolio across exchanges and sends plain-English risk alerts. Goal: free 14-day
trial signups. Concept project — no fake testimonials, user counts or return figures.

Visual direction: editorial Swiss style. Off-white background (#F4F2EE), near-black
text, ONE accent color (signal orange #FF5A1F) used only for CTAs and key numbers.
Big tight grotesk headlines (Inter Tight 800), mono for labels (JetBrains Mono).
Hard 1px rules and grids instead of cards with shadows. NO gradients, NO purple,
NO emoji, NO glassmorphism, NO generic stock icons — use simple line SVGs.



Sections:
1. Nav: logo wordmark + "Start free trial" button.
2. Hero: headline "Know your risk before the market does." + subhead, email field +
   CTA, a product mockup of the dashboard built in HTML (allocation bar, 3 alerts
   list) — not an image.
3. Three-column "How it works" (Connect → Monitor → Get alerted).
4. Feature rows alternating text / small UI mockup (alerts, fees report, tax export).
5. Pricing: Free / Pro [YOUR PRICE] / Team [YOUR PRICE], Pro highlighted, monthly-yearly toggle.
6. FAQ accordion (6 items), final CTA band, footer with "Not financial advice" disclaimer.

Technical: fully responsive with a sticky bottom CTA on mobile, semantic HTML,
accessible labels, lazy-loaded images, fast. Put all copy in one constants file.
Add a dataLayer helper and fire events: cta_click {location}, form_start,
trial_signup, pricing_toggle {period}. Form posts to an env var WEBHOOK_URL.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://keel-crypto-risk-watch.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/5d6a4ba1-0f9d-4bf0-8e6f-ca317b075a19).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
