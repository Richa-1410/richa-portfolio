const projectsData = [
  {
    id: "exitlens",
    number: "01",
    title: "ExitLens",
    subtitle: "Automated Subscription Audit & Dark-Pattern Detector",
    category: "Full-Stack",
    year: "2026",
    badge: "HackIIITD • ESYA'26",
    summary:
      "An automated web auditing platform that inspects subscription cancellation flows and flags deceptive UX dark patterns aligned with India's CCPA 2023 guidelines.",
    overview:
      "Built during HackIIITD (ESYA'26) with Team Creative-Curator, ExitLens automates the evaluation of real-world subscription cancellation journeys. Using intelligent browser agents paired with a FastAPI backend and Next.js interface, it identifies friction points such as hidden cancel buttons, forced retention loops, and misleading copy against CCPA 2023 consumer protection standards.",
    highlights: [
      "Automated end-to-end subscription cancellation flow auditing using TinyFish agents.",
      "Rule-based and agent-assisted dark-pattern classification mapped to India's CCPA 2023 guidelines.",
      "Decoupled full-stack architecture connecting a Python FastAPI service with a Next.js frontend.",
      "Structured audit summaries highlighting consumer friction points and compliance gaps.",
    ],
    techStack: ["Next.js", "Python", "FastAPI", "TinyFish Agents", "REST API"],
    githubUrl: "https://github.com/Ritweek17/ExitLens-HACKIIITD",
    liveUrl: "https://exitlens-hackiiitd-frontend.onrender.com/",
  },
  {
    id: "geodrop",
    number: "02",
    title: "GeoDrop",
    subtitle: "Location & Time-Locked Digital Time Capsules",
    category: "Full-Stack",
    year: "2026",
    badge: "MERN • Geospatial",
    summary:
      "A full-stack MERN platform where users drop digital time capsules at real-world map coordinates—unlockable only within a 50-meter radius and after the scheduled unlock time.",
    overview:
      "GeoDrop combines interactive OpenStreetMap/Leaflet mapping with MongoDB Atlas 2dsphere geospatial queries and Socket.io updates. Receivers can discover nearby capsules on the map and unlock notes or memories only when physically within 50 meters (verified server-side via $geoNear) and once the unlock timestamp arrives.",
    highlights: [
      "Server-side 50-meter geofence enforcement using MongoDB 2dsphere indexes and $geoNear aggregation.",
      "Time-locked capsule release mechanism paired with JWT + bcryptjs authentication.",
      "Interactive Leaflet & OpenStreetMap UI with real-time Socket.io sync and a Simulate Location demo mode.",
      "Built for lightweight performance on low-RAM hardware with Vite, Tailwind CSS, and Node.js/Express.",
    ],
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Leaflet",
    ],
    githubUrl: "https://github.com/Richa-1410/Geo_Drop",
    liveUrl: "https://geodrop-tbzd.onrender.com",
  },
  {
    id: "rfm-segmentation",
    number: "03",
    title: "Retail Customer RFM Analysis",
    subtitle: "Transactional Segmentation & Power BI KPI Dashboard",
    category: "Data Analytics",
    year: "2026",
    badge: "541K+ Rows Analyzed",
    summary:
      "End-to-end customer segmentation pipeline analyzing 541,909 retail transactions via Recency, Frequency, and Monetary (RFM) modeling with an interactive Power BI dashboard.",
    overview:
      "This analytics project transforms raw e-commerce transaction logs into actionable customer intelligence. After data cleaning, outlier handling, and RFM score engineering in Python (Google Colab), customer cohorts—such as Champions, Loyalists, At-Risk, and Hibernating buyers—are visualized through an executive Power BI dashboard with dynamic KPI cards.",
    highlights: [
      "Cleaned, preprocessed, and engineered RFM features across a 541,909-row retail transactional dataset.",
      "Segmented customers into actionable behavioral tiers to guide targeted retention and marketing campaigns.",
      "Designed an interactive Power BI dashboard featuring revenue KPIs, segment distributions, and cohort filters.",
      "Delivered complete project documentation including SRS, analytical report, and stakeholder presentation.",
    ],
    techStack: ["Python", "Google Colab", "Pandas", "Power BI", "RFM Modeling"],
    githubUrl:
      "https://github.com/Richa-1410/Customner_Segmentation_RFM_Analysis_Project",
    liveUrl: null,
  },
  {
    id: "amazon-clone",
    number: "04",
    title: "Amazon Storefront Clone",
    subtitle: "Pure HTML5 & CSS3 E-Commerce Interface",
    category: "Frontend",
    year: "2025",
    badge: "Zero-Framework UI",
    summary:
      "A pixel-focused recreation of the Amazon shopping homepage built purely with semantic HTML5 and vanilla CSS3—without external libraries or JavaScript frameworks.",
    overview:
      "Engineered to master core layout mechanics and visual hierarchy from scratch, this project replicates key sections of Amazon's storefront including the multi-tier navigation header, search bar, hero banner, product category grids, and structured multi-column footer using clean Flexbox and CSS styling.",
    highlights: [
      "Built 100% with semantic HTML5 and pure CSS3—no Bootstrap, Tailwind, or JavaScript dependencies.",
      "Recreated Amazon's multi-row header, location selector, search bar, and promotional hero section.",
      "Structured multi-card product category grids and a complete multi-column storefront footer.",
      "Deployed live via GitHub Pages with clean asset organization and fast static load times.",
    ],
    techStack: ["HTML5", "CSS3", "Flexbox", "GitHub Pages"],
    githubUrl: "https://github.com/Richa-1410/Richa-1410.github.io",
    liveUrl: "https://richa-1410.github.io",
  },
];

export const projectCategories = ["All", "Full-Stack", "Data Analytics", "Frontend"];

export default projectsData;