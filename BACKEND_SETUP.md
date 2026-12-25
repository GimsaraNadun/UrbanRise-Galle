# UrbanRise Galle – Supabase Backend Setup (Stage 1)

This stage adds Supabase client configuration, session refresh, email/password authentication, an account page, and a database connection health check.

## 1. Install dependencies

```bash
npm install
```

## 2. Configure environment variables

Create `.env.local` in the project root (the same folder as `package.json`). Get the Project URL and Publishable key from Supabase Dashboard → Project Settings → API Keys (or the Connect dialog).

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Do not add a `service_role` or secret key to a `NEXT_PUBLIC_` variable. Do not commit `.env.local` to Git.

## 3. Start the application

```bash
npm run dev
```

## 4. Test the database connection

Open `http://localhost:3000/api/health`. Expected response:

```json
{
  "ok": true,
  "message": "Supabase database connection is working."
}
```

## 5. Test authentication

Open `http://localhost:3000/login`, create an account, and follow the email confirmation message if email confirmation is enabled in Supabase Auth. After confirming the email, sign in. The account page reads the profile created by the database trigger from the earlier SQL setup.

## Notes

- This is Stage 1 only. The forum and event pages still use their existing demo data until their API routes and UI integration are completed.
- Keep Row Level Security enabled. Never expose a Supabase secret/service-role key in browser code.
