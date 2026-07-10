# Ankit Kumar Bhartiya — QA Portfolio

React + Vite + Tailwind + Framer Motion se bana hua portfolio.

## Setup

Terminal me project folder ke andar ye commands chalao (order important hai):

```
npm install
npm run dev
```

Browser me `http://localhost:5173` khul jayega.

## Build (deploy karne ke liye)

```
npm run build
```

Ye `dist/` folder banayega jise Vercel, Netlify, ya GitHub Pages pe upload kar sakte ho.

## Kya edit karna hai

- `src/components/Contact.jsx` — apna real email, LinkedIn, GitHub link daalo (abhi placeholder hai)
- `src/components/Projects.jsx` — agar aur projects add karne hain to `projects` array me naya object daal do
- `src/components/Skills.jsx` — naye skills `groups` array me add kar sakte ho
- `tailwind.config.js` — colors change karne ke liye yahan values badlo

## Folder structure

```
src/
  App.jsx              -> sab sections yahan combine hote hain
  components/
    CoverageBar.jsx     -> top pe scroll-linked "coverage %" bar (signature element)
    Nav.jsx
    Hero.jsx            -> "live test run" animated intro
    About.jsx
    Skills.jsx
    Projects.jsx        -> real metrics ke saath animated counters
    Contact.jsx
```
