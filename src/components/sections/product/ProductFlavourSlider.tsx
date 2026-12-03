import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import { localMediaSrc } from "@/components/kit/mediaSrc";
import UnmaskChars from "@/components/kit/UnmaskChars";
import MiniProductCard from "@/components/kit/MiniProductCard";
import { canFlavour, useCanFlavour } from "@/components/kit/canFlavour";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Ease = [number, number, number, number];

const TEXT: Ease = [0.681, 0.002, 0.219, 0.994];
const ROLL: Ease = [0.84, 0.075, 0.161, 1.002];
const EXPO_OUT: Ease = [0.16, 1, 0.3, 1];
const EXPO_IN_OUT: Ease = [0.87, 0, 0.13, 1];

type Flavour = {
  title: string;
  color?: string;
  pack?: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
};

type Detail = { title: string; description: string };

type ProductFlavourSliderProps = {
  items?: Flavour[];
  label?: string;
  logoSrc?: string;
  logoAlt?: string;
  taglineLines?: string[];
  details?: Detail[];
  buttonText?: string;
  className?: string;
};

const COLORS = ["var(--accent)", "var(--tint-pink)", "var(--tint-green)"];

const gradient = (color: string) => `linear-gradient(180deg, ${color}, color-mix(in srgb, ${color} 13%, black))`;

function Rise({ shown, delay, className, children }: { shown: boolean; delay: number; className?: string; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div initial={reduce ? false : { y: "100%" }} animate={{ y: shown || reduce ? "0%" : "100%" }} transition={{ duration: 1, ease: TEXT, delay }}>
        {children}
      </motion.div>
    </div>
  );
}

export default function ProductFlavourSlider({
  items = [
    { title: "Matcha Green", pack: "1 Pouch", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=4", imageAlt: "Matcha Green ruffled soap saver pouch", color: "#688b72", href: "#products" },
    { title: "Lavender Bloom", pack: "1 Pouch", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=7", imageAlt: "Lavender Bloom ruffled soap saver pouch", color: "#9e7f8e", href: "#products" },
    { title: "Vanilla Cream", pack: "1 Pouch", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=8", imageAlt: "Vanilla Cream ruffled soap saver pouch", color: "#a89f91", href: "#products" },
  ],
  label = "Exfoliating Soap Pouches",
  logoSrc = "",
  logoAlt = "RuffleScrub",
  taglineLines = ["3D Ruffled Mesh", "Soap Saver Pouch"],
  details = [
    { title: "Rich Foam Lather", description: "Double-layered 3D mesh generates thick, velvety foam with minimal soap." },
    { title: "Drawstring Hang-Dry", description: "Hangs in your shower to keep soap clean, dry, and lasting twice as long." },
  ],
  buttonText = "Shop Now",
  className,
}: ProductFlavourSliderProps) {
  const reduce = useReducedMotion();
  const count = Math.max(items.length, 1);
  const stored = useCanFlavour().index;
  const active = ((stored % count) + count) % count;
  const [base, setBase] = useState(active);
  const first = useRef(active);
  const [moved, setMoved] = useState(false);
  const titlesRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const entered = useInView(titlesRef, { once: true, margin: "0px 0px -20% 0px" });
  const contentIn = useInView(contentRef, { once: true, amount: 0.2 });

  useEffect(() => {
    if (active !== first.current) setMoved(true);
    if (reduce) setBase(active);
  }, [active, reduce]);

  const colorOf = (index: number) => items[index]?.color ?? COLORS[index % COLORS.length];
  const current = items[active];
  const cards = items.map((item) => ({ name: item.title, pack: item.pack, price: item.price, imageSrc: item.imageSrc, imageAlt: item.imageAlt, href: item.href }));

  return (
    <section aria-label={current?.title ?? label} data-nav-theme="dark" className={cn("relative z-[3] overflow-hidden text-white [--u:clamp(0.85rem,0.8071rem+0.2143vw,1rem)]", className)}>
      <div data-can-pose="slider" aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: gradient(colorOf(base)) }} />
      {base !== active && (
        <motion.div
          key={active}
          aria-hidden="true"
          initial={{ clipPath: "inset(0% 0% 0% 100%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          transition={{ duration: 2, ease: EXPO_IN_OUT }}
          onAnimationComplete={() => setBase(active)}
          className="absolute inset-0"
          style={{ backgroundImage: gradient(colorOf(active)) }}
        />
      )}
      <div className="relative z-[5] mx-auto flex min-h-[52.75rem] w-[var(--container)] flex-col pb-[calc(var(--u)*11)] lg:h-svh lg:min-h-0 lg:pb-0">
        <div aria-hidden="true" className="h-[calc(var(--u)*4)] flex-none" />
        <div ref={titlesRef} className="relative h-0 w-[39ch] max-w-full text-[length:var(--text-body)] min-[30rem]:w-[55ch] lg:w-[100ch]">
          {items.map((item, index) => (
            <h2
              key={index}
              className={cn(
                "absolute inset-x-0 top-0 font-[family-name:var(--font-heading)] text-[length:calc(0.76*var(--text-display))] uppercase leading-[0.8] tracking-[-0.01em] min-[62rem]:tracking-normal",
                index === active ? "visible z-[2]" : "invisible z-[1] [transition:visibility_0s_1.2s]",
              )}
            >
              <UnmaskChars text={item.title} shown={entered && index === active} delay={moved ? 0.4 : 0} />
            </h2>
          ))}
        </div>
        <div className="relative z-[41] mt-[calc(var(--u)*9.625)] min-[30rem]:mt-[calc(var(--u)*15)] min-[62rem]:absolute min-[62rem]:right-0 min-[62rem]:top-[calc(var(--u)*4)] min-[62rem]:mt-0 min-[62rem]:w-[calc(var(--u)*20)]">
          <MiniProductCard items={cards} index={active} buttonText={buttonText} />
        </div>
        <div ref={contentRef} data-can-pose="slider-content" className="mt-[calc(var(--u)*2.5)] flex flex-col gap-[calc(var(--u)*8)] lg:mt-[40vh]">
          <div className="hidden items-center justify-between lg:flex">
            <Rise shown={contentIn} delay={0}>
              <p className="text-[length:var(--text-body)] leading-[1.1]">{label}</p>
            </Rise>
            {logoSrc && (
              <Rise shown={contentIn} delay={0.05}>
                <div
                  role="img"
                  aria-label={logoAlt}
                  className="aspect-[1017/318] h-[calc(var(--u)*0.875)] bg-current"
                  style={{ maskImage: `url(${localMediaSrc(logoSrc)})`, WebkitMaskImage: `url(${localMediaSrc(logoSrc)})`, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat" }}
                />
              </Rise>
            )}
          </div>
          <div className="grid grid-cols-12 gap-[calc(var(--u)*0.5)]">
            <div className="col-span-3 hidden flex-col gap-[calc(var(--u)*0.5)] text-[length:var(--text-body)] leading-[1.1] lg:flex">
              <Rise shown={contentIn} delay={0} className="pb-[0.25em] -mb-[0.25em]">
                <div className="grid">
                <AnimatePresence initial={false}>
                  <motion.p
                    key={active}
                    initial={{ y: "130%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-130%" }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: ROLL }}
                    className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.012] [grid-area:1/1]"
                  >
                    {current?.title}
                  </motion.p>
                </AnimatePresence>
                </div>
              </Rise>
              <div>
                {taglineLines.map((line, index) => (
                  <Rise key={index} shown={contentIn} delay={0.05 + index * 0.05}>
                    <p>{line}</p>
                  </Rise>
                ))}
              </div>
            </div>
            {details.map((detail, index) => (
              <div key={index} className={cn("col-span-6 flex flex-col gap-[var(--u)] text-[length:var(--text-label)] font-medium leading-none lg:col-span-2", index % 2 === 0 ? "lg:col-start-4" : "lg:col-start-7")}>
                <Rise shown={contentIn} delay={0.1 + index * 0.1}>
                  <p className="opacity-[0.64]">{detail.title}</p>
                </Rise>
                <Rise shown={contentIn} delay={0.15 + index * 0.1}>
                  <p className="leading-[1.1] lg:max-w-[18ch]">{detail.description}</p>
                </Rise>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div data-can-pose="slider-thumbs" className="absolute inset-x-0 bottom-[calc(var(--u)*4)] z-40 flex justify-center gap-[calc(var(--u)*0.25)] lg:bottom-[calc(var(--u)*1.25)]">
        {items.map((item, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show ${item.title}`}
            aria-current={index === active}
            onClick={() => canFlavour.set(index)}
            className={cn(
              "relative flex size-[calc(var(--u)*6)] cursor-pointer rounded-[calc(var(--u)*0.25)] p-[calc(var(--u)*0.25)] transition-[opacity,transform] duration-[350ms]",
              index === active ? "scale-100 opacity-100" : "scale-[0.93] opacity-50",
            )}
          >
            <div className="size-full overflow-hidden rounded-[calc(var(--u)*0.125)]">
              <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" className="size-full object-cover" />
            </div>
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: index === active ? 1 : 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: EXPO_OUT }}
              className="absolute inset-0 rounded-[calc(var(--u)*0.25)] border border-white/65"
            />
          </button>
        ))}
      </div>
    </section>
  );
}
