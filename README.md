# Ankahi Kahaaniyaa — Website + Admin + Dynamic UPI QR Payment

## Local Chalane ke liye
```powershell
npm install
npm run dev
```

## Supabase + Vercel Setup (Simple Hinglish Guide)
1. **Supabase Project (Mumbai `ap-south-1`):**
   - `https://supabase.com/dashboard` par apna Mumbai (`ap-south-1`) project kholein.
   - **SQL Editor** mein jaakar pehle `supabase/migrations/001_init_schema.sql` aur phir `supabase/migrations/002_seed_content.sql` run karein.
   - **Authentication -> Users -> Add user** se apna admin email aur password banayein (`Auto Confirm User` ON rakhein).
2. **Environment Variables (Vercel Dashboard -> Project `ankhai-kahaaniyaa` -> Settings -> Environment Variables):**
   - `VITE_SUPABASE_URL` = Project Settings -> API -> Project URL
   - `VITE_SUPABASE_ANON_KEY` = Project Settings -> API -> `anon public` key
   - `SUPABASE_URL` = Project URL (same as above)
   - `SUPABASE_SERVICE_ROLE_KEY` = Project Settings -> API -> `service_role` secret key (**sirf server-side, kabhi browser mein nahi**)
3. **UPI ID set karein:**
   - `/admin` par login karein -> **Settings & UPI** tab mein apna `UPI ID` aur `UPI Payee Name` save karein.
