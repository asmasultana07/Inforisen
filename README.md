# Inforisen — SMM Panel Landing Page

A responsive frontend landing page for **Inforisen**, built with Next.js, React, and Tailwind CSS based on the design screens in `public/pages/`.

## Tech Stack

- **Next.js** `16.5.1`  
- **React** `19.3.1`
- **Tailwind CSS** `4.3.3`  

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Build & lint**

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Project Structure

```text
inforisen/
├── public/
│   ├── asset/            # Hero graphics, platform icons, and advantage icons
│   └── pages/             
└── src/
    ├── app/
    │   ├── globals.css   # Tailwind CSS import, custom animations, and utilities
    │   ├── layout.jsx    # Root layout, metadata, and Google Fonts (Inter & Geist)
    │   └── page.jsx      # Home route entry point
    ├── components/
    │   ├── ui/           # Shared headers, buttons, scroll reveal, and accordion
    │   ├── Navbar.jsx
    │   ├── Hero.jsx
    │   ├── GlobalPlatform.jsx
    │   ├── SmmServices.jsx
    │   ├── HowItWorks.jsx
    │   ├── PaymentOrbit.jsx
    │   ├── KeyFeatures.jsx
    │   ├── StorySection.jsx
    │   ├── AdvantagesGrid.jsx
    │   ├── BenefitsAccordion.jsx
    │   ├── AffiliateBanner.jsx
    │   ├── TrustBadges.jsx
    │   ├── TestimonialsSlider.jsx
    │   ├── CountriesSection.jsx
    │   ├── FaqSection.jsx
    │   ├── BlogSection.jsx
    │   ├── PaymentGateways.jsx
    │   ├── Footer.jsx
    │   ├── AuthModal.jsx
    │   └── LandingPageClient.jsx
    └── data/
        └── landingData.js # Centralized copy, stats, services, FAQs, and payment lists
```


- **Responsive Design**: Adapts cleanly across mobile, tablet, and desktop screens, including a collapsible mobile navigation menu.
