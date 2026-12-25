# UrbanRise Galle – Supabase Backend Setup (Stage 2: Authentication)

This stage adds server-side email/password sign-up and sign-in actions, email-confirmation callback handling, cookie-based Supabase sessions, an account page, and sign-out.

## 1. Install dependencies

```bash
npm install
```

The project uses `@supabase/ssr` and `@supabase/supabase-js`.

## 2. Configure environment variables

Create `.env.local` in the project root (the same folder as `package.json`). Get the Project URL and Publishable key from Supabase Dashboard → Project Settings → API Keys (or the Connect dialog).

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=YOUR_PUBLISHABLE_KEY
```

Do not add a `service_role` or secret key to a `NEXT_PUBLIC_` variable. Do not commit `.env.local` to Git.

## 3. Configure the email confirmation redirect in Supabase

In Supabase Dashboard, open Authentication → URL Configuration.

- Set Site URL to `http://localhost:3000` for local development.
- Add `http://localhost:3000/auth/callback` to Redirect URLs.
- When the site is deployed, add the deployed site's callback URL as well.

The signup action requests this callback so the server can exchange the PKCE code and store the authenticated session in cookies. Open the confirmation email in the same browser where you submitted the sign-up form, because the PKCE verifier is stored in that browser session.

## 4. Start the application

```bash
npm run dev
```

Open `http://localhost:3000/login`.

## 5. Test sign-up

1. Select **Sign up**.
2. Enter a display name, valid email address, and password of at least 8 characters.
3. Submit the form.
4. If email confirmation is enabled, open the confirmation email in the same browser where you registered.
5. The confirmation link should return to `/account`.

The existing database trigger `on_auth_user_created` creates the matching `profiles` row from the user's display name metadata.

## 6. Test sign-in and sign-out

1. Open `/login` and sign in using the confirmed email and password.
2. The app should redirect to `/account`.
3. The account page shows the profile display name, email, member date, and user ID.
4. Select **Sign out** to end the session and return to `/login`.

## Notes

- Authentication is handled by Supabase Auth. Passwords are not stored in the public `profiles` table.
- The server actions validate input before calling Supabase Auth.
- Session cookies are refreshed by the root `proxy.ts` using the `@supabase/ssr` server client.
- Keep Row Level Security enabled. Never expose a Supabase secret/service-role key in browser code.
- Forum and event pages still use existing demo data until their backend integration stage.
