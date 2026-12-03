import { useId } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactEmailLineProps = {
  title?: string;
  description?: string;
  placeholder?: string;
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

export default function ContactEmailLine({
  title = "Subscribe and save",
  description = "New flavors, limited releases and restocks",
  placeholder = "YOUR EMAIL ADDRESS",
  buttonText = "Submit",
  successText = "You're on the list. Stay bubbly!",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel = "Subscribe",
  className,
}: ContactEmailLineProps) {
  const form = useSiteForm();
  const id = useId();

  return (
    <section id="subscribe" aria-label={ariaLabel} className={cn("relative w-full bg-card text-card-foreground [--g:calc(var(--gutter)*0.8)]", className)}>
      <div className="flex w-full flex-col px-[var(--gutter)]">
        <div className="h-[calc(var(--g)*2)]" />
        <div className="flex max-w-[26.8rem] flex-col gap-[var(--g)]">
          <h2 className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] font-[weight:var(--heading-weight)] leading-[0.92] min-[30rem]:leading-[1.012]">{title}</h2>
          <p className="text-[length:var(--text-body)] leading-[1.1]">{description}</p>
        </div>
        <div className="h-[var(--g)]" />
        {form.sent ? (
          <div className="flex items-center gap-[calc(var(--g)*0.375)]">
            <svg aria-hidden="true" viewBox="0 0 8 8" className="size-[var(--text-h2)] flex-none text-accent">
              <path fill="currentColor" d="M4.54,1.99l1.46-1.45-.53,1.99,1.99-.53-1.45,1.46,1.99.54-1.99.54,1.45,1.46-1.99-.53.53,1.99-1.46-1.46-.54,1.99-.54-1.99-1.46,1.46.53-1.99-1.99.53,1.46-1.46-1.99-.54,1.99-.54-1.46-1.46,1.99.53-.53-1.99,1.46,1.46.54-1.99.54,1.99ZM4,2.94c-.59,0-1.06.48-1.06,1.06,0,.59.48,1.06,1.06,1.06.59,0,1.06-.48,1.06-1.06,0-.59-.48-1.06-1.06-1.06Z" />
            </svg>
            <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-[weight:var(--heading-weight)] leading-[1]">{successText}</p>
          </div>
        ) : (
          <form onSubmit={form.onSubmit} className="w-full">
            {form.honeypot}
            <div className="relative mt-[calc(var(--g)*2.25)] flex flex-col gap-[calc(var(--g)*0.75)] min-[48rem]:mt-0 min-[48rem]:flex-row min-[48rem]:gap-0">
              <div className="relative w-full">
                <label htmlFor={id} className="sr-only">{placeholder}</label>
                <input
                  id={id}
                  type="email"
                  name="email"
                  required
                  placeholder=" "
                  autoComplete="email"
                  className="peer relative z-[1] min-h-[2em] w-full bg-transparent pb-[calc(var(--g)*0.75)] font-[family-name:var(--font-body)] text-[length:var(--text-xl)] font-normal leading-[1] text-card-foreground outline-none placeholder:text-transparent min-[48rem]:min-h-0"
                />
                <p aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-0 pb-[calc(var(--g)*0.75)] text-[length:var(--text-xl)] font-normal leading-[1] text-[color-mix(in_srgb,var(--card-foreground)_32%,transparent)] transition-opacity duration-200 peer-focus:opacity-0 peer-[:not(:placeholder-shown)]:opacity-0">{placeholder}</p>
                <div className="mt-[calc(var(--g)*0.75)] h-[2px] w-full bg-current min-[48rem]:absolute min-[48rem]:mt-0 min-[48rem]:inset-x-0 min-[48rem]:bottom-0" />
              </div>
              <div className="mt-[calc(var(--g)*2)] min-[48rem]:absolute min-[48rem]:right-0 min-[48rem]:top-[calc(var(--g)*0.75)] min-[48rem]:z-10 min-[48rem]:mt-0">
                <button type="submit" disabled={form.sending} aria-live="polite" className="btn-primary w-full min-[48rem]:w-auto">
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : buttonText}</p>
                </button>
              </div>
            </div>
          </form>
        )}
        <div className="h-[calc(var(--g)*8)]" />
      </div>
    </section>
  );
}
