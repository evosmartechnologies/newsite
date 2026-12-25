import Image from "next/image";
import Link from "next/link";

export function ArrowIcon({ diagonal = true }: { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="evo-arrow-icon">
      {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h14m-5-5 5 5-5 5" />}
    </svg>
  );
}

export function EvoButton({
  children,
  href = "/contact/",
  variant = "dark",
  className = "",
}: {
  children: React.ReactNode;
  href?: string;
  variant?: "dark" | "light" | "lime" | "outline";
  className?: string;
}) {
  return (
    <Link href={href} className={`evo-button evo-button-${variant} ${className}`}>
      <span>{children}</span><i><ArrowIcon /></i>
    </Link>
  );
}

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`evo-eyebrow${light ? " is-light" : ""}`}><i />{children}</span>;
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  light = false,
  align = "split",
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  light?: boolean;
  align?: "split" | "center" | "stack";
}) {
  return (
    <div className={`evo-section-heading is-${align}${light ? " is-light" : ""}`}>
      <div><Eyebrow light={light}>{eyebrow}</Eyebrow><h2>{title}</h2></div>
      {copy && <p>{copy}</p>}
    </div>
  );
}

export function SmartImage({
  src,
  alt,
  sizes = "(max-width: 800px) 100vw, 50vw",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={className} />;
}

export function TextLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return <Link href={href} className={`evo-text-link${light ? " is-light" : ""}`}>{children}<ArrowIcon /></Link>;
}

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`evo-reveal ${className}`}>{children}</div>;
}

export function FinalCta({
  title = "Your next move starts with a conversation.",
  copy = "Bring us the ambition, the challenge, or the unfinished idea. We’ll bring clear thinking and the right team.",
  label = "Start a project",
}: {
  title?: string;
  copy?: string;
  label?: string;
}) {
  return (
    <section className="evo-final-cta">
      <div className="evo-shell evo-final-cta-inner">
        <div className="evo-cta-orbit" aria-hidden="true"><span>EVO · MAKE YOUR NEXT MOVE · </span></div>
        <Eyebrow light>Let’s make it happen</Eyebrow>
        <h2>{title}</h2>
        <p>{copy}</p>
        <div className="evo-final-cta-actions">
          <EvoButton href="/contact/" variant="lime">{label}</EvoButton>
          <a href="mailto:info@evosmartechnologies.com">info@evosmartechnologies.com <ArrowIcon /></a>
        </div>
      </div>
    </section>
  );
}

export function FaqList({ items }: { items: readonly { question: string; answer: string }[] }) {
  return (
    <div className="evo-faq-list">
      {items.map((item, index) => (
        <details key={item.question} open={index === 0}>
          <summary><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.question}</h3><i aria-hidden="true" /></summary>
          <div><p>{item.answer}</p></div>
        </details>
      ))}
    </div>
  );
}
