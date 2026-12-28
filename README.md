# Navai

    npm install
    npm run dev

- Phone and city: src/contact.js
- Logo: replace src/assets/Navai.png with your own file (same name)

## Login (Supabase)

1. SQL Editor: run supabase/setup.sql once
2. Authentication > Sign In / Providers > Email: turn off "Confirm email" while testing
3. Authentication > URL Configuration: set Site URL to http://localhost:5173
4. To force login before sending forms, set REQUIRE_LOGIN = true in src/supabase.js
