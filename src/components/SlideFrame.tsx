import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Compass, Sparkles } from "lucide-react";

type SlideFrameProps = {
  number: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
  minimal?: boolean;
};

export function SlideFrame({
  number,
  eyebrow,
  title,
  lead,
  children,
  className = "",
  minimal = false,
}: SlideFrameProps) {
  return (
    <section className={`qc-slide ${className}`} aria-label={title}>
      <div className={`slide-frame ${minimal ? "slide-frame-minimal" : ""}`}>
        <header className="slide-heading">
          {!minimal && eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2 style={{fontSize:"46px"}}>{title}</h2>
          {!minimal && lead ? <p className="slide-lead">{lead}</p> : null}
        </header>
        <div className="slide-content">{children}</div>
        {!minimal ? <span className="slide-number" aria-label={`الشريحة ${number}`}>{number}</span> : null}
      </div>
    </section>
  );
}

export function CompassMark({ size = 180, compact = false }: { size?: number; compact?: boolean }) {
  return (
    <div className={compact ? "compass-mark compass-mark-compact" : "compass-mark"} style={{ width: size, height: size }}>
      <div className="compass-mark-ring compass-ring-outer" />
      <div className="compass-mark-ring compass-ring-inner" />
      <div className="compass-mark-glow" />
      <Compass className="compass-mark-icon" strokeWidth={1.15} />
      <span className="compass-mark-dot" />
    </div>
  );
}

export function Tag({ children, tone = "gold" }: { children: ReactNode; tone?: "gold" | "mint" | "neutral" }) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function IconCard({
  icon: Icon,
  title,
  description,
  number,
  tone = "gold",
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  number?: string;
  tone?: "gold" | "mint";
}) {
  return (
    <article className={`icon-card tone-${tone}`}>
      <div className="icon-card-top">
        {number ? <span className="card-number">{number}</span> : <Sparkles size={16} className="card-spark" />}
        <h3 style={{width:"100%", marginRight:"20px"}}>{title}</h3>
        <span className="icon-well"><Icon size={28} strokeWidth={1.8} /></span>
      </div>
      <p>{description}</p>
    </article>
  );
}
