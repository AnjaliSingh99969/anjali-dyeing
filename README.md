# AnjaliDyeing — E-commerce Website

Premium textile dyeing services website for **AnjaliDyeing**, with units in **Okhla, Delhi** and **Noida**.

Inspired by [Locofast](https://locofast.com) — clean B2B marketplace style for textile services.

## Features

- **Homepage** — Hero, stats, popular services, features, CTAs
- **Services Catalog** — Filter by category (fabrics, buttons, threads, garments, samples)
- **Service Detail Pages** — Full info, pricing, MOQ, add to cart
- **Shopping Cart** — Add services, adjust quantities, submit quote
- **Quote Request Form** — Custom dyeing quote with all details
- **Contact Page** — Okhla & Noida locations with maps
- **About Page** — Company story and values

## Services Offered

- Fabric & Cloth Dyeing
- Button Dyeing
- Thread & Yarn Dyeing
- Dress & Garment Dyeing
- Sample & Lab-Dip Development
- Custom Color Matching

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Production Build

```bash
npm run build
npm start
```

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React icons

## Customization

- **Services & pricing**: Edit `src/data/services.ts`
- **Office locations**: Edit `src/data/locations.ts`
- **Contact details**: Update phone/email in `src/data/locations.ts` and components
