<img src=".github/banner.svg" alt="BotLeague Player Portal: Sign-up and profiles for a robotics competition league" width="100%"/>

# BotLeague – Player Portal (Frontend)

Front end for player sign-up and profiles on **BotLeague**, India's robotics competition league for schools and colleges ([botleague.in](https://botleague.in)).

![React](https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase%20Auth-DD2C00?style=flat-square&logo=firebase&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white)

## Features

- **Registration** with phone verification by a 6-digit OTP (simulated: the OTP is printed to the browser console), a strong-password rule and password confirmation
- **Login** with registered details, or **Google sign-in** through Firebase Authentication
- **Player profile** with a generated player ID, editable details, email-verification status, invitation count and a **"Looking for Team"** toggle
- Animated login and register modals (Framer Motion)
- Player data is kept in the browser's `localStorage`; there is no backend yet

## Project structure

```
src/
├── components/   Navbar, LoginModal, RegisterModal
├── pages/        Home, Profile
├── utils/        userStorage (localStorage helpers)
└── firebase.js   Firebase app and Google auth provider
```

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173.
