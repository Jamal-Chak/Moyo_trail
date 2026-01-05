# Environment Setup Guide

## Creating Your .env.local File

Create a file named `.env.local` in the root directory with the following variables:

```env
# Database
DATABASE_URL="postgresql://postgres:[YOUR_PASSWORD]@db.[YOUR_PROJECT_REF].supabase.co:5432/postgres?schema=public"

# Flutterwave Payment Gateway
NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY=FLWPUBK_TEST-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-X
FLUTTERWAVE_SECRET_KEY=FLWSECK_TEST-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-X
FLUTTERWAVE_ENCRYPTION_KEY=FLWSECK_TESTxxxxxxxxxxxxxxxx

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Optional: Supabase (if using auth/storage features later)
NEXT_PUBLIC_SUPABASE_URL=https://[YOUR_PROJECT_REF].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

## Getting Your Supabase Database URL

1. Go to [https://supabase.com](https://supabase.com) and sign up/login
2. Create a new project
3. Go to Project Settings → Database
4. Copy the "Connection string" under "Connection pooling"
5. Replace `[YOUR_PASSWORD]` with your database password
6. Paste into `.env.local` as `DATABASE_URL`

## Getting Your Flutterwave Keys

1. Go to [https://flutterwave.com](https://flutterwave.com) and sign up/login
2. Go to Settings → API
3. Copy your:
   - Public Key (FLWPUBK_TEST-...)
   - Secret Key (FLWSECK_TEST-...)
   - Encryption Key
4. Paste into `.env.local`

**Note:** Use TEST keys for development. Switch to LIVE keys only in production.

## Next Steps

After creating `.env.local`:

1. Run database migrations:
   ```bash
   npm run db:push
   ```

2. Seed the database with initial data:
   ```bash
   npm run db:seed
   ```

3. View your database in Prisma Studio:
   ```bash
   npm run db:studio
   ```
