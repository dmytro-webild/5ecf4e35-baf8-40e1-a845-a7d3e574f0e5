import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { scrollRange, useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GalleryItem = { title: string; imageSrc: string; imageAlt?: string };

type GalleryWindowMergeProps = {
  word?: string;
  quote?: string;
  credit?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
  className?: string;
};

const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=1200`;

const defaultItems: GalleryItem[] = [
  { title: "The lemon courtyard", imageSrc: pexels(13888606), imageAlt: "Courtyard with lemon trees" },
  { title: "The garden path", imageSrc: pexels(17086146), imageAlt: "Stone path under a pergola" },
  { title: "The shutters", imageSrc: pexels(3445683), imageAlt: "White facade with blue shutters" },
];

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_PHOTO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const STOPS = [0, 0.55, 0.8];

const useInset = (progress: MotionValue<number>, top: number[], right: number[], bottom: number[], left: number[]) => {
  const t = useTransform(progress, STOPS, top);
  const r = useTransform(progress, STOPS, right);
  const b = useTransform(progress, STOPS, bottom);
  const l = useTransform(progress, STOPS, left);
  return useMotionTemplate`inset(${t}% ${r}% ${b}% ${l}%)`;
};

const GalleryWindowMerge = ({
  word = "Residences",
  quote = "Every residence begins with a vision. We transform that vision into thoughtfully designed spaces that celebrate architecture, craftsmanship and the art of living.",
  credit,
  imageSrc = pexels(36808514),
  imageAlt = "Warm timber custom residence surrounded by natural landscape",
  items = defaultItems,
  ariaLabel,
  className,
}: GalleryWindowMergeProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");
  const reduce = useReducedMotion();
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileIn = useInView(mobileRef, { once: true, amount: 0.2 });
  const mobileReady = useImageReady(mobileRef, mobileIn);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });
  const { scrollYProgress: mobileScroll } = useScroll({ target: mobileRef, offset: ["start end", "end start"] });

  // Signature split-window architectural merge
  const leftClip = useInset(scrollYProgress, [10, 18.5, 0], [56, 50, 0], [45, 18.5, 0], [1, 1, 0]);
  const rightClip = useInset(scrollYProgress, [45, 18.5, 0], [1, 1, 0], [10, 18.5, 0], [56, 50, 0]);
  const seamOpacity = useTransform(scrollYProgress, [0.45, 0.55, 0.62], [0, 1, 0]);

  // Subtle continuous cinematic camera drift with safe bleed margins
  const imageScale = useTransform(scrollYProgress, [0, 0.78, 1], [1.18, 1.1, 1.08]);
  const imageY = useTransform(scrollYProgress, [0, 1], ["-2.2%", "2.2%"]);

  // Softly feathered readability scrims fading in as the frame opens
  const shadeOpacity = useTransform(scrollYProgress, scrollRange(0.55, 0.78), [0, 1]);

  // Masked headline reveal + quiet upward depth drift
  const wordY = useTransform(scrollYProgress, scrollRange(0.56, 0.78), ["112%", "0%"], {
    ease: (v) => 1 - Math.pow(1 - v, 3),
  });
  const wordOpacity = useTransform(scrollYProgress, scrollRange(0.56, 0.7), [0, 1]);
  const wordDriftY = useTransform(scrollYProgress, scrollRange(0.78, 1), [0, -14]);

  // Hairline rule & brand statement reveal
  const ruleScaleX = useTransform(scrollYProgress, scrollRange(0.66, 0.8), [0, 1], {
    ease: (v) => 1 - Math.pow(1 - v, 3),
  });
  const captionOpacity = useTransform(scrollYProgress, scrollRange(0.7, 0.86), [0, 1]);
  const captionY = useTransform(scrollYProgress, scrollRange(0.7, 0.88), [22, 0], {
    ease: (v) => 1 - Math.pow(1 - v, 3),
  });
  const captionClipTop = useTransform(scrollYProgress, scrollRange(0.7, 0.86), [100, 0], {
    ease: (v) => 1 - Math.pow(1 - v, 3),
  });
  const captionClip = useMotionTemplate`inset(${captionClipTop}% 0% -12% 0%)`;
  const captionDriftY = useTransform(scrollYProgress, scrollRange(0.88, 1), [0, -6]);

  // Mobile continuous parallax drift with safe bleed margins
  const mobileParallaxY = useTransform(mobileScroll, [0, 1], ["-2.2%", "2.2%"]);
  const mobileParallaxScale = useTransform(mobileScroll, [0, 1], [1.12, 1.08]);

  const count = items.length;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: count > 1, align: "center", active: count > 1 });
  const [active, setActive] = useState(0);
  const onSelect = useCallback((api: EmblaCarouselType) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? word ?? "Gallery"}
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      {!reduce && (
        <div ref={trackRef} className="relative hidden h-[300svh] lg:block">
          <div className="sticky top-0 h-svh w-full overflow-hidden bg-deep">
            <motion.div style={{ clipPath: leftClip }} className="absolute inset-0">
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                style={{ scale: imageScale, y: imageY }}
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </motion.div>
            <motion.div aria-hidden="true" style={{ clipPath: rightClip }} className="absolute inset-0">
              <MotionMedia
                src={imageSrc}
                alt=""
                loading="lazy"
                decoding="async"
                style={{ scale: imageScale, y: imageY }}
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </motion.div>
            <motion.div
              aria-hidden="true"
              style={{ opacity: seamOpacity }}
              className="absolute left-1/2 top-[18.5%] h-[63%] w-px -translate-x-1/2 bg-background/90"
            />

            {/* Restrained editorial readability scrims preserving the warm timber centerpiece */}
            <motion.div aria-hidden="true" style={{ opacity: shadeOpacity }} className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-deep/10" />
              <div className="absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-deep/65 via-deep/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-deep/85 via-deep/45 to-transparent" />
            </motion.div>

            {/* Balanced upper editorial masthead clearing the fixed navigation */}
            <motion.div
              style={{ y: wordDriftY }}
              className="pointer-events-none absolute inset-x-0 top-0 flex flex-col items-center px-[var(--gutter)] pt-[clamp(4.75rem,10.5svh,8.5rem)] text-center text-deep-foreground will-change-transform"
            >
              <div className="overflow-hidden -mt-[0.06em] pt-[0.06em] pb-[0.14em] -mb-[0.08em]">
                <motion.h2
                  style={{ y: wordY, opacity: wordOpacity }}
                  className="font-serif text-[clamp(4.5rem,11.2vw,10.5rem)] font-normal uppercase leading-[0.9] tracking-[-0.02em] text-deep-foreground [overflow-wrap:anywhere] will-change-transform"
                >
                  {word}
                </motion.h2>
              </div>
            </motion.div>

            {/* Refined lower brand statement anchored with architectural hairline */}
            {(quote || credit) && (
              <motion.div
                style={{ y: captionDriftY }}
                className="pointer-events-none absolute inset-x-0 bottom-[clamp(2rem,5.5svh,4.25rem)] mx-auto flex w-[var(--container)] flex-col items-center text-center text-deep-foreground will-change-transform"
              >
                <motion.div
                  aria-hidden="true"
                  style={{ scaleX: ruleScaleX }}
                  className="mb-[clamp(1.1rem,2.4svh,1.65rem)] h-px w-14 origin-center bg-secondary"
                />
                {quote && (
                  <motion.div style={{ clipPath: captionClip }} className="will-change-[clip-path]">
                    <motion.p
                      style={{ opacity: captionOpacity, y: captionY }}
                      className="max-w-[40rem] text-balance font-serif text-[length:clamp(1.25rem,0.95rem+1.15vw,2rem)] font-normal normal-case leading-[1.38] tracking-[0.005em] text-deep-foreground will-change-transform"
                    >
                      {quote}
                    </motion.p>
                  </motion.div>
                )}
                {credit && (
                  <motion.p
                    style={{ opacity: captionOpacity, y: captionY }}
                    className="mt-4 font-sans text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary"
                  >
                    {credit}
                  </motion.p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      )}

      <div ref={mobileRef} className={cn("relative h-[88svh] min-h-[34rem] w-full overflow-hidden bg-deep", !reduce && "lg:hidden")}>
        <motion.div
          style={reduce ? undefined : { y: mobileParallaxY, scale: mobileParallaxScale }}
          className="absolute inset-0 will-change-transform"
        >
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            initial={reduce ? false : { scale: 1.08 }}
            animate={mobileIn && mobileReady ? { scale: 1 } : undefined}
            transition={{ duration: 1.6, ease: EASE_PHOTO }}
            className="h-full w-full object-cover object-center will-change-transform"
          />
        </motion.div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-deep/10" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[36%] bg-gradient-to-b from-deep/65 via-deep/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-deep/85 via-deep/50 to-transparent"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center px-[var(--gutter)] pt-[clamp(5.25rem,11svh,7rem)] text-center text-deep-foreground lg:pt-[clamp(4.75rem,10.5svh,8.5rem)]">
          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="overflow-hidden -mt-[0.06em] pt-[0.06em] pb-[0.14em] -mb-[0.08em]"
          >
            <motion.h2
              variants={{
                hidden: { y: "110%", opacity: 0 },
                show: { y: "0%", opacity: 1, transition: { duration: 1.15, ease: EASE_EDITORIAL } },
              }}
              className="font-serif text-[clamp(2.9rem,13.5vw,5.25rem)] font-normal uppercase leading-[0.9] tracking-[-0.02em] text-deep-foreground [overflow-wrap:anywhere] lg:text-[clamp(4.5rem,11.2vw,10.5rem)]"
            >
              {word}
            </motion.h2>
          </motion.div>
        </div>

        {(quote || credit) && (
          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="pointer-events-none absolute inset-x-0 bottom-[clamp(2rem,5svh,3rem)] mx-auto flex w-[var(--container)] flex-col items-center text-center text-deep-foreground lg:bottom-[clamp(2rem,5.5svh,4.25rem)]"
          >
            <motion.div
              aria-hidden="true"
              variants={{
                hidden: { scaleX: 0 },
                show: { scaleX: 1, transition: { duration: 0.9, ease: EASE_EDITORIAL, delay: 0.15 } },
              }}
              className="mb-4 h-px w-12 origin-center bg-secondary lg:mb-[clamp(1.1rem,2.4svh,1.65rem)] lg:w-14"
            />
            {quote && (
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 18, clipPath: "inset(100% 0% -12% 0%)" },
                  show: {
                    opacity: 1,
                    y: 0,
                    clipPath: "inset(0% 0% -12% 0%)",
                    transition: { duration: 1, ease: EASE_EDITORIAL, delay: 0.25 },
                  },
                }}
                className="max-w-[30rem] text-balance font-serif text-[length:clamp(1.1875rem,1rem+1vw,1.5rem)] font-normal normal-case leading-[1.42] tracking-[0.005em] text-deep-foreground lg:max-w-[40rem] lg:text-[length:clamp(1.25rem,0.95rem+1.15vw,2rem)] lg:leading-[1.38]"
              >
                {quote}
              </motion.p>
            )}
            {credit && (
              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE_EDITORIAL, delay: 0.35 } },
                }}
                className="mt-3 font-sans text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary"
              >
                {credit}
              </motion.p>
            )}
          </motion.div>
        )}
      </div>

      {count > 0 && (
        <div className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex">
              {items.map((item, index) => (
                <li
                  key={`${item.title}-${item.imageSrc}`}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  className="min-w-0 shrink-0 grow-0 basis-full px-[calc(var(--gap)/2)] lg:basis-[78%]"
                >
                  <div className="border border-foreground/20 p-2">
                    <EraArchWindow className="aspect-[4/3] w-full rounded-[var(--radius-image)] lg:aspect-[16/9]">
                      <Media
                        src={item.imageSrc}
                        alt={item.imageAlt ?? item.title}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </EraArchWindow>
                  </div>
                  <p
                    className={cn(
                      "mt-4 text-center text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground transition-opacity duration-[var(--dur-base)] [overflow-wrap:anywhere]",
                      index === active ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {item.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          {count > 1 && (
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M15 8H2M7 3 2 8l5 5" />
                </svg>
              </button>
              <div className="flex items-center gap-4 text-[length:var(--text-label)] font-semibold tabular-nums">
                <p aria-hidden="true">{active + 1}</p>
                <div aria-hidden="true" className="h-px w-16 bg-current" />
                <p aria-hidden="true">{count}</p>
              </div>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M1 8h13M9 3l5 5-5 5" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default GalleryWindowMerge;
