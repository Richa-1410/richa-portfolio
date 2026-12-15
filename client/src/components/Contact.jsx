import { useState } from "react";
import useInView from "../hooks/useInView";

export default function Contact({ theme }) {
  const [sectionRef, isVisible] = useInView(0.15);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const isLight = theme === "light";
  const myEmail = "richakumariverma6161@gmail.com";

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(myEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${myEmail}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 4000);
  };

  const inputStyle = `w-full rounded-xl px-4 py-3 font-grotesk text-sm outline-none transition-all duration-200 ${
    isLight
      ? "bg-[#F3ECE1]/80 border border-[#111111]/15 text-[#111111] placeholder:text-[#111111]/45 focus:border-editorial-red"
      : "bg-white/[0.05] border border-white/12 text-[#F4F4F2] placeholder:text-white/35 focus:border-editorial-red"
  }`;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 pt-32 sm:pt-36 pb-10 scroll-mt-10 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Editorial Heading + Direct Links */}
        <div
          className={`lg:col-span-6 transition-all duration-700 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-editorial-red font-semibold mb-4">
            05 / Get In Touch
          </p>

          <h2 className="font-display uppercase text-editorial-text leading-[0.9] tracking-tight text-6xl sm:text-7xl md:text-8xl">
            LET&apos;S
            <br />
            <span className="text-editorial-red">CONNECT</span>
          </h2>

          <p
            className={`mt-6 max-w-md font-grotesk text-xs sm:text-sm leading-relaxed ${
              isLight
                ? "text-[#111111]/90 font-medium"
                : "text-[#F4F4F2]/75 font-light"
            }`}
          >
            Open to frontend &amp; full-stack internships, hackathon
            collaborations, and interesting web projects. Drop a message or
            reach out directly below.
          </p>

          {/* Direct Contact Details */}
          <div className="mt-9 space-y-5 max-w-md">
            {/* Email Row with 1-Click Copy */}
            <div className="pt-4 border-t border-editorial-border/15 flex items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-1">
                  Email
                </span>
                <a
                  href={`mailto:${myEmail}`}
                  className="font-grotesk text-sm sm:text-base font-medium text-editorial-text hover:text-editorial-red transition-colors break-all"
                >
                  {myEmail}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 liquid-glass px-3.5 py-1.5 rounded-full text-[10px] tracking-[0.18em] uppercase font-semibold text-editorial-text hover:text-editorial-red transition-colors"
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>

            {/* GitHub Row */}
            <div className="pt-4 border-t border-editorial-border/15 flex items-center justify-between gap-3">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-1">
                  GitHub
                </span>
                <a
                  href="https://github.com/Richa-1410"
                  target="_blank"
                  rel="noreferrer"
                  className="font-grotesk text-sm sm:text-base font-medium text-editorial-text hover:text-editorial-red transition-colors"
                >
                  github.com/Richa-1410 ↗
                </a>
              </div>
            </div>

            {/* Location Row */}
            <div className="pt-4 border-t border-editorial-border/15">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-1">
                Location
              </span>
              <p className="font-grotesk text-sm sm:text-base font-medium text-editorial-text">
                Ghaziabad, India
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Zero-Backend Editorial Contact Form */}
        <div
          className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <form
            onSubmit={handleSubmit}
            className={`rounded-2xl p-6 sm:p-8 backdrop-blur-xl ${
              isLight
                ? "bg-[#F8F3EB]/75 border border-[#111111]/12 shadow-[0_12px_30px_rgba(17,17,17,0.08)]"
                : "bg-white/[0.04] border border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.45)]"
            }`}
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-2"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-2"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${inputStyle} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-editorial-red text-white font-grotesk text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_8px_24px_rgba(227,38,38,0.35)] hover:opacity-90 transition-opacity"
              >
                Send Message →
              </button>

              {submitted && (
                <p className="text-center font-grotesk text-xs text-editorial-red font-medium">
                  Opening your mail app with the message ready to send.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Minimal Site Footer */}
      <footer className="w-full max-w-6xl mx-auto mt-20 pt-6 border-t border-editorial-border/15 flex flex-wrap items-center justify-between gap-4 text-[11px] sm:text-xs font-medium text-editorial-muted">
        <span>© {new Date().getFullYear()} Richa Kumari Verma</span>

        <a
          href="#home"
          className="inline-flex items-center gap-1.5 uppercase tracking-[0.18em] text-[10px] sm:text-[11px] font-semibold text-editorial-text hover:text-editorial-red transition-colors"
        >
          <span>Back to Top</span>
          <span aria-hidden="true">↑</span>
        </a>
      </footer>
    </section>
  );
}