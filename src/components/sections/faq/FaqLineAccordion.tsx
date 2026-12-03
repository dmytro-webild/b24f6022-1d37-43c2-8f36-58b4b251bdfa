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
  { title: "How do I contact Weeby customer service?", description: "Reach the Weeby team through the contact form or by emailing hello@drinkweeby.com. You can edit, skip or cancel a subscription directly in your account dashboard." },
  { title: "Can I purchase a large quantity for a conference or other event?", description: "Certainly! Fill out the contact form on our website or email hello@drinkweeby.com to connect with our team." },
  { title: "How does the subscription work?", description: "Subscribe and save 15% on every order plus free shipping. Choose your delivery frequency, swap flavours, skip a shipment or cancel anytime, no fees, no hoops." },
  { title: "Why is there apple cider vinegar in my soda?", description: "A splash of apple cider vinegar gives Weeby its bright, tangy bite, and it is a classic gut-friendly ingredient. We keep it light, so it tastes like soda, not salad dressing." },
  { title: "What makes Weeby a prebiotic soda?", description: "Every can has 2g of prebiotic fiber from agave inulin, which feeds the good bacteria in your gut." },
  { title: "How much sugar is in a can of Weeby?", description: "Just 5g of sugar and 25 calories per can, sweetened with cane sugar and a touch of stevia. No artificial sweeteners and no weird aftertaste." },
  { title: "Is there caffeine in Weeby?", description: "Nope. Weeby is caffeine-free, so you can crack one open at breakfast, after the gym or at midnight." },
  { title: "What is Weeby?", description: "Weeby is a bright, bubbly prebiotic soda made with real fruit juice, apple cider vinegar and prebiotic fiber. All the fun of soda pop, way less sugar." },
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
