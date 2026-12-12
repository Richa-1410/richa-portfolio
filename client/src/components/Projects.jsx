import { useState } from "react";
import useInView from "../hooks/useInView";
import projectsData, { projectCategories } from "../data/projects";
import ProjectModal from "./ProjectModal";

export default function Projects({ theme }) {
  const [sectionRef, isVisible] = useInView(0.15);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const isLight = theme === "light";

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
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
              04 / Selected Work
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
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          {projectCategories.map((category) => {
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

        {/* Editorial Project Cards Grid */}
        <div
          className={`grid grid-cols-1 lg:grid-cols-3 gap-7 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className={`group relative flex flex-col justify-between rounded-2xl p-6 sm:p-7 backdrop-blur-xl cursor-pointer transition-all duration-300 hover:-translate-y-1.5 ${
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

                {/* Tech Stack Chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2.5 py-1 text-[10px] font-grotesk tracking-wider uppercase font-medium rounded-md ${
                        isLight
                          ? "bg-[#111111]/[0.07] text-[#111111]"
                          : "bg-white/[0.07] text-[#F4F4F2]/85"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-7 pt-4 border-t border-editorial-border/15 flex items-center justify-between gap-3 text-[11px] uppercase tracking-[0.16em] font-semibold"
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
            </article>
          ))}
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