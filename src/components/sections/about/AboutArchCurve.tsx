import { useEffect, useId, useRef, useState } from "react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Slide = { imageSrc: string; imageAlt?: string };

type AboutArchCurveProps = {
  title?: string;
  label?: string;
  placeTitle?: string;
  philosophy?: string;
  description?: string;
  note?: string;
  items?: Slide[];
  className?: string;
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.75, 0, 0.25, 1];

const RAYS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];

const AboutArchCurve = ({
  title = "Crafted to endure",
  label = "Our architectural philosophy",
  placeTitle = "Stone and light",
  philosophy,
  description,
  note,
  items = [],
  className,
}: AboutArchCurveProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");

  const photoRef = useRef<HTMLDivElement>(null);
  const photoInView = useInView(photoRef, { once: true, amount: 0.2 });
  const photoReady = useImageReady(photoRef, photoInView);

  const { scrollYProgress: photoScroll } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const parallaxY = useTransform(photoScroll, [0, 1], ["-5%", "5%"]);

  const pathId = useId().replace(/:/g, "");
  const count = items.length;
  const [active, setActive] = useState(0);
  const current = count ? active % count : 0;
  const go = (step: number) => setActive((i) => (i + step + count) % count);

  useEffect(() => {
    if (reduce || count < 2) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), 5500);
    return () => window.clearInterval(id);
  }, [reduce, count]);

  return (
    <section
      ref={sectionRef}
      aria-label={label || title || "About"}
      className={cn(
        "relative z-10 overflow-x-clip bg-secondary pb-[var(--section-space)] pt-[clamp(3.5rem,7svh,6.5rem)] text-secondary-foreground",
        className,
      )}
    >
      {/* Top curved emblem & philosophy masthead */}
      <div className="mx-auto flex w-[var(--container)] max-w-[54rem] flex-col items-center">
        {title && (
          <div className="relative w-full">
            <svg
              viewBox="0 0 1000 440"
              aria-hidden="true"
              className="block h-auto w-full overflow-visible"
            >
              <defs>
                <path
                  id={pathId}
                  d="M 140 430 A 360 360 0 0 1 860 430"
                  fill="none"
                />
              </defs>
              <motion.path
                d="M 205 430 A 295 295 0 0 1 795 430"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.22"
                initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.6, ease: EASE }}
              />
              <motion.text
                fill="currentColor"
                fontSize={48}
                textAnchor="middle"
                className="uppercase [font-family:var(--font-heading)]"
                initial={reduce ? false : { letterSpacing: "0.08em", opacity: 0 }}
                whileInView={{ letterSpacing: "0.28em", opacity: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1.9, ease: EASE }}
              >
                <textPath href={`#${pathId}`} startOffset="50%">
                  {title}
                </textPath>
              </motion.text>
            </svg>
            <h2 className="sr-only">{title}</h2>

            {/* Emblem anchored cleanly inside the arch base across viewports */}
            <div className="relative -mt-12 flex flex-col items-center gap-3.5 sm:absolute sm:inset-x-0 sm:bottom-[clamp(0.75rem,3vw,2.5rem)] sm:mt-0 sm:gap-4">
              <motion.svg
                viewBox="0 0 40 40"
                aria-hidden="true"
                initial={reduce ? false : { opacity: 0, rotate: -25, scale: 0.9 }}
                whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.15 }}
                className="h-7 w-7 text-current sm:h-8 sm:w-8 lg:h-9 lg:w-9"
              >
                {RAYS.map((deg) => (
                  <line
                    key={deg}
                    x1="20"
                    y1="4"
                    x2="20"
                    y2="36"
                    stroke="currentColor"
                    strokeWidth="0.9"
                    transform={`rotate(${deg} 20 20)`}
                  />
                ))}
              </motion.svg>
              <div className="h-9 w-px sm:h-11 lg:h-12">
                <DrawOnScroll
                  d="M0.5 0 V48"
                  viewBox="0 0 1 48"
                  strokeWidth={1}
                  className="h-full text-secondary-foreground opacity-45"
                />
              </div>
              {label && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.85, ease: EASE, delay: 0.2 }}
                  className="max-w-[19rem] text-balance text-center font-sans text-[length:var(--text-label)] font-medium uppercase leading-[1.5] tracking-[0.26em] text-secondary-foreground/80"
                >
                  {label}
                </motion.p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Dominant headline anchor */}
      <div className="mx-auto mt-[clamp(3rem,6svh,5.25rem)] w-[var(--container)]">
        {placeTitle && (
          <div className="flex flex-col items-center">
            <EraTitle
              text={placeTitle}
              className="text-[length:clamp(3.15rem,1.2rem+7.8vw,8.25rem)] uppercase leading-[0.86] tracking-[-0.025em]"
            />
          </div>
        )}

        {/* Fine architectural drafting hairline */}
        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.25, ease: EASE }}
          className="mt-[clamp(2.25rem,4.5svh,3.75rem)] h-px w-full origin-left bg-secondary-foreground/20"
        />

        {/* Asymmetrical editorial spread: art-directed photograph + philosophy */}
        <div className="mt-[clamp(2.5rem,5svh,4.5rem)] grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:items-center lg:gap-x-[clamp(2rem,4vw,4.5rem)]">
          {/* Primary architectural photograph */}
          {count > 0 && (
            <div className="min-w-0 lg:col-span-7">
              <motion.div
                ref={photoRef}
                initial={reduce ? false : "hidden"}
                animate={reduce || (photoInView && photoReady) ? "show" : "hidden"}
                className="relative w-full"
              >
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                    show: {
                      clipPath: "inset(0% 0% 0% 0%)",
                      transition: { duration: 1.3, ease: EASE_CURTAIN },
                    },
                  }}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image)] bg-secondary-foreground/5 lg:aspect-[6/5]"
                >
                  <motion.div
                    style={reduce ? undefined : { y: parallaxY }}
                    className="absolute -inset-y-[7%] inset-x-0 will-change-transform"
                  >
                    <AnimatePresence initial={false}>
                      <MotionMedia
                        key={items[current].imageSrc}
                        src={items[current].imageSrc}
                        alt={items[current].imageAlt ?? ""}
                        loading="lazy"
                        decoding="async"
                        initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.25, ease: EASE }}
                        className="h-full w-full object-cover object-center"
                      />
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              </motion.div>

              {count > 1 && (
                <div className="mt-5 flex items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <p className="font-sans text-[length:var(--text-label)] font-medium tabular-nums tracking-[0.14em] text-secondary-foreground/80">
                      {String(current + 1).padStart(2, "0")}
                    </p>
                    <div aria-hidden="true" className="h-px w-16 bg-secondary-foreground/25">
                      <motion.div
                        key={current}
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reduce ? 0 : 5.5, ease: "linear" }}
                        className="h-px w-full origin-left bg-secondary-foreground"
                      />
                    </div>
                    <p
                      aria-hidden="true"
                      className="font-sans text-[length:var(--text-label)] font-medium tabular-nums tracking-[0.14em] text-secondary-foreground/75"
                    >
                      {String(count).padStart(2, "0")}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => go(-1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-foreground/35 transition-colors duration-300 hover:border-secondary-foreground focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-secondary-foreground"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                        <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth={1.1} />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => go(1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-secondary-foreground/35 transition-colors duration-300 hover:border-secondary-foreground focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-secondary-foreground"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                        <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth={1.1} />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Brand philosophy narrative column */}
          <div
            className={cn(
              "flex min-w-0 flex-col items-start",
              count > 0 ? "lg:col-span-5 lg:pl-[clamp(0.5rem,2.5vw,2.5rem)]" : "mx-auto max-w-[38rem] items-center text-center",
            )}
          >
            {note && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.85, ease: EASE }}
                className="font-sans text-[length:var(--text-label)] font-medium uppercase tracking-[0.24em] text-secondary-foreground/75"
              >
                {note}
              </motion.p>
            )}

            <motion.div
              aria-hidden="true"
              initial={reduce ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 1, ease: EASE, delay: 0.1 }}
              className={cn(
                "my-[clamp(1.5rem,3svh,2rem)] h-px w-12 origin-left bg-secondary-foreground/40",
                count === 0 && "origin-center",
              )}
            />

            {philosophy && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 1, ease: EASE, delay: 0.15 }}
                className="max-w-[26ch] font-serif text-[length:clamp(1.5rem,1.1rem+1.1vw,2.2rem)] font-normal normal-case leading-[1.3] tracking-[-0.005em] text-secondary-foreground"
              >
                {philosophy}
              </motion.p>
            )}

            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
                className={cn(
                  "max-w-[34ch] font-sans text-[length:var(--text-body)] font-normal leading-[1.68] text-secondary-foreground/85",
                  philosophy ? "mt-[clamp(1.5rem,3svh,2.25rem)]" : "",
                )}
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutArchCurve;
