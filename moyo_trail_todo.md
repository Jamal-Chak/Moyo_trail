# MOYO Trail – TODO.md

This document is the **single source of truth** for the MOYO Trail engineering, design, and operations team.  
It defines **what to build, how to build it, and the expected outcome** for each phase.

MOYO Trail is a **pan‑African outdoor & camping e‑commerce platform**, headquartered in South Africa, built with **Next.js** and optimized for African connectivity, payments, and logistics.

---

## 0. CORE PRINCIPLES (READ FIRST)

- Minimalistic, modern, fast UI
- Mobile‑first (majority of African users)
- Low‑bandwidth friendly
- SEO‑driven architecture
- Scalable to multiple African countries
- Hard‑coded layouts where possible (no heavy page builders)

---

## 1. BRAND & PRODUCT DIRECTION

**Goal:** Ensure everyone builds toward the same vision.

### Deliverables
- Clear brand positioning
- Consistent tone, visuals, and UX

### Tasks
- [ ] Brand name: **MOYO Trail** (final)
- [ ] Brand meaning: *Moyo = Heart; Trail = Journey & Adventure*
- [ ] Positioning statement:
  > Premium African outdoor gear built for African landscapes.
- [ ] Define primary audience:
  - Campers
  - Overlanders
  - Hikers
  - Families & explorers
- [ ] Select final tagline
  - The Heart of African Adventure

---

## 2. BUSINESS, LEGAL & DOMAIN SETUP

**Goal:** Make the platform legally compliant and production‑ready.

### Tasks
- [ ] Register domains
  - moyotrail.africa (primary)
  - moyotrail.com (redirect)
- [ ] South African business registration completed
- [ ] Business bank account opened
- [ ] Cross‑border payment compliance confirmed
- [ ] Legal pages written and reviewed:
  - Terms & Conditions
  - Privacy Policy (POPIA)
  - Shipping Policy
  - Refund Policy

---

## 3. DESIGN SYSTEM & UX

**Goal:** A clean, premium, African‑inspired UI that feels modern and trustworthy.

### Design Rules
- Neutral earth tones
- Generous white space
- Large typography
- Subtle animations only

### Tasks
- [ ] Final color palette defined
- [ ] Typography selected
  - Body: Inter / Satoshi
  - Headings: Space Grotesk
- [ ] Logo finalized (text‑first)
- [ ] UI component set designed:
  - Buttons
  - Inputs
  - Cards
  - Product tiles
  - Navigation (desktop & mobile)

---

## 4. TECH STACK (MANDATORY)

**Goal:** Use a stable, scalable, and modern stack.

### Frontend
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion

### Backend & Services
- Supabase
  - Authentication
  - PostgreSQL database
  - File storage
- Prisma ORM

### Payments
- Paystack
- Flutterwave
- Stripe (international cards)

### Hosting & DevOps
- GitHub (main + develop branches)
- Vercel (production + preview deployments)
- Cloudflare CDN

---

## 5. PROJECT STRUCTURE

**Goal:** Maintain a clean, scalable codebase.

### Required Structure

```
/app
  /(public)
  /(shop)
  /(auth)
  /(dashboard)
/components
/lib
/hooks
/styles
/prisma
```

### Tasks
- [ ] Initialize Next.js app
- [ ] Configure TypeScript strict mode
- [ ] Setup Tailwind & shadcn/ui
- [ ] ESLint + Prettier configured
- [ ] Environment variables secured

---

## 6. DATABASE & DATA MODELS

**Goal:** Support products, orders, payments, and multi‑country shipping.

### Core Models
- User
- Product
- Category
- Inventory
- Order
- OrderItem
- Payment
- ShippingCountry

### Tasks
- [ ] Define schema using Prisma
- [ ] Enable row‑level security
- [ ] Admin‑only access rules

---

## 7. CORE PLATFORM FEATURES

### Authentication
**Goal:** Secure and simple access.
- [ ] Email & password login
- [ ] OTP login
- [ ] Admin roles

### Storefront
**Goal:** Fast browsing and clear purchasing.
- [ ] Homepage
- [ ] Product listing pages
- [ ] Product detail pages
- [ ] Category filtering
- [ ] Search

### Cart & Checkout
**Goal:** Smooth checkout across African countries.
- [ ] Add to cart
- [ ] Persistent cart
- [ ] Country selection
- [ ] Shipping calculation
- [ ] Payment processing
- [ ] Order confirmation

### Admin Dashboard
**Goal:** Non‑technical management.
- [ ] Product CRUD
- [ ] Inventory updates
- [ ] Order status updates
- [ ] Shipping rate management

---

## 8. CONTENT & SEO

**Goal:** Organic traffic across Africa.

### Tasks
- [ ] SEO defaults configured
- [ ] Meta tags per page
- [ ] Sitemap & robots.txt
- [ ] OpenGraph images

### Pages
- [ ] About MOYO Trail
- [ ] Our Story (Chirandu Moyo inspiration)
- [ ] Contact page
- [ ] Shipping & Returns

### Country Pages
- [ ] South Africa
- [ ] Zimbabwe
- [ ] Kenya
- [ ] Nigeria

---

## 9. SUPPLY & INVENTORY

**Goal:** Controlled growth and stock reliability.

### Tasks
- [ ] Identify SA wholesalers
- [ ] Identify OEM suppliers
- [ ] Select initial SKUs:
  - Tents
  - Sleeping bags
  - Camp stoves
  - Solar lights
  - Backpacks
- [ ] Pricing strategy finalized
- [ ] Stock thresholds defined

---

## 10. LOGISTICS & SHIPPING

**Goal:** Reliable delivery across borders.

### Tasks
- [ ] Define shipping zones
- [ ] Weight‑based pricing rules
- [ ] Local courier (South Africa)
- [ ] Cross‑border couriers (DHL, Aramex)
- [ ] Customs handling process documented

---

## 11. MARKETING & ANALYTICS

**Goal:** Data‑driven growth.

### Tasks
- [ ] Google Analytics
- [ ] Google Search Console
- [ ] Instagram & TikTok setup
- [ ] WhatsApp Business integration

---

## 12. TESTING & QUALITY ASSURANCE

**Goal:** Production‑grade reliability.

### Tasks
- [ ] Mobile testing
- [ ] Cross‑browser testing
- [ ] Payment gateway testing
- [ ] Order flow testing
- [ ] Security checks

---

## 13. LAUNCH CHECKLIST

- [ ] Production deployment
- [ ] Enable live payments
- [ ] Upload products
- [ ] Final SEO review
- [ ] Soft launch
- [ ] Public launch

---

## 14. PHASE 2 (POST‑LAUNCH)

- [ ] White‑label MOYO Trail gear
- [ ] Regional warehouses
- [ ] Loyalty program
- [ ] Affiliate program
- [ ] Mobile app

---

**MOYO Trail**  
*The Heart of African Adventure*

