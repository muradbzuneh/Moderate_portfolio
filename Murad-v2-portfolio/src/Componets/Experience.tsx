import { useEffect, useState } from "react";
import { credentials, type CredentialItem } from "../data/experience";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronRight, Maximize2, X } from "lucide-react";
import { FiArrowUpRight } from "react-icons/fi";

const Experience = () => {
  const { ref: revealRef, isVisible } = useScrollAnimation(0.05);
  const prefersReducedMotion = Boolean(useReducedMotion());

  // Desktop master-detail always keeps one active item so right pane is never empty
  const [selectedId, setSelectedId] = useState<string>(credentials[0].id);
  // Mobile accordion starts collapsed and toggles cleanly on touch
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  // Lightbox image preview
  const [previewItem, setPreviewItem] = useState<CredentialItem | null>(null);

  const activeItem =
    credentials.find((item) => item.id === selectedId) ?? credentials[0];
  const ActiveIcon = activeItem.icon;

  useEffect(() => {
    if (!previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewItem]);

  return (
    <section
      id="credentials"
      ref={revealRef as React.RefObject<HTMLElement>}
      className="mx-auto max-w-6xl py-8 sm:py-10"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: prefersReducedMotion ? 0.15 : 0.6 }}
      >
        {/* Section Heading matching About & Skills */}
        <div className="mb-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
            Experience & <span className="text-cyan-400">Credentials</span>
          </h2>
          <div className="w-20 h-1.5 bg-cyan-400 rounded-full" />
        </div>

        {/* Desktop (md+): Balanced Master-Detail Split Layout */}
        <div className="hidden md:grid md:grid-cols-12 gap-6 items-stretch">
          {/* Left Column (5/12): Header & Title Index */}
          <div
            role="tablist"
            aria-label="Experience and credentials list"
            className="md:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl shadow-cyan-500/5 divide-y divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden flex flex-col"
          >
            {credentials.map((item) => {
              const Icon = item.icon;
              const isSelected = item.id === activeItem.id;

              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`group relative flex-1 w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 ${
                    isSelected
                      ? "bg-cyan-500/[0.08] dark:bg-cyan-400/[0.09]"
                      : "hover:bg-slate-50/90 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {isSelected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full bg-cyan-500 dark:bg-cyan-400"
                    />
                  )}

                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`h-9 w-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-cyan-500/15 border-cyan-500/40 text-cyan-600 dark:text-cyan-400"
                          : "bg-slate-100/80 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700/70 text-slate-500 dark:text-slate-400 group-hover:text-cyan-500 dark:group-hover:text-cyan-400"
                      }`}
                    >
                      <Icon className="text-lg" />
                    </div>

                    <div className="min-w-0">
                      <h3
                        className={`text-sm lg:text-[15px] font-bold leading-snug transition-colors ${
                          isSelected
                            ? "text-cyan-600 dark:text-cyan-400"
                            : "text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {item.period} · {item.badge}
                      </p>
                    </div>
                  </div>

                  <ChevronRight
                    size={17}
                    aria-hidden="true"
                    className={`shrink-0 transition-all duration-200 ${
                      isSelected
                        ? "text-cyan-500 dark:text-cyan-400 translate-x-0.5"
                        : "text-slate-400 dark:text-slate-500 group-hover:text-cyan-500 group-hover:translate-x-0.5"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Column (7/12): Proportional Detail Panel */}
          <div className="md:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl shadow-cyan-500/5 overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeItem.id}
                role="tabpanel"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: prefersReducedMotion ? 0.12 : 0.22, ease: "easeOut" }}
                className="flex-1 flex flex-col justify-between h-full"
              >
                <div>
                  {/* Compact Visual Preview Banner */}
                  <div className="relative h-44 lg:h-48 w-full overflow-hidden bg-slate-900 group/img">
                    <img
                      src={activeItem.image}
                      alt={activeItem.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover/img:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-slate-950/10" />

                    <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 backdrop-blur-md text-xs font-semibold text-cyan-300">
                      <ActiveIcon className="text-sm" />
                      <span>{activeItem.badge}</span>
                    </div>

                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-950/75 border border-white/15 backdrop-blur-md text-xs font-medium text-slate-200">
                      {activeItem.period}
                    </span>

                    <button
                      type="button"
                      onClick={() => setPreviewItem(activeItem)}
                      className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 hover:bg-cyan-500 text-white hover:text-slate-950 border border-white/15 text-xs font-semibold backdrop-blur-md transition-colors"
                    >
                      <Maximize2 size={13} />
                      <span>Preview</span>
                    </button>
                  </div>

                  {/* Detail Copy */}
                  <div className="p-5 lg:p-6 space-y-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                        {activeItem.subtitle}
                      </p>
                      <h3 className="text-xl lg:text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                        {activeItem.title}
                      </h3>
                    </div>

                    <p className="text-sm lg:text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeItem.description}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {activeItem.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-xs font-semibold rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 border border-cyan-500/25"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 lg:px-6 py-3.5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-950/30">
                  <div className="flex flex-wrap items-center gap-4">
                    {activeItem.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
                      >
                        <span>{link.label}</span>
                        <FiArrowUpRight size={16} />
                      </a>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setPreviewItem(activeItem)}
                    className="text-xs font-semibold text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
                  >
                    Quick Image View
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile (< md): Compact Collapsible Rows with Down Arrow */}
        <div className="md:hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-xl shadow-cyan-500/5 divide-y divide-slate-200/80 dark:divide-slate-800/80 overflow-hidden">
          {credentials.map((item) => {
            const Icon = item.icon;
            const isOpen = mobileExpandedId === item.id;
            const panelId = `mobile-credential-${item.id}`;

            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setMobileExpandedId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-cyan-500 dark:text-cyan-400"
                          : "text-slate-400 dark:text-slate-500"
                      }`}
                    />
                    <Icon
                      className="text-lg text-cyan-500 dark:text-cyan-400 shrink-0"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.period} · {item.badge}
                      </p>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: "auto" }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: prefersReducedMotion ? 0.12 : 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 space-y-3">
                        <div className="relative h-36 w-full rounded-xl overflow-hidden bg-slate-900">
                          <img
                            src={item.image}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                          {item.subtitle}
                        </p>

                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 pt-1">
                          {item.links.map((link) => (
                            <a
                              key={link.href}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-bold text-cyan-600 dark:text-cyan-400 hover:underline underline-offset-4"
                            >
                              <span>{link.label}</span>
                              <FiArrowUpRight size={14} />
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Lightbox Image Preview Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="credential-preview-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
                <div>
                  <h3 id="credential-preview-title" className="text-sm sm:text-base font-bold text-white">
                    {previewItem.title}
                  </h3>
                  <p className="text-xs text-slate-400">{previewItem.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  aria-label="Close preview"
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="bg-slate-950 max-h-[70vh] flex items-center justify-center p-3">
                <img
                  src={previewItem.image}
                  alt={previewItem.title}
                  className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
                />
              </div>

              <div className="px-5 py-3 border-t border-slate-800 flex flex-wrap items-center justify-end gap-4">
                {previewItem.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>{link.label}</span>
                    <FiArrowUpRight size={15} />
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Experience;
