# MOYO Trail - E-Commerce Platform

**The Heart of African Adventure**

Premium outdoor and camping gear e-commerce platform built for African adventurers, designed with Next.js 15 and optimized for African connectivity, payments, and logistics.

## 🌍 About

MOYO Trail is a pan-African e-commerce platform offering premium outdoor gear specifically tested and designed for African conditions. From the Kalahari Desert to Kilimanjaro, we equip adventurers across the continent.

## ✨ Features

### Implemented ✅
- **Enhanced Shopping Experience**
  - Real-time product search with debouncing
  - Category filtering and product sorting
  - Breadcrumb navigation
  - Loading skeletons for smooth UX
  - Stock indicators and featured badges

- **Legal Compliance**
  - Terms & Conditions
  - Privacy Policy (POPIA compliant)
  - Detailed Shipping Policy (8+ African countries)
  - Comprehensive Refund & Returns Policy
  - FAQ with accordion UI

- **SEO Optimized**
  - Dynamic sitemap generation
  - Structured data (JSON-LD)
  - Meta tags and Open Graph
  - Robots.txt configuration

- **User Engagement**
  - Newsletter signup form
  - WhatsApp support button
  - Responsive design (mobile-first)

- **Cart & Checkout**
  - Persistent cart with Zustand
  - Product detail pages
  - Checkout flow

- **Database Ready**
  - Complete Prisma schema
  - Support for Products, Orders, Users, Reviews, Inventory

### Planned 🚧
- Supabase integration
- User authentication (email/OTP)
- Payment processing (Paystack, Flutterwave, Stripe)
- Admin dashboard
- Order management
- Product reviews system
- Wishlist functionality

## 🛠 Tech Stack

- **Framework:** Next.js 15 (App Router) with Turbopack
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** Custom components + shadcn/ui patterns
- **Icons:** Lucide React
- **Animations:** Framer Motion
- **State Management:** Zustand
- **Database (Planned):** PostgreSQL via Prisma
- **Auth (Planned):** Supabase Auth
- **Payments (Planned):** Paystack, Flutterwave, Stripe

## 📦 Installation

```bash
# Clone the repository
git clone <repository-url>
cd moyo-trail

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
moyo-trail/
├── app/                    # Next.js app directory
│   ├── (routes)/          # Page routes
│   ├── api/               # API routes (planned)
│   ├── legal/             # Legal pages
│   └── shop/              # Shop pages
├── components/
│   ├── layout/            # Header, Footer
│   ├── product/           # Product cards, skeletons
│   └── ui/                # Reusable UI components
├── lib/
│   ├── data/              # Mock data (products, categories)
│   ├── store/             # Zustand stores
│   ├── metadata.ts        # SEO utilities
│   └── utils.ts           # Helper functions
├── prisma/
│   └── schema.prisma      # Database schema
└── public/                # Static assets
```

## 🚀 Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
```

## 🗄️ Database Setup (When Ready)

1. **Set up PostgreSQL database** (Supabase recommended)

2. **Configure environment variables:**
   ```env
  DATABASE_URL="postgresql://user:password@localhost:5432/moyo_trail"
   ```

3. **Run Prisma migrations:**
   ```bash
   npx prisma migrate dev --name init
   npx prisma generate
   ```

4. **Seed initial data:**
   ```bash
   npx prisma db seed
   ```

## 💳 Payment Integration (Planned)

The platform supports multiple payment gateways:

- **Paystack** - Primary for South African customers
- **Flutterwave** - Pan-African payments
- **Stripe** - International cards

Add API keys to `.env.local`:
```env
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=pk_test_xxx
PAYSTACK_SECRET_KEY=sk_test_xxx
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Configure environment variables
4. Deploy

```bash
vercel --prod
```

### Environment Variables

Required for production:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXT_PUBLIC_SITE_URL` - Your domain (e.g., https://moyotrail.africa)
- Payment gateway API keys (when implementing payments)

## 🧪 Testing

```bash
# Run all tests (when implemented)
npm test

# Type checking
npm run type-check

# Linting
npm run lint
```

## 📝 Development Notes

### Current Data Source
- Products and categories are currently mock data in `lib/data/products.ts`
- Cart persists to localStorage via Zustand
- Ready to migrate to database when credentials are provided

### Next Development Steps
1. Set up Supabase project
2. Configure authentication
3. Migrate product data to database
4. Implement payment integration
5. Build admin dashboard
6. Add product reviews
7. Implement order management

## 🚢 Shipping Coverage

- 🇿🇦 **South Africa** - Nationwide (FREE over R1,000)
- 🇿🇼 **Zimbabwe**
- 🇰🇪 **Kenya**
- 🇳🇬 **Nigeria**
- Plus: Botswana, Namibia, Zambia, Tanzania

## 📄 License

Private - All rights reserved

## 🤝 Contributing

This is a private project. Contact the team for collaboration opportunities.

## 📞 Support

- **Email:** support@moyotrail.africa
- **WhatsApp:** Available via floating button on site
- **Hours:** Monday - Friday, 9:00 AM - 5:00 PM SAST

---

**MOYO Trail** - *The Heart of African Adventure* 🏕️
