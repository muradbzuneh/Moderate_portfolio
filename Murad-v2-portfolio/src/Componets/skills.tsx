import { skills } from "../data/skills";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { useRotatingCarousel } from "../hooks/useRotatingCarousel";
import CarouselControls from "./CarouselControls";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion, type Variants } from "framer-motion";

type SkillEntry = (typeof skills)[keyof typeof skills][number];

const desktopSkillVariants: Variants = {
  enter: (custom: { direction: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.direction >= 0 ? 48 : -48, scale: 0.96 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (custom: { direction: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.direction >= 0 ? -48 : 48, scale: 0.96 },
};

const mobileSkillVariants: Variants = {
  enter: (custom: { direction: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.direction >= 0 ? 40 : -40, scale: 0.97 },
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (custom: { direction: number; reduced: boolean }) =>
    custom.reduced
      ? { opacity: 0 }
      : { opacity: 0, x: custom.direction >= 0 ? -40 : 40, scale: 0.97 },
};

const SLOT_CLASSES = ["md:col-start-1 md:row-start-1", "md:col-start-2 md:row-start-1"] as const;

const SkillCategoryCard = ({
  category,
  items,
  slotClass = "",
  isMobile,
  direction,
  prefersReducedMotion,
}: {
  category: string;
  items: SkillEntry[];
  slotClass?: string;
  isMobile: boolean;
  direction: number;
  prefersReducedMotion: boolean;
}) => {
  const custom = { direction, reduced: prefersReducedMotion };
  const hasOddTrailing = items.length % 2 === 1;

  return (
    <motion.div
      layout={!isMobile && !prefersReducedMotion ? "position" : false}
      custom={custom}
      variants={isMobile ? mobileSkillVariants : desktopSkillVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={
        prefersReducedMotion
          ? { duration: 0.15 }
          : isMobile
          ? { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
          : {
              layout: { type: "spring", stiffness: 250, damping: 27 },
              opacity: { duration: 0.24 },
              scale: { duration: 0.28 },
            }
      }
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={`${slotClass} w-full h-full md:min-h-[340px] flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-4 sm:p-6 shadow-xl shadow-cyan-500/5 hover:border-cyan-500/50 transition-colors group`}
    >
      <div>
        <h3 className="mb-4 sm:mb-5 text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center justify-between">
          <span>{category}</span>
          <span className="w-2 h-2 rounded-full bg-cyan-400" />
        </h3>

        <ul className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-2.5 sm:gap-3">
          {items.map(({ name, icon: Icon, colorClass, level }, itemIndex) => {
            const isTrailingOdd = hasOddTrailing && itemIndex === items.length - 1;
            return (
              <motion.li
                key={name}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.3, delay: itemIndex * 0.03 }}
                className={`flex flex-col gap-1.5 sm:gap-2 p-2.5 sm:p-3 rounded-xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 text-slate-700 dark:text-slate-200 hover:border-cyan-400 hover:bg-white dark:hover:bg-slate-800 transition-all group/item ${
                  isTrailingOdd
                    ? "min-[360px]:col-span-2 min-[360px]:w-[calc(50%-0.375rem)] min-[360px]:mx-auto"
                    : ""
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Icon
                      className={`text-xl shrink-0 transition-transform duration-200 group-hover/item:scale-110 ${colorClass}`}
                    />
                    <span className="text-xs font-semibold truncate">{name}</span>
                  </div>
                  <span className="text-[11px] font-bold text-cyan-600 dark:text-cyan-400 shrink-0">
                    {level}%
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700/70">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: 0 }}
                    animate={{ width: `${level}%` }}
                    transition={{ duration: prefersReducedMotion ? 0.1 : 0.65, delay: itemIndex * 0.04, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500"
                  />
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const { ref: revealRef, isVisible } = useScrollAnimation(0.05);
  const prefersReducedMotion = Boolean(useReducedMotion());
  const categories = Object.entries(skills);
  const total = categories.length;

  const {
    trackRef,
    stickyRef,
    scrollRunwayStyle,
    safeIndex,
    direction,
    handleNext,
    handlePrev,
    goToIndex,
    handleKeyDown,
    handleTouchStart,
    handleTouchEnd,
    handleWheel,
  } = useRotatingCarousel(total, 260);

  const visiblePair = [
    categories[safeIndex % total],
    categories[(safeIndex + 1) % total],
  ];

  return (
    <section
      id="skills"
      ref={trackRef}
      style={scrollRunwayStyle}
      className="relative mx-auto max-w-6xl"
    >
      <div
        ref={stickyRef}
        className="sticky top-[60px] sm:top-[72px] min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-76px)] flex flex-col justify-center py-6 sm:py-8"
      >
        <motion.div
          ref={revealRef as React.RefObject<HTMLDivElement>}
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: prefersReducedMotion ? 0.2 : 0.8 }}
          className="w-full"
        >
          <div className="mb-6 sm:mb-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3">
              Skills & <span className="text-cyan-500 dark:text-cyan-400">Expertise</span>
            </h2>
            <div className="w-20 h-1.5 bg-cyan-400 rounded-full mx-auto" />
          </div>

          {/* Rotational Showcase: Centered 1-card deck on Mobile, Centered 2-card pair on Desktop */}
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Skills categories"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
            className="w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-2xl"
          >
            {/* Mobile (< md): Centered 1-card rotational deck */}
            <div className="md:hidden w-full max-w-md mx-auto px-1 py-2 overflow-hidden">
              <AnimatePresence
                mode="wait"
                initial={false}
                custom={{ direction, reduced: prefersReducedMotion }}
              >
                <SkillCategoryCard
                  key={`mobile-${categories[safeIndex][0]}`}
                  category={categories[safeIndex][0]}
                  items={categories[safeIndex][1]}
                  isMobile
                  direction={direction}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </AnimatePresence>
            </div>

            {/* Desktop (md+): Centered 2 rotating skill category cards */}
            <div className="hidden md:block w-full max-w-5xl mx-auto">
              <LayoutGroup id="skills-rotating-showcase">
                <div className="relative w-full grid grid-cols-2 gap-6 items-stretch">
                  <AnimatePresence
                    mode="popLayout"
                    initial={false}
                    custom={{ direction, reduced: prefersReducedMotion }}
                  >
                    {visiblePair.map(([category, items], slotIdx) => (
                      <SkillCategoryCard
                        key={category}
                        category={category}
                        items={items}
                        slotClass={SLOT_CLASSES[slotIdx]}
                        isMobile={false}
                        direction={direction}
                        prefersReducedMotion={prefersReducedMotion}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </LayoutGroup>
            </div>
          </div>

          <CarouselControls
            canScrollLeft={total > 1}
            canScrollRight={total > 1}
            activePage={safeIndex}
            pageCount={total}
            onPrev={handlePrev}
            onNext={handleNext}
            onSelectPage={goToIndex}
            labelPrefix="skills"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
