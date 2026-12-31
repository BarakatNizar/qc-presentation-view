import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Compass, Sparkles } from "lucide-react";

type SlideFrameProps = {
  number: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
};

export function SlideFrame({ number, eyebrow, title, lead, children, className = "" }: SlideFrameProps) {
  return (
    <section className="qc-slide" data-background="#0e0c09">
      <div className={`slide-frame ${className}`}>
        <div className="slide-topline">
          <span className="topline-brand"><Compass size={17} /> QALAMOON COMPASS</span>
          <span className="topline-course">جامعة القلمون الخاصة <i /> هندسة تقانة المعلومات</span>
        </div>
        <header className="slide-heading">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          {lead ? <p className="slide-lead">{lead}</p> : null}
        </header>
        <div className="slide-content">{children}</div>
        <div className="slide-footer">
          <span>بوصلة القلمون</span>
          <span className="footer-line" />
          <span className="slide-number">{number} <b>/ 15</b></span>
        </div>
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
        <span className="icon-well"><Icon size={25} strokeWidth={1.8} /></span>
        {number ? <span className="card-number">{number}</span> : <Sparkles size={16} className="card-spark" />}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
