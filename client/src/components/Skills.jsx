import { useEffect, useState } from "react";
import useInView from "../hooks/useInView";
import skillsData, { skillCategories } from "../data/skills";

// Har baar 360-degree random directions (top, bottom, left, right, corners) generate karta hai
function generateRandomVectors(items) {
  const angles = items.map((_, i) => (i / items.length) * Math.PI * 2);

  // Shuffle angles so every icon gets a fresh random side on each trigger
  for (let i = angles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [angles[i], angles[j]] = [angles[j], angles[i]];
  }

  const vectors = {};
  items.forEach((item, idx) => {
    const angle = angles[idx] + (Math.random() - 0.5) * 0.45;
    const distance = 300 + Math.random() * 240; // 300px to 540px off-center
    vectors[item.id] = {
      x: Math.round(Math.cos(angle) * distance),
      y: Math.round(Math.sin(angle) * distance),
      rot: Math.round((Math.random() - 0.5) * 110),
    };
  });

  return vectors;
}

export default function Skills({ theme }) {
  const [sectionRef, isVisible] = useInView(0.15, false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [vectors, setVectors] = useState(() => generateRandomVectors(skillsData));
  const [replayPulse, setReplayPulse] = useState(false);
  const [runId, setRunId] = useState(0);

  const isLight = theme === "light";

  // Har baar scroll karke section mein aane par nayi random directions set karo
  useEffect(() => {
    if (isVisible) {
      setVectors(generateRandomVectors(skillsData));
      setRunId((prev) => prev + 1);
    }
  }, [isVisible]);

  // Navbar mein SKILLS click karne par (chahe already #skills par ho) fresh bounce replay ho
  useEffect(() => {
    const triggerReplay = () => {
      setReplayPulse(true);
      setVectors(generateRandomVectors(skillsData));
      setRunId((prev) => prev + 1);
      setTimeout(() => setReplayPulse(false), 90);
    };

    const handleHashChange = () => {
      if (window.location.hash === "#skills") {
        triggerReplay();
      }
    };

    const handleNavClick = (e) => {
      if (e.target.closest('a[href="#skills"]')) {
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

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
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
              03 / Skills
            </p>
            <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
              TOOLS &amp;
              <br />
              <span className="text-editorial-red">TECHNOLOGIES</span>
            </h2>
          </div>

          <p
            className={`max-w-md font-grotesk text-xs sm:text-sm leading-relaxed ${
              isLight
                ? "text-[#111111]/90 font-medium"
                : "text-[#F4F4F2]/75 font-light"
            }`}
          >
            I actively use and am proficient in{" "}
            <span className="text-editorial-red font-medium">
              React.js, JavaScript, Tailwind CSS, HTML5, CSS3, Node.js,
              Express.js, MongoDB, C++, and Python
            </span>{" "}
            — along with VS Code and GitHub to build clean, reliable web
            applications.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap items-center gap-2.5 sm:gap-3 mb-14 transition-all duration-700 delay-100 ease-out ${
            assembled ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {skillCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => {
                  setActiveCategory(category);
                  setVectors(generateRandomVectors(skillsData));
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

        {/* 360° Random Bounce-Assemble Stage */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-6 min-h-[280px]">
          {filteredSkills.map((skill, index) => {
            const v = vectors[skill.id] || { x: 0, y: -320, rot: 20 };

            return (
              <div
                key={`${skill.id}-${runId}`}
                style={{
                  "--sx": `${v.x}px`,
                  "--sy": `${v.y}px`,
                  "--sr": `${v.rot}deg`,
                  animationDelay: `${index * 110}ms`,
                }}
                className={`${skill.offsetY} will-change-transform ${
                  assembled ? "animate-bounce-assemble" : "opacity-0"
                }`}
              >
                {/* Inner Floating Wrapper */}
                <div
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  style={{ animationDelay: skill.delay }}
                  className={`float-card ${skill.floatClass} group flex flex-col items-center gap-2.5 cursor-pointer`}
                >
                  <div className="liquid-glass-icon relative w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-[20px] flex items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-110">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2 top-0.5 h-4 rounded-full bg-gradient-to-b from-white/30 to-transparent opacity-70"
                    />

                    <img
                      src={skill.icon}
                      alt={skill.name}
                      loading="lazy"
                      className={`relative z-10 w-9 h-9 sm:w-10 sm:h-10 object-contain drop-shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105 ${
                        skill.invertOnDark && !isLight ? "invert" : ""
                      }`}
                    />
                  </div>

                  <span
                    className={`font-grotesk text-[10px] sm:text-[11px] tracking-[0.14em] uppercase font-medium transition-colors group-hover:text-editorial-red ${
                      isLight ? "text-[#111111]/85" : "text-[#F4F4F2]/75"
                    }`}
                  >
                    {skill.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Editorial Inspector Bar */}
        <div className="mt-12 pt-5 border-t border-editorial-border/20 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-grotesk">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-editorial-red" />
            <span className="uppercase tracking-[0.18em] text-[11px] text-editorial-muted font-semibold">
              {hoveredSkill ? hoveredSkill.category : "Core Skills"}
            </span>
          </div>

          <p
            className={`transition-colors ${
              isLight
                ? "text-[#111111] font-semibold"
                : "text-[#F4F4F2]/85 font-normal"
            }`}
          >
            {hoveredSkill
              ? `${hoveredSkill.name} — ${hoveredSkill.tagline}`
              : `${filteredSkills.length} core technologies in active workflow.`}
          </p>
        </div>
      </div>
    </section>
  );
}