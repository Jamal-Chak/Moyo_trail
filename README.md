# 🏕️ MOYO Trail

> *The Heart of African Adventure*

**MOYO Trail** is a pan-African outdoor & camping e-commerce platform headquartered in South Africa. Built to serve campers, overlanders, hikers, and explorers across the African continent.

---

## 🌍 About

**MOYO** means "Heart" in Swahili, and **Trail** represents the journey and adventure that awaits. Together, MOYO Trail embodies the spirit of African exploration — premium outdoor gear built for African landscapes.

### Target Audience
- 🏕️ **Campers** — Weekend warriors and wilderness enthusiasts
- 🚗 **Overlanders** — Cross-country adventurers
- 🥾 **Hikers** — Trail explorers and mountain climbers
- 👨‍👩‍👧‍👦 **Families & Explorers** — Outdoor bonding and discovery

---

## ✨ Key Features

- **African-First Design** — Optimized for African connectivity, payments, and logistics
- **Multi-Country Shipping** — South Africa, Zimbabwe, Kenya, Nigeria, and more
- **Local Payment Gateways** — Flutterwave, Paystack, and Stripe integration
- **Mobile-First UX** — Designed for the majority of African mobile users
- **Low-Bandwidth Friendly** — Fast and accessible on slower connections
- **WhatsApp Support** — Direct customer communication

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, shadcn/ui |
| **Database** | Supabase (PostgreSQL), Prisma ORM |
| **Payments** | Flutterwave, Paystack, Stripe |
| **Hosting** | Vercel, Cloudflare CDN |
| **Auth** | Supabase Authentication |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account
- Flutterwave account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-org/moyo-trail.git
   cd moyo-trail
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Copy `.env.local.example` to `.env.local` and fill in your credentials:
   ```bash
   cp .env.local.example .env.local
   ```
   
   See [SETUP.md](./SETUP.md) for detailed instructions.

4. **Set up the database**
   ```bash
   npm run db:push    # Push schema to database
   npm run db:seed    # Seed initial data
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Project Structure

```
/app              → Next.js App Router pages
  /(public)       → Public pages (home, about, contact)
  /(shop)         → Shop pages (products, categories, cart)
  /(auth)         → Authentication pages
  /(dashboard)    → Admin dashboard
/components       → Reusable UI components
/lib              → Utilities, services, and helpers
/prisma           → Database schema and migrations
/public           → Static assets
/types            → TypeScript type definitions
```

---

## 📦 Product Categories

- 🏕️ Tents & Shelters
- 🛏️ Sleeping Bags & Mats
- 🔥 Camp Stoves & Cooking
- ☀️ Solar Lights & Power
- 🎒 Backpacks & Bags
- And more...

---

## 🌐 Supported Countries

| Country | Currency | Status |
|---------|----------|--------|
| 🇿🇦 South Africa | ZAR | Primary |
| 🇿🇼 Zimbabwe | USD | Supported |
| 🇰🇪 Kenya | KES | Supported |
| 🇳🇬 Nigeria | NGN | Supported |

---

## 📄 Documentation

- [SETUP.md](./SETUP.md) — Environment setup guide
- [moyo_trail_todo.md](./moyo_trail_todo.md) — Full project roadmap
- [cost_breakdown.md](./cost_breakdown.md) — Budget estimates

---

## 📜 License

This project is proprietary. All rights reserved.

---

**MOYO Trail** — *The Heart of African Adventure* 🌍🏕️
