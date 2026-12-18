"use client";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const services = [
  {
    label: "CNC Turning",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-sky-400"
      >
        <rect x="2" y="7" width="6" height="10" rx="1" />
        <path d="M8 9h4v6H8z" />
        <path d="M12 12h7" />
        <path d="M19 9v6" />
        <path d="M16 15l3-3-3-3" />
        <path d="M2 20h20" />
      </svg>
    ),
  },
  {
    label: "VMC Machining",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-sky-400"
      >
        <path d="M4 20h16" />
        <path d="M6 20V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v15" />
        <path d="M10 4v5h4V4" />
        <path d="M12 9v5" />
        <rect x="9" y="16" width="6" height="4" />
      </svg>
    ),
  },
  {
    label: "Precision Components",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-sky-400"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.604.852.997 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
      </svg>
    ),
  },
  {
    label: "Machine Manufacturing for Design & Development",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8 text-sky-400"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8" />
        <path d="M12 17v4" />
        <path d="M12 7l4 2.2v4.6L12 16l-4-2.2V9.2L12 7z" />
        <path d="M12 11.5L16 9.2" />
        <path d="M12 11.5v4.5" />
        <path d="M12 11.5L8 9.2" />
      </svg>
    ),
  },
];

export default function Banner() {
  return (
    <section className="relative w-full overflow-hidden bg-[#04122b] text-white">
      {/* Background YouTube Video */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <iframe
          src="https://www.youtube.com/embed/Rm0dDz-DEvo?autoplay=1&mute=1&loop=1&playlist=Rm0dDz-DEvo&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
          title="Nexture Industries Precision Machining Background"
          allow="autoplay; encrypted-media"
          className="absolute left-1/2 top-1/2 h-[56.25vw] min-h-full w-[177.78vh] min-w-full -translate-x-1/2 -translate-y-1/2 border-0"
        />
        {/* Left-to-right dark blue gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#031026]/95 via-[#061c3d]/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto flex min-h-[calc(100dvh-56px)] max-w-7xl flex-col justify-center px-5 py-6 sm:min-h-[calc(100dvh-64px)] sm:px-6 sm:py-12 lg:px-12">
        <div className="max-w-2xl">
          {/* Company Header */}
          <div className="mb-3 inline-block border-l-4 border-sky-400 pl-3 sm:mb-6 sm:pl-4">
            <p className="text-base font-extrabold tracking-wider text-sky-400 sm:text-xl">
              NEXTURE <span className="text-white">INDUSTRIES CO.</span>
            </p>
            <p className="text-[10px] font-medium tracking-[0.35em] text-zinc-300 sm:text-xs">
              VADODARA
            </p>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl font-extrabold uppercase leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            <span className="block text-white">PRECISION MACHINING.</span>
            <span className="block text-sky-400">BUILT ON TRUST.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-3 text-sm font-medium text-zinc-200 sm:mt-5 sm:text-lg">
            Precision Job Work &bull; Machine Manufacturing for Design &amp;
            Development
          </p>

          {/* Services Strip */}
          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 sm:mt-8 sm:grid-cols-4 sm:gap-4 sm:pt-6">
            {services.map((service) => (
              <div
                key={service.label}
                className="flex flex-col items-center gap-1.5 border-l border-sky-400/30 px-2 text-center text-[11px] font-medium leading-snug text-zinc-200 first:border-l-0 sm:gap-2.5 sm:px-3 sm:text-sm"
              >
                {service.icon}
                <span>{service.label}</span>
              </div>
            ))}
          </div>

          {/* Bottom Partner Badge */}
          <div className="mt-5 inline-flex items-center gap-2.5 rounded-r-full border border-sky-400/40 bg-[#071f44]/80 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm sm:mt-8 sm:gap-3 sm:px-5 sm:py-2.5 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-sky-400 sm:h-2.5 sm:w-2.5" />
            <span>Your Trusted Manufacturing Partner</span>
          </div>
        </div>

        {/* Scroll Down Indicator */}
        <button
          type="button"
          aria-label="Scroll down"
          onClick={() =>
            window.scrollBy({
              top: window.innerHeight - 64,
              behavior: "smooth",
            })
          }
          className="absolute bottom-4 left-1/2 flex -translate-x-1/2 cursor-pointer flex-col items-center gap-1 text-sky-300/80 transition-colors hover:text-sky-300"
        >
          <span className="flex h-7 w-4 items-start justify-center rounded-full border border-sky-400/60 p-1">
            <span className="h-1.5 w-1 animate-bounce rounded-full bg-sky-400" />
          </span>
          <KeyboardArrowDownIcon className="!h-5 !w-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
}
