import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { introSignal } from "@/components/kit/introSignal";
import UnmaskChars from "@/components/kit/UnmaskChars";
import MiniProductCard from "@/components/kit/MiniProductCard";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const HERO: [number, number, number, number] = [0.616, 0.007, 0.132, 1.002];
const TEXT: [number, number, number, number] = [0.681, 0.002, 0.219, 0.994];
const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
type HeroCanStageProps = {
  title?: string;
  titleSecond?: string;
  card?: { name: string; pack?: string; price: string; imageSrc: string; imageAlt?: string; href?: string } | null;
  cardButtonText?: string;
  offer?: { text: string; closeText: string; placeholder: string; buttonText: string } | null;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  heroImageSrc?: string;
  heroImageAlt?: string;
  className?: string;
};

function OfferLine({ shown, order, reduce, className, children }: { shown: boolean; order: number; reduce: boolean; className?: string; children: ReactNode }) {
  return (
    <div className={cn("overflow-hidden", className)}>
      <motion.div
        initial={reduce ? false : { y: "100%" }}
        animate={{ y: shown || reduce ? "0%" : "100%" }}
        transition={{ duration: 1, ease: TEXT, delay: 0.8 + order * 0.04 }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function HeroCanStage({
  title = "Rich Lather.",
  titleSecond = "Zero Waste.",
  card = {
    name: "Pastel Set 4-Pack",
    pack: "4 Pouches",
    price: "$18.99",
    imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=3",
    imageAlt: "Pastel soap saver pouches in wire basket",
    href: "#products",
  },
  cardButtonText = "Shop Now",
  offer = {
    text: "Join RuffleScrub & save 15% on your first set",
    closeText: "Close",
    placeholder: "YOUR EMAIL ADDRESS",
    buttonText: "Submit",
  },
  successText = "Thanks, check your inbox",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  heroImageSrc = "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg",
  heroImageAlt = "Soft ruffled soap saver pouches in matcha, lavender, and vanilla",
  className,
}: HeroCanStageProps) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(false);
  const [offerOpen, setOfferOpen] = useState(true);
  const form = useSiteForm();

  useEffect(() => {
    if (!introSignal.isClaimed()) {
      setShown(true);
      return;
    }
    return introSignal.onReveal(() => setShown(true));
  }, []);

  const lines = [title, titleSecond].filter(Boolean);

  return (
    <section aria-label={lines.join(" ")} className={cn("relative z-[1] min-h-[90svh] pb-[calc(var(--u)*4)] [--u:clamp(0.85rem,0.8071rem+0.2143vw,1rem)]", className)}>
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Media
          src={heroImageSrc}
          alt={heroImageAlt}
          loading="eager"
          decoding="async"
          className="size-full object-cover opacity-35 dark:opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/40" />
      </div>
      <div className="relative z-10 mx-auto flex min-h-[80svh] w-[var(--container)] flex-col justify-center pt-[calc(var(--u)*6)] pb-[calc(var(--u)*4)] text-foreground">
        <div className="max-w-[70rem]">
          <h1 className="relative z-[1] w-full font-[family-name:var(--font-heading)] text-[length:var(--text-display)] uppercase leading-[0.8] tracking-[-0.01em] min-[62rem]:tracking-normal">
            {lines.map((line, index) => (
              <motion.div
                key={index}
                initial={reduce ? false : { scale: 0.9 }}
                animate={{ scale: shown || reduce ? 1 : 0.9 }}
                transition={{ duration: 1.8, ease: HERO, delay: 0.15 + index * 0.12 }}
                className={cn("block", index === 0 ? "mb-[0.06em] origin-bottom" : "mt-[0.06em] origin-top")}
              >
                <UnmaskChars text={line} shown={shown} from={index % 2 === 0 ? "bottom" : "top"} delay={0.15 + index * 0.12} lineStagger={0} />
              </motion.div>
            ))}
          </h1>
          <p className="mt-[calc(var(--u)*1.5)] max-w-[42ch] text-[length:var(--text-lead)] font-medium text-muted-foreground leading-snug">
            The 3D ruffled mesh soap saver pouch that transforms any bar soap into a cloud of rich, exfoliating foam.
          </p>
        </div>

        {(card || offer) && (
          <div className="mt-[calc(var(--u)*3)] flex flex-wrap items-end gap-[calc(var(--u)*1.5)]">
            {card && (
              <div className="w-full sm:w-[20rem]">
                <MiniProductCard items={[card]} buttonText={cardButtonText} />
              </div>
            )}
            <AnimatePresence initial={false}>
              {offer && offerOpen && (
                <motion.div
                  key="offer"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: shown || reduce ? 1 : 0 }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: reduce ? 0 : 1.2, ease: EXPO_OUT, delay: shown ? 0.5 : 0 }}
                  className="w-full sm:w-[22rem] overflow-hidden rounded-[calc(var(--u)*0.5)] border border-border/50 bg-card/90 backdrop-blur-md p-[calc(var(--u)*0.75)] shadow-lg"
                >
                  <div className="flex flex-col gap-[calc(var(--u)*0.5)] text-[length:var(--text-label)] font-medium text-foreground">
                    <div className="flex items-start justify-between gap-[calc(var(--u)*0.5)]">
                      <OfferLine shown={shown} order={0} reduce={!!reduce}>
                        <p>{offer.text}</p>
                      </OfferLine>
                      <button
                        type="button"
                        onClick={() => setOfferOpen(false)}
                        className="cursor-pointer text-muted-foreground hover:text-foreground"
                      >
                        {offer.closeText}
                      </button>
                    </div>
                    <form onSubmit={form.onSubmit} className="mt-2 flex items-center gap-[calc(var(--u)*0.5)] border-b border-border pb-1">
                      {form.honeypot}
                      <input
                        type="email"
                        name="email"
                        required
                        aria-label={offer.placeholder}
                        placeholder={offer.placeholder}
                        className="w-full bg-transparent text-[length:var(--text-body)] font-medium text-foreground outline-none placeholder:text-muted-foreground"
                      />
                      <button
                        type="submit"
                        disabled={form.sent || form.sending}
                        className="cursor-pointer font-semibold text-primary hover:opacity-80 whitespace-nowrap"
                      >
                        {form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : offer.buttonText}
                      </button>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
