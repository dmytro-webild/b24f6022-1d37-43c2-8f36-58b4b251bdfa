import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";
import { usePreloadImages } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProductCard = {
  title: string;
  size?: string;
  price: string;
  imageSrc: string;
  imageAlt?: string;
  hoverImageSrc?: string;
  hoverImageAlt?: string;
  tag?: string;
  href?: string;
};

type ProductCardCarouselProps = {
  label?: string;
  title?: string;
  items?: ProductCard[];
  previousText?: string;
  nextText?: string;
  className?: string;
};

export default function ProductCardCarousel({
  label = "Bath Essentials",
  title = "Soft on skin, tough on dry patches. Pick your daily pouch shade.",
  items = [
    { title: "Matcha Green Pouch", size: "Standard Fit", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-w1suwse2.jpg?_wi=3", imageAlt: "Hand inserting soap bar into Matcha Green ruffled pouch", hoverImageSrc: "photo://soft green bath loofah mesh scrubber in clean shower", hoverImageAlt: "Matcha green ruffled pouch in shower", href: "#products" },
    { title: "Lavender Bloom Pouch", size: "Standard Fit", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=5", imageAlt: "Lavender Purple ruffled bath mesh pouch", hoverImageSrc: "photo://lavender bath loofah mesh scrubber in bathroom", hoverImageAlt: "Lavender loofah pouch", href: "#products" },
    { title: "Vanilla Cream Pouch", size: "Standard Fit", price: "$6.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg?_wi=6", imageAlt: "Vanilla Cream soft ruffled bath scrubber", hoverImageSrc: "photo://cream bath loofah pouch product display", hoverImageAlt: "Vanilla cream loofah pouch", href: "#products" },
    { title: "Pastel 4-Piece Set", size: "4 Pouches", price: "$18.99", imageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832388-ds4b5hyp.jpg?_wi=4", imageAlt: "Pastel soap saver pouches in wire basket", hoverImageSrc: "https://storage.googleapis.com/webild/users/user_3MwYMTt5TLPYjn8GslW8bUtZtZG/uploaded-1796265832386-j6ra80yu.jpg", hoverImageAlt: "Ruffled soap saver pouches flat lay", tag: "Best Seller", href: "#products" },
  ],
  previousText = "Prev",
  nextText = "Next",
  className,
}: ProductCardCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", duration: 30 });
  const [edges, setEdges] = useState({ prev: false, next: true });
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);

  const onSelect = useCallback((api: EmblaCarouselType) => setEdges({ prev: api.canScrollPrev(), next: api.canScrollNext() }), []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section ref={sectionRef} aria-label={label || title} className={cn("relative overflow-x-clip bg-background py-[calc(var(--u)*8)] text-foreground [--u:clamp(0.85rem,0.8071rem+0.2143vw,1rem)]", className)}>
      <div data-can-pose="products" aria-hidden="true" className="pointer-events-none absolute inset-0" />
      <div className="relative mx-auto w-[var(--container)]">
        <div className="grid grid-cols-12 gap-[calc(var(--u)*0.5)]">
          <p className="col-span-12 text-[length:var(--text-eyebrow)] font-medium uppercase leading-none lg:col-span-2">{label}</p>
          <h2 className="col-span-12 text-pretty font-[family-name:var(--font-heading)] text-[length:var(--text-lead)] leading-[0.92] tracking-[-0.01em] min-[62rem]:tracking-normal lg:col-start-5 lg:col-end-13">{title}</h2>
        </div>
        <div ref={emblaRef} className="mt-[calc(var(--u)*8)] cursor-grab active:cursor-grabbing">
          <div className="flex touch-pan-y">
            {items.map((item, index) => (
              <div key={index} className="mr-2 min-w-0 shrink-0 grow-0 basis-[calc(100%-1.5rem)] lg:basis-[calc((100%-1.5rem-1rem)/3)]">
                <a href={item.href ?? "#"} draggable={false} className="group relative block rounded-[var(--radius-image)]">
                  <div className="relative aspect-[345/585] overflow-hidden rounded-[var(--radius-image)] bg-card lg:aspect-[450/585]">
                    <Media src={item.imageSrc} alt={item.imageAlt ?? item.title} loading="lazy" decoding="async" draggable={false} className="relative z-[1] size-full object-cover" />
                    {item.hoverImageSrc && (
                      <Media
                        src={item.hoverImageSrc}
                        alt={item.hoverImageAlt ?? ""}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 z-[2] size-full scale-[1.03] object-cover opacity-0 transition-[opacity,transform] duration-[350ms,1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-100 group-hover:opacity-100"
                      />
                    )}
                    {item.tag && (
                      <div className="absolute left-[calc(var(--u)*0.5)] top-[calc(var(--u)*0.5)] z-[3] flex items-center gap-[calc(var(--u)*0.5)] rounded-[calc(var(--u)*0.25)] bg-white/65 p-[calc(var(--u)*0.5)] text-[oklch(from_var(--accent)_min(l,0.55)_c_h)]">
                        <svg aria-hidden="true" viewBox="0 0 8 8" className="size-[calc(var(--u)*0.625)]">
                          <path
                            fill="currentColor"
                            d="M4.54,1.99l1.46-1.45-.53,1.99,1.99-.53-1.45,1.46,1.99.54-1.99.54,1.45,1.46-1.99-.53.53,1.99-1.46-1.46-.54,1.99-.54-1.99-1.46,1.46.53-1.99-1.99.53,1.46-1.46-1.99-.54,1.99-.54-1.46-1.46,1.99.53-.53-1.99,1.46,1.46.54-1.99.54,1.99ZM4,2.94c-.59,0-1.06.48-1.06,1.06,0,.59.48,1.06,1.06,1.06.59,0,1.06-.48,1.06-1.06,0-.59-.48-1.06-1.06-1.06Z"
                          />
                        </svg>
                        <p className="whitespace-nowrap text-[length:var(--text-small)] leading-none">{item.tag}</p>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-[calc(var(--u)*0.5)] px-[calc(var(--u)*0.75)] pt-[calc(var(--u)*0.75)] text-[length:var(--text-body)] leading-[1.1]">
                    <div className="flex gap-[calc(var(--u)*2)]">
                      <p>{item.title}</p>
                      {item.size && <p className="whitespace-nowrap">{item.size}</p>}
                    </div>
                    <p className="whitespace-nowrap opacity-60">{item.price}</p>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-[1] flex items-center justify-center gap-[calc(var(--u)*0.875)] pt-[calc(var(--u)*3.5)] text-[length:var(--text-body)] leading-[1.1]">
          <button type="button" aria-label="Previous products" disabled={!edges.prev} onClick={() => emblaApi?.scrollPrev()} className="cursor-pointer transition-opacity disabled:cursor-default disabled:opacity-50">
            <p>{previousText}</p>
          </button>
          <div aria-hidden="true" className="flex h-[var(--u)] w-[calc(var(--u)*4)] gap-[calc(var(--u)*0.875)] overflow-clip [mask-image:linear-gradient(270deg,transparent_0%,black_50%,transparent_100%)]">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="h-full w-px flex-none bg-current" />
            ))}
          </div>
          <button type="button" aria-label="Next products" disabled={!edges.next} onClick={() => emblaApi?.scrollNext()} className="cursor-pointer transition-opacity disabled:cursor-default disabled:opacity-50">
            <p>{nextText}</p>
          </button>
        </div>
      </div>
    </section>
  );
}
