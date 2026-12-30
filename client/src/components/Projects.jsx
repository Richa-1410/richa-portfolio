import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";
import projectsData, { projectCategories } from "../data/projects";
import ProjectModal from "./ProjectModal";

// Official Devicon URLs + Custom Adaptive SVGs for non-Devicon tools
function TechIconGraphic({ name, isLight }) {
  const devicons = {
    React: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
    },
    "Node.js": {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
    },
    Express: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg",
      invertOnDark: true,
    },
    MongoDB: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg",
    },
    "Tailwind CSS": {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
    },
    "Next.js": {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
      invertOnDark: true,
    },
    Python: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
    },
    FastAPI: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg",
    },
    HTML5: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
    },
    CSS3: {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
    },
    "GitHub Pages": {
      src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg",
      invertOnDark: true,
    },
  };

  if (devicons[name]) {
    const { src, invertOnDark } = devicons[name];
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        className={`relative z-10 w-6 h-6 object-contain drop-shadow-[0_3px_8px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover/icon:scale-110 ${
          invertOnDark && !isLight ? "invert" : ""
        }`}
      />
    );
  }

  // Adaptive custom icons for specialized stack items
  switch (name) {
    case "Pandas":
      return (
        <svg viewBox="0 0 24 24" className="relative z-10 w-6 h-6">
          <rect x="6" y="3" width="2.4" height="5.5" rx="0.6" fill={isLight ? "#130754" : "#F4F4F2"} />
          <rect x="6" y="10" width="2.4" height="2.6" rx="0.6" fill="#FFCA00" />
          <rect x="6" y="14" width="2.4" height="7" rx="0.6" fill={isLight ? "#130754" : "#F4F4F2"} />
          <rect x="10.8" y="6" width="2.4" height="15" rx="0.6" fill={isLight ? "#130754" : "#F4F4F2"} />
          <rect x="15.6" y="3" width="2.4" height="7" rx="0.6" fill={isLight ? "#130754" : "#F4F4F2"} />
          <rect x="15.6" y="11.4" width="2.4" height="2.6" rx="0.6" fill="#E70488" />
          <rect x="15.6" y="15.4" width="2.4" height="5.6" rx="0.6" fill={isLight ? "#130754" : "#F4F4F2"} />
        </svg>
      );

    case "Power BI":
      return (
        <svg viewBox="0 0 24 24" className="relative z-10 w-6 h-6">
          <rect x="4" y="13" width="4" height="8" rx="1.2" fill="#E8B10B" />
          <rect x="10" y="8.5" width="4" height="12.5" rx="1.2" fill="#F2C811" />
          <rect x="16" y="4" width="4" height="17" rx="1.2" fill="#FFD84D" />
        </svg>
      );

    case "Google Colab":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <path
            d="M9.5 7.5a4.5 4.5 0 1 0 0 9"
            stroke="#F9AB00"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M14.5 7.5a4.5 4.5 0 1 1 0 9"
            stroke="#E37400"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="9.5" cy="12" r="1.4" fill="#F9AB00" />
          <circle cx="14.5" cy="12" r="1.4" fill="#E37400" />
        </svg>
      );

    case "TinyFish Agents":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <path
            d="M4 12c2.5-4 7-5.5 11.5-4.2L20 5.5v13l-4.5-2.3C11 17.5 6.5 16 4 12Z"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinejoin="round"
            fill="rgba(56,189,248,0.18)"
          />
          <circle cx="9.2" cy="11.2" r="1.2" fill="#E32626" />
        </svg>
      );

    case "REST API":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <path
            d="M8 6.5C6.5 6.5 6 7.5 6 9v1.5c0 1-1 1.5-1.5 1.5.5 0 1.5.5 1.5 1.5V15c0 1.5.5 2.5 2 2.5"
            stroke={isLight ? "#111111" : "#F4F4F2"}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M16 6.5c1.5 0 2 1 2 2.5v1.5c0 1 1 1.5 1.5 1.5-.5 0-1.5.5-1.5 1.5V15c0 1.5-.5 2.5-2 2.5"
            stroke={isLight ? "#111111" : "#F4F4F2"}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2" fill="#E32626" />
        </svg>
      );

    case "RFM Modeling":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <circle
            cx="12"
            cy="12"
            r="8"
            stroke={isLight ? "#111111" : "#F4F4F2"}
            strokeWidth="1.8"
            strokeOpacity="0.45"
          />
          <path
            d="M12 4a8 8 0 0 1 8 8h-8V4Z"
            fill="#E32626"
          />
          <path
            d="M12 12h7.6A8 8 0 0 1 7.2 18.4L12 12Z"
            fill="#38BDF8"
            fillOpacity="0.85"
          />
        </svg>
      );

    case "Flexbox":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <rect
            x="3.5"
            y="5"
            width="17"
            height="14"
            rx="2.2"
            stroke="#38BDF8"
            strokeWidth="1.8"
          />
          <rect x="6" y="7.5" width="4" height="9" rx="1" fill="#38BDF8" />
          <rect x="11.5" y="7.5" width="6.5" height="4" rx="1" fill="#E32626" />
          <rect
            x="11.5"
            y="12.8"
            width="6.5"
            height="3.7"
            rx="1"
            fill={isLight ? "#111111" : "#F4F4F2"}
            fillOpacity="0.75"
          />
        </svg>
      );

    case "Leaflet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className="relative z-10 w-6 h-6">
          <path
            d="M12 3.5c-3.8 0-6.8 3-6.8 6.8 0 4.8 6.8 10.2 6.8 10.2s6.8-5.4 6.8-10.2c0-3.8-3-6.8-6.8-6.8Z"
            stroke="#199900"
            strokeWidth="1.9"
            fill="rgba(25,153,0,0.2)"
          />
          <circle cx="12" cy="10.2" r="2.3" fill="#77B82A" />
        </svg>
      );

    default:
      return (
        <span className="relative z-10 font-grotesk text-[10px] font-bold uppercase text-editorial-red">
          {name.slice(0, 2)}
        </span>
      );
  }
}

// Card-contained 360° random vectors (icons emerge strictly from inside their own card)
function generateProjectVectors(projects) {
  const map = {};

  projects.forEach((project) => {
    const items = project.techStack;
    const angles = items.map((_, i) => (i / items.length) * Math.PI * 2);

    for (let i = angles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [angles[i], angles[j]] = [angles[j], angles[i]];
    }

    map[project.id] = {};
    items.forEach((tech, idx) => {
      const angle = angles[idx] + (Math.random() - 0.5) * 0.5;
      const distance = 75 + Math.random() * 65; // tight enough to stay inside each card
      map[project.id][tech] = {
        x: Math.round(Math.cos(angle) * distance),
        y: Math.round(Math.sin(angle) * distance),
        rot: Math.round((Math.random() - 0.5) * 55),
      };
    });
  });

  return map;
}

export default function Projects({ theme }) {
  // triggerOnce = false -> har baar scroll ya navbar se aane par card ke andar se icons assemble honge
  const [sectionRef, isVisible] = useInView(0.15, false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredTech, setHoveredTech] = useState({ projectId: null, name: null });
  const [vectors, setVectors] = useState(() => generateProjectVectors(projectsData));
  const [replayPulse, setReplayPulse] = useState(false);
  const [runId, setRunId] = useState(0);

  const isLight = theme === "light";

  useEffect(() => {
    if (isVisible) {
      setVectors(generateProjectVectors(projectsData));
      setRunId((prev) => prev + 1);
    }
  }, [isVisible]);

  // Navbar mein PROJECTS click karne par fresh card-contained assembly replay ho
  useEffect(() => {
    const triggerReplay = () => {
      setReplayPulse(true);
      setVectors(generateProjectVectors(projectsData));
      setRunId((prev) => prev + 1);
      setTimeout(() => setReplayPulse(false), 90);
    };

    const handleHashChange = () => {
      if (window.location.hash === "#projects") {
        triggerReplay();
      }
    };

    const handleNavClick = (e) => {
      if (e.target.closest('a[href="#projects"]')) {
        triggerReplay();
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("click", handleNavClick);
    return () => {
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("click", handleNavClick);
    };
  }, []);

  const assembled = isVisible && !replayPulse;

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 pt-32 sm:pt-36 pb-24 scroll-mt-10 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Editorial Section Header */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 transition-all duration-700 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
              04 / Projects
            </p>
            <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
              FEATURED
              <br />
              <span className="text-editorial-red">PROJECTS</span>
            </h2>
          </div>

          <p
            className={`max-w-md font-grotesk text-xs sm:text-sm leading-relaxed ${
              isLight
                ? "text-[#111111]/90 font-medium"
                : "text-[#F4F4F2]/75 font-light"
            }`}
          >
            A curated selection of full-stack builds, data analytics pipelines,
            and clean frontend interfaces—click any card for the full breakdown.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12 transition-all duration-700 delay-100 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setVectors(generateProjectVectors(projectsData));
                  setRunId((prev) => prev + 1);
                }}
                className={`px-4 py-1.5 rounded-full text-[11px] sm:text-xs tracking-[0.18em] uppercase font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-editorial-red text-white shadow-[0_6px_20px_rgba(227,38,38,0.35)]"
                    : "liquid-glass text-editorial-text hover:text-editorial-red"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Project Cards Grid */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-3 gap-7 transition-all duration-700 delay-150 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filteredProjects.map((project, cardIdx) => {
            const activeIconName =
              hoveredTech.projectId === project.id ? hoveredTech.name : null;

            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group relative overflow-hidden flex flex-col justify-between rounded-2xl p-6 sm:p-7 backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-1.5 ${
                  isLight
                    ? "bg-[#F8F3EB]/75 border border-[#111111]/12 hover:border-editorial-red/60 shadow-[0_12px_30px_rgba(17,17,17,0.08)]"
                    : "bg-white/[0.04] border border-white/10 hover:border-editorial-red/70 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
                }`}
              >
                {/* Top Red Accent Reveal on Hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-6 right-6 h-[2px] bg-editorial-red scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                <div>
                  {/* Index Number + Badge */}
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <span className="font-display text-3xl text-editorial-red/90 tracking-wide leading-none">
                      {project.number}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] tracking-[0.16em] uppercase font-semibold ${
                        isLight
                          ? "bg-[#111111]/10 text-[#111111]"
                          : "bg-white/10 text-[#F4F4F2]/85"
                      }`}
                    >
                      {project.badge}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-display uppercase text-2xl sm:text-3xl tracking-wide text-editorial-text group-hover:text-editorial-red transition-colors">
                    {project.title}
                  </h3>
                  <p
                    className={`mt-1 text-[11px] uppercase tracking-[0.14em] font-semibold ${
                      isLight ? "text-[#111111]/70" : "text-editorial-muted"
                    }`}
                  >
                    {project.subtitle}
                  </p>

                  {/* Summary */}
                  <p
                    className={`mt-4 font-grotesk text-xs sm:text-[13px] leading-relaxed ${
                      isLight
                        ? "text-[#111111]/90 font-medium"
                        : "text-[#F4F4F2]/75 font-light"
                    }`}
                  >
                    {project.summary}
                  </p>
                </div>

                {/* Card-Contained Animated Liquid-Glass Tech Icons */}
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] tracking-[0.18em] uppercase font-semibold text-editorial-muted">
                      Built With
                    </span>
                    <span className="text-[10px] tracking-[0.15em] uppercase font-semibold text-editorial-red min-h-[15px]">
                      {activeIconName || ""}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    {project.techStack.map((tech, techIdx) => {
                      const v = vectors[project.id]?.[tech] || {
                        x: 0,
                        y: 80,
                        rot: 20,
                      };

                      return (
                        <div
                          key={`${project.id}-${tech}-${runId}`}
                          style={{
                            "--sx": `${v.x}px`,
                            "--sy": `${v.y}px`,
                            "--sr": `${v.rot}deg`,
                            animationDelay: `${cardIdx * 160 + techIdx * 130}ms`,
                          }}
                          className={`will-change-transform ${
                            assembled ? "animate-bounce-assemble" : "opacity-0"
                          }`}
                        >
                          <div
                            title={tech}
                            onMouseEnter={() =>
                              setHoveredTech({ projectId: project.id, name: tech })
                            }
                            onMouseLeave={() =>
                              setHoveredTech({ projectId: null, name: null })
                            }
                            style={{ animationDelay: `${techIdx * 0.45}s` }}
                            className="float-card-mini group/icon liquid-glass-icon relative w-11 h-11 rounded-[14px] flex items-center justify-center overflow-hidden transition-transform duration-300 hover:scale-110"
                          >
                            <span
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-1.5 top-0.5 h-3 rounded-full bg-gradient-to-b from-white/30 to-transparent opacity-70"
                            />
                            <TechIconGraphic name={tech} isLight={isLight} />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Card Footer Actions */}
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="mt-6 pt-4 border-t border-editorial-border/15 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] font-semibold"
                  >
                    <div className="flex items-center gap-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-editorial-text hover:text-editorial-red transition-colors"
                      >
                        <span>GitHub</span>
                        <span aria-hidden="true">↗</span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-editorial-red hover:opacity-80 transition-opacity"
                        >
                          <span>Live</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-editorial-muted hover:text-editorial-red transition-colors"
                    >
                      Details →
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Case-Study Modal */}
      <ProjectModal
        project={selectedProject}
        theme={theme}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}