import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MiniProductCard, { type MiniProduct } from "@/components/kit/MiniProductCard";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { useWordLines } from "@/components/kit/useWordLines";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Ease = [number, number, number, number];
const EXPO_OUT: Ease = [0.19, 1, 0.22, 1];
const HERO: Ease = [0.616, 0.007, 0.132, 1.002];
const POWER2_IN: Ease = [0.55, 0.055, 0.675, 0.19];
const POWER2_IN_OUT: Ease = [0.455, 0.03, 0.515, 0.955];
const smooth = (t: number) => {
  const x = Math.min(1, Math.max(0, t));
  return x * x * (3 - 2 * x);
};

type TestimonialItem = {
  name: string;
  quote: string;
  role: string;
  imageSrc: string;
  imageAlt?: string;
  backgroundSrc: string;
  backgroundAlt?: string;
};

type TestimonialStickyPhotosProps = {
  stickyTitle?: string;
  title?: string;
  items?: TestimonialItem[];
  products?: MiniProduct[];
  productButtonText?: string;
  ariaLabel?: string;
  className?: string;
};

function UnmaskTitle({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const lines = useWordLines(ref, text);
  const words = text.split(/\s+/).filter(Boolean);
  const show = reduce || inView;
  const firstOfLine: number[] = [];
  lines.forEach((line, wi) => {
    if (firstOfLine[line] === undefined) firstOfLine[line] = wi;
  });

  return (
    <h2 ref={ref} className="w-min font-[family-name:var(--font-heading)] text-[length:var(--text-display)] font-[weight:var(--heading-weight)] uppercase leading-[0.8] tracking-[-0.01em] min-[62rem]:tracking-normal">
      <div className="sr-only">{text}</div>
      <div aria-hidden="true" className="flex flex-wrap">
        {words.map((word, wi) => {
          const line = lines[wi] ?? wi;
          let charOffset = 0;
          for (let k = firstOfLine[line] ?? wi; k < wi; k++) charOffset += words[k].length;
          return (
            <div key={wi} data-word className="-mb-[0.25em] mr-[0.25em] overflow-hidden whitespace-nowrap pb-[0.25em] pt-[0.1em] -mt-[0.1em]">
              {Array.from(word).map((char, ci) => (
                <motion.div
                  key={ci}
                  className="inline-block"
                  initial={reduce ? false : { y: "130%" }}
                  animate={show ? { y: "0%" } : { y: "130%" }}
                  transition={{ duration: 1.2, ease: HERO, delay: 0.15 + line * 0.12 + (charOffset + ci) * 0.02 }}
                >
                  {char}
                </motion.div>
              ))}
            </div>
          );
        })}
      </div>
    </h2>
  );
}

export default function TestimonialStickyPhotos({
  stickyTitle = "Bath Rituals",
  title = "Loved in the shower.",
  items = [
    { name: "Lexie D.", quote: "I used to waste so many tiny soap slivers. This pouch turns every single piece into amazing rich lather!", role: "Los Angeles, CA", imageSrc: "https://img.b2bpic.net/free-photo/front-view-young-attractive-female-pink-t-shirt-blue-jeans-holding-glass-water-with-smile_140725-21102.jpg", imageAlt: "Front view young attractive female in pink t-shirt and blue jeans holding glass of water with smile", backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg" },
    { name: "Peter C.", quote: "The ruffles make so much foam with my bar soap! Plus hanging it in the shower keeps my soap dry and lasting longer.", role: "San Francisco, CA", imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-man-wearing-white-casual-long-sleeve-shirt-gray-cap_176532-8195.jpg", imageAlt: "Portrait of young man wearing white casual long sleeve shirt and gray cap", backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg" },
    { name: "Jordan W.", quote: "Bought the 4-pack set for our family. Gorgeous pastel colors and super soft on sensitive skin.", role: "New York, NY", imageSrc: "https://img.b2bpic.net/free-photo/closeup-pretty-sporty-girl-drinking-by-city-river_1262-6036.jpg", imageAlt: "Closeup of Pretty Sporty Girl Drinking by City River", backgroundSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg" },
  ],
  products = [
    { name: "Matcha Green Pouch", pack: "1 Pouch", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=5", imageAlt: "Matcha green soap saver pouch", href: "#products" },
    { name: "Lavender Bloom Pouch", pack: "1 Pouch", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=9", imageAlt: "Lavender bloom soap saver pouch", href: "#products" },
    { name: "Pastel 4-Piece Set", pack: "4 Pouches", price: "$18.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=5", imageAlt: "Pastel 4-piece soap saver set", href: "#products" },
  ],
  productButtonText = "Shop Now",
  ariaLabel = "Testimonials",
  className,
}: TestimonialStickyPhotosProps) {
  const reduce = !!useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const band = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const targets = useRef({ active: 0, prev: 0 });
  const trackX = useMotionValue(0);
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(-1);
  const [started, setStarted] = useState(false);
  const bandInView = useInView(band, { amount: 0.2 });
  const count = items.length;
  usePreloadImages(root);

  const { scrollYProgress: rootProgress } = useScroll({ target: root, offset: ["start start", "end end"] });
  const bgY = useTransform(rootProgress, (p) => (reduce ? "0%" : `${-16.667 * (1 - smooth(p))}%`));
  const { scrollYProgress: bandProgress } = useScroll({ target: band, offset: ["start end", "start start"] });
  const bandY = useTransform(bandProgress, (p) => (reduce ? "0%" : `${12 * (1 - smooth(p))}%`));
  const activeShift = useTransform(() => targets.current.active - trackX.get());
  const prevShift = useTransform(() => targets.current.prev - trackX.get());

  const targetOf = useCallback((i: number) => -(itemRefs.current[i]?.offsetLeft ?? 0), []);

  const go = useCallback(
    (next: number) => {
      const i = ((next % count) + count) % count;
      if (i === active && started) return;
      targets.current = { active: targetOf(i), prev: targetOf(active) };
      setPrev(i === active ? -1 : active);
      setActive(i);
      setStarted(true);
      if (reduce) trackX.set(targets.current.active);
      else animate(trackX, targets.current.active, { duration: 0.9, ease: EXPO_OUT });
    },
    [active, count, reduce, started, targetOf, trackX],
  );

  useEffect(() => {
    if (bandInView && !started) setStarted(true);
  }, [bandInView, started]);

  useEffect(() => {
    if (!started || !bandInView || reduce || count < 2) return;
    const timer = window.setTimeout(() => go(active + 1), 5000);
    return () => window.clearTimeout(timer);
  }, [active, bandInView, count, go, reduce, started]);

  useEffect(() => {
    const onResize = () => {
      targets.current = { active: targetOf(active), prev: targets.current.prev };
      trackX.set(targets.current.active);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [active, targetOf, trackX]);

  return (
    <section ref={root} aria-label={ariaLabel} data-scene className={cn("relative w-full overflow-x-clip bg-secondary text-secondary-foreground [--g:calc(var(--gutter)*0.8)]", className)}>
      <div className="sticky top-0 z-0 bg-secondary">
        <div className="flex w-full flex-col px-[var(--gutter)]">
          <div className="mt-[calc(var(--g)*4)]">
            <UnmaskTitle text={stickyTitle} />
          </div>
        </div>
        <div className="h-[calc(var(--g)*2)]" />
        <div className="h-[calc(var(--g)*1.25)]" />
      </div>

      <motion.div
        ref={band}
        data-nav-theme="dark"
        style={{ y: bandY }}
        className="relative z-[3] flex h-svh flex-col justify-end overflow-clip bg-accent text-deep-foreground will-change-transform min-[48rem]:justify-start"
      >
        <div className="absolute inset-0 z-0 overflow-hidden">
          {items.map((item, i) => {
            const isActive = i === active;
            const isPrev = i === prev;
            return (
              <motion.img
                key={i}
                src={localMediaSrc(item.backgroundSrc)}
                alt={item.backgroundAlt ?? ""}
                loading="lazy"
                decoding="async"
                initial={false}
                animate={{ opacity: isActive || isPrev ? 1 : 0 }}
                transition={isActive ? { duration: reduce ? 0 : 0.9, ease: POWER2_IN_OUT } : { duration: 0, delay: isPrev ? 0 : 0.9 }}
                style={{ y: bgY, zIndex: isActive ? 2 : isPrev ? 1 : 0 }}
                className="absolute left-0 top-0 h-[120%] w-full object-cover object-bottom will-change-transform"
              />
            );
          })}
          <div className="absolute inset-0 z-[3] bg-black/20" />
        </div>

        <div className="relative z-[5] flex h-full w-full flex-1 flex-col px-[var(--gutter)]">
          <div className="h-[calc(var(--g)*2)]" />
          <div className="flex max-w-[26.8rem] flex-col gap-[var(--g)]">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-[weight:var(--heading-weight)] uppercase leading-[0.8] tracking-[-0.01em] text-balance min-[62rem]:tracking-normal">{title}</h2>
          </div>
          <div className="h-[calc(var(--g)*2)]" />
          {products.length > 0 && (
            <div className="flex min-[48rem]:hidden">
              <MiniProductCard items={products} index={active} buttonText={productButtonText} />
            </div>
          )}

          <div className="absolute bottom-[calc(var(--g)*2)] left-1/2 z-[1] flex -translate-x-1/2 gap-[calc(var(--g)*0.25)] min-[48rem]:left-auto min-[48rem]:right-[var(--gutter)] min-[48rem]:translate-x-0">
            {items.map((item, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === active}
                onClick={() => go(i)}
                className={`relative flex size-[calc(var(--g)*6)] cursor-pointer rounded-[calc(var(--g)*0.25)] p-[calc(var(--g)*0.25)] transition-[opacity,transform] duration-[350ms] ${i === active ? "scale-100 opacity-100" : "scale-[0.93] opacity-50"}`}
              >
                <div className="size-full overflow-clip rounded-[calc(var(--g)*0.125)]">
                  <img src={localMediaSrc(item.imageSrc)} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
                </div>
                <div className={`absolute inset-0 rounded-[calc(var(--g)*0.25)] border border-[color-mix(in_srgb,var(--deep-foreground)_64%,transparent)] transition-opacity duration-[350ms] ${i === active ? "opacity-100" : "opacity-0"}`} />
              </button>
            ))}
          </div>

          <div className="absolute bottom-[calc(var(--g)*8)] left-[var(--gutter)] flex min-[48rem]:bottom-[calc(var(--g)*2)]">
            <motion.div style={{ x: trackX }} className="mt-[calc(var(--g)*2.5)] flex">
              {items.map((item, i) => {
                const isActive = i === active;
                const shown = isActive && started;
                const words = item.quote.split(/\s+/).filter(Boolean);
                return (
                  <div
                    key={i}
                    ref={(el) => void (itemRefs.current[i] = el)}
                    onClick={() => go(i)}
                    className="w-[calc(var(--g)*30)] flex-none cursor-pointer pr-[calc(var(--g)*2.25)] min-[30rem]:w-[calc(100vw-var(--gutter))] min-[48rem]:w-[calc(var(--g)*30)]"
                  >
                    <div className="flex flex-col gap-[calc(var(--g)*1.5)]">
                      <motion.div initial={false} animate={{ opacity: isActive ? 1 : 0.65 }} transition={{ duration: reduce ? 0 : 0.9, ease: EXPO_OUT }} className="flex items-end gap-[calc(var(--g)*0.375)]">
                        <p aria-hidden="true" className="text-[length:var(--text-eyebrow)] font-medium uppercase leading-[1]">{String(count - i).padStart(2, "0")}</p>
                        <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-[weight:var(--heading-weight)] leading-[1.012]">{item.name}</p>
                      </motion.div>
                      <motion.div
                        initial={false}
                        animate={{ opacity: shown ? 1 : 0, visibility: shown ? "visible" : "hidden" }}
                        transition={shown ? { duration: 0 } : { duration: reduce ? 0 : 0.4, ease: POWER2_IN }}
                        style={{ x: isActive ? activeShift : i === prev ? prevShift : 0, zIndex: isActive ? 2 : 1 }}
                        className="relative h-[calc(var(--g)*8.25)] w-[calc(var(--g)*6.875)] overflow-clip rounded-[calc(var(--g)*0.125)]"
                      >
                        <motion.img
                          src={localMediaSrc(item.imageSrc)}
                          alt={item.imageAlt ?? item.name}
                          loading="lazy"
                          decoding="async"
                          initial={false}
                          animate={{ y: shown || reduce ? "0%" : "100%" }}
                          transition={{ duration: shown && !reduce ? 0.9 : 0, ease: EXPO_OUT }}
                          className="size-full object-cover"
                        />
                      </motion.div>
                      <motion.div
                        initial={false}
                        animate={{ opacity: shown ? 1 : 0, visibility: shown ? "visible" : "hidden" }}
                        transition={shown ? { duration: 0 } : { duration: reduce ? 0 : 0.4, ease: POWER2_IN }}
                        className="flex flex-col gap-[var(--g)]"
                      >
                        <div className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-[weight:var(--heading-weight)] leading-[0.92] min-[30rem]:leading-[1.012]">
                          <div className="sr-only">{item.quote}</div>
                          <div aria-hidden="true" className="flex flex-wrap">
                            {words.map((word, wi) => (
                              <motion.div
                                key={`${i}-${wi}-${shown}`}
                                className="mr-[0.25em] inline-block"
                                initial={reduce || !shown ? false : { x: "110%", opacity: 0 }}
                                animate={{ x: "0%", opacity: 1 }}
                                transition={{ duration: 0.8, ease: EXPO_OUT, delay: wi * 0.02 }}
                              >
                                {word}
                              </motion.div>
                            ))}
                          </div>
                        </div>
                        <p className="text-[length:var(--text-body)] leading-[1.1]">{item.role}</p>
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
