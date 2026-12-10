import useInView from "../hooks/useInView";

export default function About({ theme }) {
  const [sectionRef, isVisible] = useInView(0.2);
  const isLight = theme === "light";

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center px-6 sm:px-12 py-24 sm:py-32 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Headline + Bio */}
        <div
          className={`lg:col-span-7 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
            01 / About Me
          </p>

          <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
            HELLO, I&apos;M
            <br />
            RICHA KUMARI
            <br />
            <span className="text-editorial-red">VERMA</span>
          </h2>

          <div className="mt-7 max-w-xl space-y-4">
            <p
              className={`font-grotesk text-sm sm:text-base leading-relaxed ${
                isLight
                  ? "text-[#111111] font-medium"
                  : "text-[#F4F4F2]/80 font-light"
              }`}
            >
              I&apos;m a tech enthusiast and Frontend Developer passionate about
              turning clean ideas into responsive, interactive web experiences.
              I enjoy crafting sharp interfaces with React, JavaScript, HTML,
              and Tailwind CSS—while actively building full-stack projects using
              Node.js, Express, and MongoDB.
            </p>

            <p
              className={`font-grotesk text-sm sm:text-base leading-relaxed ${
                isLight
                  ? "text-[#111111]/85 font-medium"
                  : "text-[#F4F4F2]/65 font-light"
              }`}
            >
              Whether it&apos;s structuring scalable components in VS Code,
              version-controlling projects on GitHub, or experimenting with
              minimal editorial design, I focus on writing clean code that feels
              fast and intentional.
            </p>
          </div>

          {/* Minimal Editorial Highlights Strip */}
          <div className="mt-9 pt-6 border-t border-editorial-border/20 grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-red tracking-wide">
                FRONTEND
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                React &amp; UI
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-text tracking-wide">
                MERN
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                Full-Stack
              </span>
            </div>
            <div>
              <span className="block font-display text-2xl sm:text-3xl text-editorial-text tracking-wide">
                CLEAN
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.14em] text-editorial-muted font-medium">
                Design Eye
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Placeholder for Red Circle Portrait (Next Commit) */}
        <div className="lg:col-span-5 flex items-center justify-center min-h-[320px]" />
      </div>
    </section>
  );
}