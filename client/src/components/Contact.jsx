import { useState } from "react";
import useInView from "../hooks/useInView";

export default function Contact({ theme }) {
  const [sectionRef, isVisible] = useInView(0.15);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [copied, setCopied] = useState(false);

  const isLight = theme === "light";
  const myEmail = "richaverma6161@gmail.com";
  const githubUrl = "https://github.com/Richa-1410";
  const linkedinUrl = "https://www.linkedin.com/in/richa-kumari-verma-752510435/";
  const web3FormsKey = "5f7cd587-f254-4b5d-a1b9-acdf9b7c31a3";

  const validateForm = () => {
    const newErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name.";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address (e.g. name@domain.com).";
    }
    if (!formData.message.trim()) {
      newErrors.message = "Please write a short message before sending.";
    } else if (formData.message.trim().length < 5) {
      newErrors.message = "Message should be at least 5 characters.";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
    if (status === "success" || status === "error") {
      setStatus("idle");
    }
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          subject: `Portfolio Message from ${formData.name.trim()}`,
          from_name: "Richa Portfolio Contact",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const getInputStyle = (hasError) =>
    `w-full rounded-xl px-4 py-3 font-grotesk text-sm outline-none transition-all duration-200 ${
      isLight
        ? "bg-[#F3ECE1]/85 text-[#111111] placeholder:text-[#111111]/45"
        : "bg-white/[0.05] text-[#F4F4F2] placeholder:text-white/35"
    } ${
      hasError
        ? "border border-editorial-red ring-2 ring-editorial-red/15"
        : isLight
          ? "border border-[#111111]/15 focus:border-editorial-red"
          : "border border-white/12 focus:border-editorial-red"
    }`;

  const FieldWarning = ({ text }) =>
    text ? (
      <div
        role="alert"
        className={`mt-2 flex items-center gap-2 rounded-lg px-3 py-1.5 text-[11px] font-grotesk font-medium border-l-2 border-editorial-red ${
          isLight
            ? "bg-editorial-red/[0.09] text-[#A81616]"
            : "bg-editorial-red/[0.14] text-[#FF7A7A]"
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-3.5 h-3.5 shrink-0"
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
        <span>{text}</span>
      </div>
    ) : null;

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between px-6 sm:px-12 pt-36 sm:pt-40 pb-10 scroll-mt-10 overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Column: Editorial Heading + Social Icons + Direct Links */}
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
            connect via any platform below.
          </p>

          {/* Clickable Liquid-Glass Social Icons (Mail, GitHub, LinkedIn) */}
          <div className="mt-7 flex items-center gap-4">
            {/* Mail Icon */}
            <a
              href={`mailto:${myEmail}`}
              aria-label="Send an email"
              title="Email Richa"
              className="liquid-glass-icon group relative w-12 h-12 rounded-[15px] flex items-center justify-center text-editorial-text hover:text-editorial-red hover:scale-110 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-5 h-5"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>

            {/* GitHub Icon */}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open GitHub profile"
              title="GitHub Profile"
              className="liquid-glass-icon group relative w-12 h-12 rounded-[15px] flex items-center justify-center text-editorial-text hover:text-editorial-red hover:scale-110 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            {/* LinkedIn Icon */}
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open LinkedIn profile"
              title="LinkedIn Profile"
              className="liquid-glass-icon group relative w-12 h-12 rounded-[15px] flex items-center justify-center text-editorial-text hover:text-editorial-red hover:scale-110 transition-all duration-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-5 h-5"
              >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>
          </div>

          {/* Direct Contact Details */}
          <div className="mt-8 space-y-4 max-w-md">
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
            <div className="pt-4 border-t border-editorial-border/15">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-1">
                GitHub
              </span>
              <a
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                className="font-grotesk text-sm sm:text-base font-medium text-editorial-text hover:text-editorial-red transition-colors"
              >
                github.com/Richa-1410 ↗
              </a>
            </div>

            {/* LinkedIn Row */}
            <div className="pt-4 border-t border-editorial-border/15">
              <span className="block text-[10px] uppercase tracking-[0.2em] text-editorial-muted font-semibold mb-1">
                LinkedIn
              </span>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="font-grotesk text-sm sm:text-base font-medium text-editorial-text hover:text-editorial-red transition-colors"
              >
                Richa Kumari Verma ↗
              </a>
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

        {/* Right Column: Direct-to-Gmail Editorial Form with Custom Validation */}
        <div
          className={`lg:col-span-6 transition-all duration-700 delay-150 ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <form
            onSubmit={handleSubmit}
            noValidate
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
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className={getInputStyle(Boolean(errors.name))}
                />
                <FieldWarning text={errors.name} />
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
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={getInputStyle(Boolean(errors.email))}
                />
                <FieldWarning text={errors.email} />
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
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or opportunity..."
                  className={`${getInputStyle(Boolean(errors.message))} resize-none`}
                />
                <FieldWarning text={errors.message} />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-full bg-editorial-red text-white font-grotesk text-xs uppercase tracking-[0.22em] font-semibold shadow-[0_8px_24px_rgba(227,38,38,0.35)] hover:opacity-90 disabled:opacity-60 transition-all"
              >
                {status === "sending" ? "Sending Message..." : "Send Message →"}
              </button>

              {/* Editorial Status Banner */}
              {status === "success" && (
                <div
                  role="status"
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-grotesk font-medium border ${
                    isLight
                      ? "bg-[#111111]/[0.06] border-[#111111]/15 text-[#111111]"
                      : "bg-white/[0.06] border-white/15 text-[#F4F4F2]"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
                  <span>
                    Message delivered! Thanks for reaching out — I&apos;ll get
                    back to you soon.
                  </span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-grotesk font-medium border border-editorial-red/40 ${
                    isLight
                      ? "bg-editorial-red/[0.08] text-[#A81616]"
                      : "bg-editorial-red/[0.14] text-[#FF7A7A]"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-editorial-red shrink-0" />
                  <span>
                    Could not send right now. Please email directly at{" "}
                    <a
                      href={`mailto:${myEmail}`}
                      className="underline font-semibold"
                    >
                      {myEmail}
                    </a>
                    .
                  </span>
                </div>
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