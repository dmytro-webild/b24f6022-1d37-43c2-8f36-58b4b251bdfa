import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { introSignal } from "@/components/kit/introSignal";
import UnmaskChars from "@/components/kit/UnmaskChars";
import MiniProductCard from "@/components/kit/MiniProductCard";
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

const MEDIA = "https://storage.googleapis.com/webild/default/templates/prebiotic-soda";

export default function HeroCanStage({
  title = "Sip happy.",
  titleSecond = "Stay Weeby.",
  card = { name: "Variety Pack", pack: "12 pack", price: "$47.99", imageSrc: `${MEDIA}/img/weeby-variety-card.webp`, imageAlt: "Variety pack of prebiotic soda cans", href: "#products" },
  cardButtonText = "Buy Now",
  offer = { text: "Join Weeby and enjoy 10% off your first order", closeText: "Close", placeholder: "YOUR EMAIL ADDRESS", buttonText: "Submit" },
  successText = "Thanks, check your inbox",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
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
    <section aria-label={lines.join(" ")} className={cn("relative z-[1] -mb-[100svh] h-[200svh] [--u:clamp(0.85rem,0.8071rem+0.2143vw,1rem)]", className)}>
      <div data-can-pose="hero" aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-svh" />
      <div className="sticky top-0 h-svh overflow-hidden text-secondary-foreground">
        <div className="mx-auto flex h-full w-[var(--container)] flex-col items-start pt-[calc(var(--u)*5.5)] min-[48rem]:pt-[calc(var(--u)*8)] min-[62rem]:justify-center min-[62rem]:pt-0">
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
        </div>
        {(card || offer) && (
          <div className="absolute bottom-[var(--u)] right-[var(--u)] z-10 flex w-[calc(100%-2*var(--gutter))] flex-col gap-[calc(var(--u)*0.5)] min-[62rem]:w-[calc(var(--u)*20)]">
            {card && <MiniProductCard items={[card]} buttonText={cardButtonText} />}
            <AnimatePresence initial={false}>
              {offer && offerOpen && (
                <motion.div
                  key="offer"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: shown || reduce ? 1 : 0 }}
                  exit={{ opacity: 0, height: 0, marginTop: "calc(var(--u) * -0.5)" }}
                  transition={{ duration: reduce ? 0 : 1.2, ease: EXPO_OUT, delay: shown ? 0.5 : 0 }}
                  className="hidden overflow-hidden rounded-[calc(var(--u)*0.25)] lg:block"
                >
                  <div className="flex h-[calc(var(--u)*6.25)] flex-col justify-between bg-[oklch(from_var(--card)_l_c_h_/_calc(0.15+max(0,0.96-l)*0.8))] p-[calc(var(--u)*0.5)] text-[length:var(--text-label)] font-medium leading-none text-secondary-foreground backdrop-blur-[30px]">
                    <div className="flex items-start justify-between gap-[calc(var(--u)*0.5)]">
                      <OfferLine shown={shown} order={0} reduce={!!reduce}>
                        <p>{offer.text}</p>
                      </OfferLine>
                      <OfferLine shown={shown} order={1} reduce={!!reduce}>
                        <button type="button" onClick={() => setOfferOpen(false)} className="-mr-[calc(var(--u)*0.25)] -mt-[calc(var(--u)*0.25)] cursor-pointer p-[calc(var(--u)*0.25)] text-secondary-foreground/65 transition-colors duration-300 hover:text-secondary-foreground">
                          <p>{offer.closeText}</p>
                        </button>
                      </OfferLine>
                    </div>
                    <form onSubmit={form.onSubmit} className="flex items-center justify-between gap-[calc(var(--u)*0.5)]">
                      {form.honeypot}
                      <OfferLine shown={shown} order={2} reduce={!!reduce} className="flex-1">
                        <input
                          type="email"
                          name="email"
                          required
                          aria-label={offer.placeholder}
                          placeholder={offer.placeholder}
                          className="w-full bg-transparent p-[calc(var(--u)*0.125)] text-[length:var(--text-label)] font-medium leading-none text-secondary-foreground outline-none placeholder:text-secondary-foreground/65"
                        />
                      </OfferLine>
                      <OfferLine shown={shown} order={3} reduce={!!reduce}>
                        <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="-mr-[calc(var(--u)*0.25)] cursor-pointer p-[calc(var(--u)*0.25)] text-secondary-foreground/65 transition-colors duration-300 hover:text-secondary-foreground">
                          <p>{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : offer.buttonText}</p>
                        </button>
                      </OfferLine>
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
