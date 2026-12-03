import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type FaqLineAccordionProps = {
  title?: string;
  primaryButton?: { text: string; href: string };
  items?: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const DEFAULT_ITEMS: FaqItem[] = [
  { title: "How do I use the RuffleScrub Soap Saver Pouch?", description: "Place your favorite bar of soap inside the pouch, cinch the drawstring using the wooden toggle, wet with warm water, and gently massage between hands for instant rich foam lather." },
  { title: "Can I put small leftover soap slivers inside?", description: "Yes! RuffleScrub is designed to gather all small leftover soap pieces that are usually hard to hold, turning them into a rich lathering experience with zero waste." },
  { title: "How do I wash and maintain the pouch?", description: "After showering, rinse off any remaining lather and hang the pouch by its drawstring in a dry, well-ventilated area so it dries quickly between uses." },
  { title: "What size soap bars fit in the pouch?", description: "Our flexible 3D ruffled mesh stretches easily to accommodate all standard rectangular, oval, and handmade artisan bar soaps up to 4 inches." },
  { title: "Is the mesh gentle on sensitive skin?", description: "Yes, our multi-layered nylon mesh is ultra-soft and engineered for gentle daily exfoliation without scratching or skin irritation." },
  { title: "How long does a pouch last?", description: "With normal daily use and proper hang-drying, each pouch is durable, mold-resistant, and reusable for 6 to 12 months." },
];

export default function FaqLineAccordion({
  title = "Some answers",
  primaryButton = { text: "Get in touch", href: "#contact" },
  items = DEFAULT_ITEMS,
  ariaLabel = "Frequently asked questions",
  className,
}: FaqLineAccordionProps) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(-1);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");

  return (
    <section aria-label={ariaLabel} className={cn("relative w-full bg-background text-foreground [--g:calc(var(--gutter)*0.8)]", className)}>
      <div className="flex w-full flex-col px-[var(--gutter)]">
        <div className="h-[calc(var(--g)*8)]" />
        <div className="flex max-w-[26.8rem] flex-col gap-[var(--g)]">
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-[weight:var(--heading-weight)] uppercase leading-[0.8] tracking-[-0.01em] text-balance min-[62rem]:tracking-normal">{title}</h2>
          {primaryButton && (
            <div className="flex">
              <a href={primaryButton.href} className="btn-primary">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            </div>
          )}
        </div>
        <div className="h-[calc(var(--g)*8)]" />
        <div className="group/faq flex flex-col">
          {items.map((item, i) => {
            const isOpen = open === i;
            const answerId = `faq-${uid}-${i}`;
            return (
              <div key={i} className="relative mb-[calc(var(--g)*1.25)] pb-[calc(var(--g)*1.25)] transition-opacity duration-300 group-hover/faq:opacity-[0.55] hover:!opacity-100">
                <div onClick={() => setOpen(isOpen ? -1 : i)} className="grid w-full cursor-pointer grid-cols-12 gap-x-[calc(var(--g)*0.5)] gap-y-[var(--g)] min-[62rem]:gap-y-[calc(var(--g)*0.5)]">
                  <h3 className="col-[1/span_10] max-w-[25ch] font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-[weight:var(--heading-weight)] leading-[0.92] min-[30rem]:leading-[1.012] min-[62rem]:col-[1/span_5]">{item.title}</h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    aria-label={item.title}
                    className="col-[12/span_1] row-start-1 flex h-[calc(var(--g)*2.5)] w-[calc(var(--g)*3.5)] cursor-pointer items-center justify-center justify-self-end rounded-[calc(var(--g)*0.25)] border border-[color-mix(in_srgb,var(--foreground)_16%,transparent)] min-[48rem]:h-[calc(var(--g)*4)] min-[48rem]:w-[calc(var(--g)*5)]"
                  >
                    <div aria-hidden="true" className="relative flex size-[calc(var(--g)*0.75)] items-center justify-center min-[48rem]:size-[calc(var(--g)*1.5)]">
                      <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: reduce ? 0 : 0.6, ease: EXPO_OUT }} className="absolute h-full w-[1.5px] bg-current min-[48rem]:w-[2px]" />
                      <div className="absolute h-[1.5px] w-full bg-current min-[48rem]:h-[2px]" />
                    </div>
                  </button>
                  <motion.div
                    id={answerId}
                    inert={!isOpen}
                    initial={false}
                    animate={isOpen ? { height: "auto", visibility: "visible" } : { height: 0, transitionEnd: { visibility: "hidden" } }}
                    transition={{ duration: reduce ? 0 : 0.6, ease: EXPO_OUT }}
                    className="col-[1/span_12] row-start-2 overflow-hidden min-[62rem]:col-[7/span_4] min-[62rem]:row-start-1"
                  >
                    <p className="text-[length:var(--text-body)] leading-[1.1]">{item.description}</p>
                  </motion.div>
                </div>
                {i < items.length - 1 && <div className="absolute inset-x-0 bottom-0 h-px bg-[color-mix(in_srgb,var(--foreground)_32%,transparent)]" />}
              </div>
            );
          })}
        </div>
        <div className="h-[calc(var(--g)*8)]" />
        <div className="h-[calc(var(--g)*2)]" />
      </div>
    </section>
  );
}
