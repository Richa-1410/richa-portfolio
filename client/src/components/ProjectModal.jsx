import { useEffect } from "react";

export default function ProjectModal({ project, theme, onClose }) {
  const isLight = theme === "light";

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl p-6 sm:p-8 shadow-2xl border transition-all ${
          isLight
            ? "bg-[#F3ECE1] border-[#111111]/15 text-[#111111]"
            : "bg-[#121212] border-white/15 text-[#F4F4F2]"
        }`}
      >
        {/* Top Row: Number + Badge + Close Button */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-3xl text-editorial-red leading-none">
              {project.number}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-[10px] tracking-[0.16em] uppercase font-semibold ${
                isLight
                  ? "bg-[#111111]/10 text-[#111111]"
                  : "bg-white/10 text-[#F4F4F2]/90"
              }`}
            >
              {project.category} • {project.year}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close project details"
            className={`w-9 h-9 rounded-full flex items-center justify-center border text-sm font-semibold transition-colors ${
              isLight
                ? "border-[#111111]/20 hover:border-editorial-red hover:text-editorial-red"
                : "border-white/20 hover:border-editorial-red hover:text-editorial-red"
            }`}
          >
            ✕
          </button>
        </div>

        {/* Title & Subtitle */}
        <h3
          id="project-modal-title"
          className="mt-5 font-display uppercase text-4xl sm:text-5xl tracking-tight leading-[0.95]"
        >
          {project.title}
        </h3>
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-editorial-red font-semibold">
          {project.subtitle}
        </p>

        {/* Overview */}
        <p
          className={`mt-5 font-grotesk text-sm leading-relaxed ${
            isLight ? "text-[#111111]/90 font-medium" : "text-[#F4F4F2]/80 font-light"
          }`}
        >
          {project.overview}
        </p>

        {/* Key Engineering Highlights */}
        <div className="mt-6">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-3">
            Key Highlights
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((point, idx) => (
              <li
                key={idx}
                className={`flex items-start gap-2.5 font-grotesk text-xs sm:text-sm leading-relaxed ${
                  isLight ? "text-[#111111]/90 font-medium" : "text-[#F4F4F2]/80 font-light"
                }`}
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-editorial-red" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Tech Stack */}
        <div className="mt-6">
          <h4 className="text-[11px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-3">
            Tech Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className={`px-3 py-1 rounded-md text-[11px] font-grotesk uppercase tracking-wider font-medium ${
                  isLight
                    ? "bg-[#111111]/10 text-[#111111]"
                    : "bg-white/10 text-[#F4F4F2]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="mt-8 pt-5 border-t border-editorial-border/15 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="px-5 py-2.5 rounded-full bg-editorial-red text-white text-xs uppercase tracking-[0.18em] font-semibold hover:opacity-90 transition-opacity"
          >
            View Repository ↗
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className={`px-5 py-2.5 rounded-full border text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                isLight
                  ? "border-[#111111]/30 text-[#111111] hover:border-editorial-red hover:text-editorial-red"
                  : "border-white/25 text-[#F4F4F2] hover:border-editorial-red hover:text-editorial-red"
              }`}
            >
              Open Live Site ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}