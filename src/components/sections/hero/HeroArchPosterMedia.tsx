import { Fragment, useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { MotionMedia } from "@/components/kit/Media";

type CtaConfig = { text: string; href: string };

type HeroArchPosterMediaProps = {
  eyebrow?: string;
  title?: string;
  italicWord?: string;
  supportingText?: string;
  imageSrc?: string;
  imageAlt?: string;
  primaryCta?: CtaConfig;
  secondaryCta?: CtaConfig;
  scrollLabel?: string;
  scrollHref?: string;
  // Legacy optional props kept for compatibility with existing page definitions
  videoSrc?: string;
  script?: string;
  labelLeft?: string;
  labelRight?: string;
  marquee?: string[];
  cta?: CtaConfig;
  intro?: boolean;
  introDelay?: number;
};

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_PHOTO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const renderLine = (line: string, italicWord?: string) => {
  if (!italicWord) return line;
  const target = italicWord.toLowerCase();
  const tokens = line.split(" ");
  return tokens.map((token, idx) => {
    const clean = token.replace(/[.,;:!?]/g, "").toLowerCase();
    const isItalic = clean === target;
    return (
      <Fragment key={`${token}-${idx}`}>
        {isItalic ? (
          <em className="italic font-normal pr-[0.07em]">{token}</em>
        ) : (
          token
        )}
        {idx < tokens.length - 1 ? " " : null}
      </Fragment>
    );
  });
};

const HeroArchPosterMedia = ({
  eyebrow = "Bespoke residential architecture",
  title = ["Architecture", "Beyond Ordinary."].join(String.fromCharCode(10)),
  italicWord = "Beyond",
  supportingText = "Exceptional custom residences, thoughtfully designed around the way you live.",
  imageSrc = "photo://extraordinary contemporary luxury custom home architecture limestone glass twilight pool warm lighting",
  imageAlt = "Contemporary custom residence featuring natural limestone, expansive glass walls, and warm interior architectural lighting at dusk",
  primaryCta,
  secondaryCta,
  scrollLabel = "Scroll",
  scrollHref = "#about",
  cta,
}: HeroArchPosterMediaProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollY } = useScroll();
  const mediaY = useTransform(scrollY, [0, 900], ["0%", "9%"]);
  const mediaScale = useTransform(scrollY, [0, 900], [1, 1.05]);
  const copyY = useTransform(scrollY, [0, 700], [0, -36]);
  const copyOpacity = useTransform(scrollY, [0, 560], [1, 0.15]);

  const lines = title
    .split(String.fromCharCode(10))
    .map((l) => l.trim())
    .filter(Boolean);
  const accessibleTitle = lines.join(" ");
  const resolvedPrimary = primaryCta ?? cta;

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="sticky top-0 z-0 h-svh min-h-[38rem] w-full overflow-hidden bg-deep text-deep-foreground"
    >
      {/* Full-bleed architectural photography */}
      <motion.div
        style={reduce ? undefined : { y: mediaY, scale: mediaScale }}
        className="absolute inset-x-0 -top-[12%] h-[114%] will-change-transform"
      >
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          initial={reduce ? false : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.9, ease: EASE_PHOTO }}
          className="h-full w-full object-cover object-[50%_45%] will-change-transform"
        />
      </motion.div>

      {/* Restrained charcoal readability scrims — keeps the architecture luminous and unobstructed */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-deep/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-deep/55 via-deep/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-deep/85 via-deep/45 to-transparent"
      />

      {/* Editorial composition anchored to the lower spread, giving the upper architecture room to breathe */}
      <motion.div
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
        className="relative z-10 flex h-full w-full flex-col justify-end pb-[clamp(2rem,4.5svh,3.75rem)] pt-[7rem]"
      >
        <div className="mx-auto w-[var(--container)] lg:pl-[4.75rem] min-[1600px]:pl-0">
          {/* Micro metadata bar & scroll cue */}
          <div className="flex items-end justify-between gap-6 pb-4 sm:pb-5">
            {eyebrow && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, ease: EASE_EDITORIAL, delay: 0.18 }}
                className="font-sans text-[0.6875rem] font-normal uppercase tracking-[0.26em] text-secondary sm:text-[length:var(--text-label)]"
              >
                {eyebrow}
              </motion.p>
            )}

            {scrollLabel && (
              <motion.a
                href={scrollHref}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.75 }}
                className="hidden items-center gap-3 font-sans text-[0.6875rem] font-normal uppercase tracking-[0.24em] text-deep-foreground/75 transition-colors duration-300 hover:text-secondary sm:inline-flex"
              >
                <span>{scrollLabel}</span>
                <span aria-hidden="true" className="relative block h-7 w-px overflow-hidden bg-deep-foreground/25">
                  <motion.span
                    animate={reduce ? undefined : { y: ["-100%", "100%"] }}
                    transition={
                      reduce
                        ? undefined
                        : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="absolute inset-x-0 top-0 block h-full bg-secondary"
                  />
                </span>
              </motion.a>
            )}
          </div>

          {/* Architectural hairline drafting rule */}
          <motion.div
            aria-hidden="true"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.15, ease: EASE_EDITORIAL, delay: 0.25 }}
            className="h-px w-full origin-left bg-deep-foreground/25"
          />

          {/* Asymmetrical 12-column editorial spread */}
          <div className="mt-[clamp(1.5rem,3svh,2.5rem)] grid grid-cols-1 gap-y-7 lg:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)] lg:items-end lg:gap-x-[clamp(2rem,4vw,4.5rem)]">
            {/* Oversized editorial serif headline */}
            <h1
              aria-label={accessibleTitle}
              className="min-w-0 font-serif text-[clamp(2.5rem,10vw,3.9rem)] font-normal normal-case leading-[0.9] tracking-[-0.025em] text-deep-foreground sm:text-[clamp(3.6rem,8vw,5.4rem)] lg:text-[clamp(3.75rem,6.6vw,6.85rem)]"
            >
              <span aria-hidden="true" className="block">
                {lines.map((line, index) => (
                  <span
                    key={`${line}-${index}`}
                    className="block overflow-hidden -mt-[0.06em] pt-[0.06em] pb-[0.22em] -mb-[0.12em]"
                  >
                    <motion.span
                      className="block"
                      initial={reduce ? false : { y: "130%" }}
                      animate={{ y: "0%" }}
                      transition={{
                        duration: 1.05,
                        ease: EASE_EDITORIAL,
                        delay: 0.3 + index * 0.14,
                      }}
                    >
                      {renderLine(line, italicWord)}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            {/* Refined sans-serif supporting text & restrained CTAs */}
            <div className="flex min-w-0 flex-col items-start lg:pb-[0.55rem]">
              {supportingText && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.56 }}
                  className="max-w-[32ch] font-sans text-[0.9375rem] font-normal leading-[1.62] tracking-[0.01em] text-deep-foreground/85 sm:text-[1.03125rem]"
                >
                  {supportingText}
                </motion.p>
              )}

              {(resolvedPrimary || secondaryCta) && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, ease: EASE_EDITORIAL, delay: 0.7 }}
                  className="mt-7 flex w-full flex-col items-start gap-4 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-7 sm:gap-y-4"
                >
                  {resolvedPrimary && (
                    <a
                      href={resolvedPrimary.href}
                      className="group relative inline-flex min-h-[3.125rem] w-full items-center justify-center gap-3 overflow-hidden rounded-none border border-deep-foreground bg-deep-foreground px-6 py-3 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-deep transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-secondary focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:w-auto sm:px-7 sm:text-[0.71875rem]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 translate-y-full bg-secondary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
                      />
                      <span className="relative z-10 whitespace-nowrap">
                        {resolvedPrimary.text}
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.35}
                        className="relative z-10 size-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      />
                    </a>
                  )}

                  {secondaryCta && (
                    <a
                      href={secondaryCta.href}
                      className="group relative inline-flex min-h-[3.125rem] items-center gap-2.5 py-2 font-sans text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-deep-foreground transition-colors duration-300 hover:text-secondary focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-secondary sm:text-[0.71875rem]"
                    >
                      <span className="relative pb-1.5">
                        <span className="whitespace-nowrap">{secondaryCta.text}</span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-px bg-deep-foreground/45"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-secondary transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
                        />
                      </span>
                      <ArrowRight
                        aria-hidden="true"
                        strokeWidth={1.25}
                        className="mb-1.5 size-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                      />
                    </a>
                  )}
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroArchPosterMedia;
