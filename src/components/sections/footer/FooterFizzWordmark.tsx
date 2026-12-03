import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { localMediaSrc } from "@/components/kit/mediaSrc";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string; arrow?: boolean };
type FooterColumn = { title: string; items: FooterLink[] };
type Link = { text: string; href: string };

type FooterFizzWordmarkProps = {
  columns?: FooterColumn[];
  logoSrc?: string;
  logoAlt?: string;
  copyright?: string;
  creditsLink?: Link;
  siteBy?: Link;
  ariaLabel?: string;
  className?: string;
};

type Bubble = { x: number; y: number; r: number; vx: number; vy: number; wob: number; wobSpeed: number; life: number; popAt: number };
type Pop = { x: number; y: number; r: number; t: number };

const MEDIA = "https://storage.googleapis.com/webild/default/templates/prebiotic-soda";

const useFizz = (rootRef: React.RefObject<HTMLElement | null>, canvasRef: React.RefObject<HTMLCanvasElement | null>, logoRef: React.RefObject<HTMLImageElement | null>, off: boolean) => {
  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (off || !root || !canvas || !ctx) return;
    let W = 0;
    let H = 0;
    let colour = getComputedStyle(root).color;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = root.clientWidth;
      H = root.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      colour = getComputedStyle(root).color;
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(root);

    const bubbles: Bubble[] = [];
    const pops: Pop[] = [];
    const spawn = (x: number, y: number, kick = 0) => {
      if (bubbles.length >= 420) bubbles.shift();
      const r = 1.5 + Math.random() ** 2 * 9;
      bubbles.push({ x, y, r, vx: (Math.random() - 0.5) * 24 * (1 + kick), vy: -(12 + Math.random() * 24 + kick * 50), wob: Math.random() * Math.PI * 2, wobSpeed: 1 + Math.random() * 1.5, life: 0, popAt: H * (0.05 + Math.random() * 0.6) });
    };

    let last: { x: number; y: number } | null = null;
    const onMove = (e: PointerEvent) => {
      const b = root.getBoundingClientRect();
      const x = e.clientX - b.left;
      const y = e.clientY - b.top;
      const speed = last ? Math.hypot(x - last.x, y - last.y) : 0;
      last = { x, y };
      const overLogo = !!logoRef.current && e.target === logoRef.current;
      const n = Math.min(8, 1 + Math.floor(speed / 14)) * (overLogo ? 2 : 1);
      for (let i = 0; i < n; i++) spawn(x + (Math.random() - 0.5) * 18, y + (Math.random() - 0.5) * 18, overLogo ? 0.4 : 0);
    };
    const onLeave = () => {
      last = null;
    };
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest("a, button, input")) return;
      const b = root.getBoundingClientRect();
      for (let i = 0; i < 70; i++) spawn(e.clientX - b.left + (Math.random() - 0.5) * 40, e.clientY - b.top + (Math.random() - 0.5) * 20, 1.2);
    };
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onDown);

    let running = false;
    let visible = false;
    let prev = 0;
    let ambient = 0;
    let frame = 0;
    const draw = (t: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (t - prev) / 1000 || 0.016);
      prev = t;
      ambient += dt * (W / 45);
      while (ambient > 1) {
        ambient -= 1;
        spawn(Math.random() * W, H + 10);
      }
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = colour;
      ctx.strokeStyle = colour;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        b.life += dt;
        b.wob += b.wobSpeed * dt;
        b.vy -= 26 * dt * (0.6 + b.r / 10);
        b.vx *= 1 - 1.8 * dt;
        b.x += (b.vx + Math.sin(b.wob) * 12) * dt;
        b.y += b.vy * dt;
        b.r += dt * 0.3;
        if (b.y < b.popAt || b.y < -20) {
          pops.push({ x: b.x, y: b.y, r: b.r, t: 0 });
          bubbles.splice(i, 1);
          continue;
        }
        const a = Math.min(1, b.life * 4);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.globalAlpha = 0.08 * a;
        ctx.fill();
        ctx.lineWidth = Math.max(0.8, b.r * 0.14);
        ctx.globalAlpha = 0.7 * a;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.35, b.y - b.r * 0.35, Math.max(0.6, b.r * 0.22), 0, Math.PI * 2);
        ctx.globalAlpha = 0.85 * a;
        ctx.fill();
      }
      ctx.lineWidth = 1;
      for (let i = pops.length - 1; i >= 0; i--) {
        const p = pops[i];
        p.t += dt;
        const k = p.t / 0.22;
        if (k >= 1) {
          pops.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 0.6 * (1 - k);
        for (let s = 0; s < 6; s++) {
          const ang = (s / 6) * Math.PI * 2;
          const r0 = p.r * (1 + k);
          const r1 = r0 + 3 + p.r * 0.4 * k;
          ctx.beginPath();
          ctx.moveTo(p.x + Math.cos(ang) * r0, p.y + Math.sin(ang) * r0);
          ctx.lineTo(p.x + Math.cos(ang) * r1, p.y + Math.sin(ang) * r1);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };
    const sync = () => {
      const should = visible && !document.hidden;
      if (should && !running) {
        running = true;
        prev = performance.now();
        frame = requestAnimationFrame(draw);
      } else if (!should && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", sync);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onDown);
    };
  }, [rootRef, canvasRef, logoRef, off]);
};

export default function FooterFizzWordmark({
  columns = [
    { title: "Shop", items: [{ text: "All products", href: "#products" }, { text: "Bundles", href: "#products" }] },
    { title: "Company", items: [{ text: "Delivery & Returns", href: "#" }, { text: "FAQ", href: "#faq" }, { text: "Support", href: "#contact" }] },
    {
      title: "Stay in touch",
      items: [
        { text: "Instagram", href: "#", arrow: true },
        { text: "TikTok", href: "#", arrow: true },
        { text: "Facebook", href: "#", arrow: true },
        { text: "Linkedin", href: "#", arrow: true },
      ],
    },
  ],
  logoSrc = `${MEDIA}/img/weeby-logo-cream.png`,
  logoAlt = "Weeby",
  copyright = "© 2026 Weeby. All rights reserved.",
  creditsLink = { text: "3D credits", href: "#credits" },
  siteBy,
  ariaLabel = "Footer",
  className,
}: FooterFizzWordmarkProps) {
  const reduce = !!useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const logo = useRef<HTMLImageElement>(null);
  useFizz(root, canvas, logo, reduce);

  return (
    <section
      ref={root}
      aria-label={ariaLabel}
      data-nav-theme="dark"
      style={{ backgroundImage: "radial-gradient(120% 90% at 50% 110%, oklch(from var(--accent) min(calc(l + 0.13), 0.66) calc(c + 0.02) calc(h - 8)) 0%, var(--accent) 45%, oklch(from var(--accent) calc(l - 0.14) calc(c * 0.72) h) 100%)" }}
      className={cn("relative flex min-h-[90vh] w-full flex-col overflow-hidden bg-accent text-accent-foreground [--g:calc(var(--gutter)*0.8)] min-[48rem]:block min-[48rem]:min-h-[70vh] min-[62rem]:min-h-svh", className)}
    >
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 size-full" />
      <div className="h-[calc(var(--g)*4)]" />
      <div className="relative z-[1] w-full px-[var(--gutter)]">
        <div className="grid w-full grid-cols-12 gap-[calc(var(--g)*0.5)]">
          <div aria-hidden="true" className="size-[calc(var(--g)*3.125)] min-[30rem]:size-[calc(var(--g)*3.75)] min-[48rem]:size-[calc(var(--g)*7.5)]" />
          <div className="col-[1/span_12] mt-[calc(var(--g)*3.5)] grid grid-cols-subgrid gap-x-[1rem] gap-y-[calc(var(--g)*2.25)] min-[48rem]:col-[7/span_6] min-[48rem]:mt-0 min-[48rem]:gap-y-[1rem]">
            {columns.map((column, ci) => (
              <div key={ci} className="col-span-6 flex flex-col items-start gap-[calc(var(--g)*2)] min-[48rem]:col-span-2">
                <h3 className="font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] font-[weight:var(--heading-weight)] leading-[1.012]">{column.title}</h3>
                <div className="flex flex-col items-start gap-[calc(var(--g)*0.25)]">
                  {column.items.map((item, ii) =>
                    item.arrow ? (
                      <a key={ii} href={item.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-[calc(var(--g)*0.25)] p-[4px]">
                        <p className="text-[length:var(--text-body)] leading-[1.1]">{item.text}</p>
                        <svg aria-hidden="true" viewBox="0 0 8 8" fill="none" className="w-[calc(var(--g)*0.5)] opacity-70">
                          <path d="M7.32856 1.17154C7.32856 0.895394 7.1047 0.671536 6.82856 0.671536L2.32856 0.671537C2.05241 0.671536 1.82856 0.895394 1.82856 1.17154C1.82856 1.44768 2.05241 1.67154 2.32856 1.67154L6.32856 1.67154L6.32856 5.67154C6.32856 5.94768 6.55241 6.17154 6.82856 6.17154C7.1047 6.17154 7.32856 5.94768 7.32856 5.67154L7.32856 1.17154ZM1.17163 6.82846L1.52518 7.18201L7.18211 1.52509L6.82856 1.17154L6.475 0.817983L0.818077 6.47491L1.17163 6.82846Z" fill="currentColor" />
                        </svg>
                      </a>
                    ) : (
                      <a key={ii} href={item.href} className="relative p-[calc(var(--g)*0.25)]">
                        <p className="text-[length:var(--text-body)] leading-[1]">{item.text}</p>
                      </a>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="relative z-[1] mb-[calc(var(--g)*1.75)] mt-auto flex flex-col gap-[calc(var(--g)*1.75)] px-[var(--gutter)] pt-[calc(var(--g)*2)] min-[48rem]:absolute min-[48rem]:inset-x-0 min-[48rem]:bottom-0 min-[48rem]:mt-0 min-[48rem]:gap-[calc(var(--g)*1.125)] min-[48rem]:pt-0">
        <img
          ref={logo}
          src={localMediaSrc(logoSrc)}
          alt={logoAlt}
          loading="eager"
          decoding="async"
          style={{ filter: "drop-shadow(0 18px 30px color-mix(in srgb, color-mix(in srgb, var(--accent) 40%, black) 35%, transparent))" }}
          className="block aspect-[1408/376] w-full px-[var(--gutter)] object-contain min-[48rem]:aspect-auto min-[48rem]:px-0"
        />
        <div className="flex flex-col items-center justify-center gap-[calc(var(--g)*0.125)] text-[length:var(--text-body)] leading-[1.1] min-[48rem]:flex-row min-[48rem]:justify-between min-[48rem]:px-[var(--gutter)]">
          <div className="flex flex-wrap items-baseline justify-center gap-x-[0.3em]">
            <p>{copyright}</p>
            {creditsLink && (
              <a href={creditsLink.href} target={creditsLink.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="opacity-60">
                <p>{creditsLink.text}</p>
              </a>
            )}
          </div>
          {siteBy && (
            <a href={siteBy.href} target="_blank" rel="noopener noreferrer">
              <p>{siteBy.text}</p>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
