# NFTme – NFT Landing Page

A single‑page NFT marketplace landing UI built with React, recreating the Carbon Crunch Figma design.  
Sections include hero, Bitcoin artwork highlight, trending NFTs, popular artists, CTA, and footer.

---

## Tech Stack

- React (Create React App)
- CSS modules (plain CSS files in `/src/styles`)
- Assets served from `/public/images`

---
## App hosted on Vercile
https://nftme-mu.vercel.app/
## Getting Started

### 1. Prerequisites

- Node.js 18+ and npm 8+ installed  
  Check versions:

node -v
npm -v


### 2. Clone the repository

git clone <your-repo-url>.git
cd <your-repo-folder>


### 3. Install dependencies

npm install

This installs React, React‑DOM and all other packages defined in `package.json`. [web:114]

### 4. Start the development server

npm start

text

- App runs on `http://localhost:3000`
- The dev server reloads automatically when you edit files under `src/`

---

## Project Structure

.
├── public
│ └── images # Hero, Bitcoin art, trending NFTs, popular artist avatars, footer icons
├── src
│ ├── components # Navbar, Hero, BitcoinArt, TrendingSection, PopularArtists, CTA, Footer, etc.
│ ├── styles # *.css files for each section
│ ├── App.js # Assembles page sections
│ └── index.js # React entry point
└── README.md


Place any new images in `public/images` and reference them as `/images/<file-name>`. [web:81]

---

## Available Scripts

In the project directory you can run:

npm start # Run in development mode on http://localhost:3000
npm run build # Create optimized production build in /build
npm test # Run test suite (if tests are added)

Scripts are provided by Create React App. [web:116]

---

## Notes

- This project is **frontend‑only** and does not connect to a real blockchain or backend.
- Design closely follows the provided Figma NFT landing page; spacing and layout are tuned for 1366×768 and responsive breakpoints.
