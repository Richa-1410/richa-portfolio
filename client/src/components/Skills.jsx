import { useState } from "react";
import useInView from "../hooks/useInView";
import skillsData, { skillCategories } from "../data/skills";

export default function Skills({ theme }) {
  const [sectionRef, isVisible] = useInView(0.15);
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredSkill, setHoveredSkill] = useState(null);

  const isLight = theme === "light";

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
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
              03 / Tech Stack
            </p>
            <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
              TOOLS &amp;
              <br />
              <span className="text-editorial-red">TECHNOLOGIES</span>
            </h2>
          </div>

          <p
            className={`max-w-sm font-grotesk text-xs sm:text-sm leading-relaxed ${
              isLight
                ? "text-[#111111]/85 font-medium"
                : "text-[#F4F4F2]/70 font-light"
            }`}
          >
            Hover over any floating icon to pause &amp; inspect, or filter by
            stack layer below.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          className={`flex flex-wrap items-center gap-2.5 sm:gap-3 mb-12 transition-all duration-700 delay-100 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {skillCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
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

        {/* Floating Icons Stage */}
        <div
          className={`flex flex-wrap items-center justify-center gap-6 sm:gap-9 py-6 min-h-[300px] transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filteredSkills.map((skill) => (
            <div key={skill.id} className={skill.offsetY}>
              <div
                onMouseEnter={() => setHoveredSkill(skill)}
                onMouseLeave={() => setHoveredSkill(null)}
                style={{ animationDelay: skill.delay }}
                className={`float-card ${skill.floatClass} liquid-glass group relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl flex flex-col items-center justify-center gap-2.5 p-4 cursor-pointer transition-all duration-300 hover:scale-110 hover:border-editorial-red/80`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(circle_at_center,rgba(227,38,38,0.24),transparent_70%)]"
                />

                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  className={`relative z-10 w-10 h-10 sm:w-12 sm:h-12 object-contain transition-transform duration-300 group-hover:scale-110 ${
                    skill.invertOnDark && !isLight ? "invert" : ""
                  }`}
                />

                <span
                  className={`relative z-10 font-grotesk text-[11px] sm:text-xs tracking-wide uppercase font-semibold transition-colors group-hover:text-editorial-red ${
                    isLight ? "text-[#111111]" : "text-[#F4F4F2]/90"
                  }`}
                >
                  {skill.name}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Live Editorial Inspector Bar */}
        <div className="mt-10 pt-5 border-t border-editorial-border/20 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-grotesk">
          <div className="flex items-center gap-3">
            <span className="inline-block w-2 h-2 rounded-full bg-editorial-red" />
            <span className="uppercase tracking-[0.18em] text-[11px] text-editorial-muted font-semibold">
              {hoveredSkill ? hoveredSkill.category : "Stack Overview"}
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
              : `${filteredSkills.length} technologies ready for production builds.`}
          </p>
        </div>
      </div>
    </section>
  );
}