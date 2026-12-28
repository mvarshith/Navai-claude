# Navai

    npm install
    npm run dev

- Phone and city: src/contact.js
- Logo: replace src/assets/Navai.png with your own file (same name)

## Login (Firebase)

1. Create a project at console.firebase.google.com
2. Authentication > Sign-in method: enable Email/Password and Google
3. Project settings > Your apps > Web: copy the config into src/firebase.js
4. To force login before sending forms, set REQUIRE_LOGIN = true in src/firebase.js
