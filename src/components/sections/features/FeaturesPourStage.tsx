import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Item = { title: string; description: string };

type FeaturesPourStageProps = {
  title?: string;
  titleSecond?: string;
  primaryButton?: { text: string; href: string } | null;
  items?: Item[];
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};


export default function FeaturesPourStage({
  title = "Real Ingredients.",
  titleSecond = "Real Good Fizz.",
  primaryButton = { text: "Get in touch", href: "#contact" },
  items = [
    { title: "Real fruit juice", description: "Pressed from raspberries, guavas, kiwis, lemons and limes." },
    { title: "Prebiotic fiber", description: "2g of agave inulin in every can to keep your gut happy." },
    { title: "Apple cider vinegar", description: "A tangy splash of the classic gut-friendly tonic, for that bright, crisp bite." },
    { title: "Less sugar", description: "Just 5g of sugar and 25 calories. All the pop, none of the crash." },
  ],
  imageSrc,
  imageAlt = "",
  className,
}: FeaturesPourStageProps) {
  return (
    <section
      aria-label={[title, titleSecond].filter(Boolean).join(" ")}
      data-nav-theme="dark"
      className={cn("relative flex min-h-[calc(var(--u)*43.75)] flex-col overflow-hidden bg-[var(--tint-pink)] text-white [--u:clamp(0.85rem,0.8071rem+0.2143vw,1rem)] lg:h-svh lg:min-h-[50rem]", className)}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_60%_at_38%_64%,oklch(from_var(--tint-pink)_calc(l+0.02)_calc(c-0.03)_h),transparent),linear-gradient(to_bottom,oklch(from_var(--tint-pink)_calc(l+0.05)_c_calc(h+4)),oklch(from_var(--tint-pink)_calc(l-0.06)_calc(c+0.02)_h))]" />
      {imageSrc && (
        <div aria-hidden={imageAlt === ""} className="absolute inset-0">
          <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
        </div>
      )}
      <div data-can-pose="water" aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className="relative z-[5] mx-auto flex w-[var(--container)] flex-1 flex-col py-[calc(var(--u)*2)]">
        <div className="flex flex-1 flex-col justify-between gap-[calc(var(--u)*5)]">
          <div className="flex max-w-full flex-col items-start gap-[var(--u)] text-[length:var(--text-body)] lg:max-w-[60ch]">
            <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[0.8] tracking-[-0.01em] min-[62rem]:tracking-normal">
              <div>{title}</div>
              {titleSecond && <div>{titleSecond}</div>}
            </h2>
            {primaryButton && (
              <a href={primaryButton.href} className="btn-primary">
                <p className="btn-label">{primaryButton.text}</p>
              </a>
            )}
          </div>
          <div className="grid grid-cols-12 gap-[calc(var(--u)*0.5)]">
            <div className="col-span-12 flex flex-col lg:col-span-6 lg:col-start-7 min-[62rem]:col-span-4 min-[62rem]:col-start-9">
              {items.map((item, index) => (
                <div key={index} className="flex flex-col gap-[var(--u)]">
                  <h3 className="text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[0.92] min-[30rem]:leading-[1.012]">{item.title}</h3>
                  <p className="max-w-[40ch] text-[length:var(--text-body)] leading-[1.1]">{item.description}</p>
                  {index < items.length - 1 && <div aria-hidden="true" className="my-[var(--u)] h-px bg-white/30" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
