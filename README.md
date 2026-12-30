# Richa Kumari Verma — Developer Portfolio

An editorial-style personal developer portfolio built with **React**, **Vite**, and **Tailwind CSS**, featuring dual dark/light themes, liquid-glass UI components, custom 360° physics-inspired animations, and direct email delivery via Web3Forms.

🔗 **Live Site:** [richa-portfolio-wheat.vercel.app](https://richa-portfolio-wheat.vercel.app)

---

## Features

- **Dual Editorial Themes:** Instant toggle between **Dark Mode** (obsidian black & editorial red) and **Light Mode** (warm beige & red) with `localStorage` persistence.
- **Liquid-Glass UI:** Frosted-glass floating navigation bar and translucent icon containers consistent across both themes.
- **360° Assembly Animations:**
  - Skills icons assemble smoothly from randomized 360° vectors on scroll or navbar navigation.
  - Project cards include card-contained animated tech-stack icons with hover micro-labels.
- **Interactive Case-Study Modal:** Click any project card to view full architecture overviews, key engineering highlights, tech stack, and repository/demo links.
- **Direct Contact Form (Zero Backend):** Powered by **Web3Forms** with theme-matched custom validation, browser autofill styling, 1-click email copy, and clickable social links.

---

## Featured Projects

| Project | Category | Links |
| :--- | :--- | :--- |
| **ExitLens** — Automated Subscription Audit & Dark-Pattern Detector (HackIIITD • ESYA'26) | Full-Stack | [GitHub](https://github.com/Ritweek17/ExitLens-HACKIIITD) · [Live Demo](https://exitlens-hackiiitd-frontend.onrender.com/) |
| **GeoDrop** — Location & Time-Locked Digital Time Capsules (MERN) | Full-Stack | [GitHub](https://github.com/Richa-1410/Geo_Drop) · [Live Demo](https://geodrop-tbzd.onrender.com) |
| **Retail Customer RFM Analysis** — 541K+ Transaction Segmentation & Power BI KPI Dashboard | Data Analytics | [GitHub](https://github.com/Richa-1410/Customner_Segmentation_RFM_Analysis_Project) |
| **Amazon Storefront Clone** — Pure Semantic HTML5 & CSS3 E-Commerce Interface | Frontend | [GitHub](https://github.com/Richa-1410/Richa-1410.github.io) · [Live Demo](https://richa-1410.github.io) |

---

## Tech Stack

- **Frontend:** React.js, Vite, Tailwind CSS, JavaScript (ES6+)
- **Styling & Typography:** Custom CSS Keyframes, Liquid-Glass Utilities, Anton, Bebas Neue, Space Grotesk, Inter
- **Email Delivery:** Web3Forms API
- **Hosting:** Vercel

---

## Folder Structure

```text
richa-portfolio/
├── client/
│   ├── public/
│   │   ├── favicon.svg
│   │   ├── dark-bg.jpeg
│   │   ├── light-bg.jpeg
│   │   └── hero-portrait.png
│   ├── src/
│   │   ├── components/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Education.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectModal.jsx
│   │   │   └── Contact.jsx
│   │   ├── data/
│   │   │   ├── education.js
│   │   │   ├── skills.js
│   │   │   └── projects.js
│   │   ├── hooks/
│   │   │   └── useInView.js
│   │   ├── App.jsx
│   │   └── index.css
│   └── index.html
└── README.md
```

---

## Run Locally

```bash
# 1. Clone the repository
git clone https://github.com/Richa-1410/richa-portfolio.git

# 2. Navigate into the client folder
cd richa-portfolio/client

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

---

## Connect

- **GitHub:** [github.com/Richa-1410](https://github.com/Richa-1410)
- **Email:** [richaverma6161@gmail.com](mailto:richaverma6161@gmail.com)