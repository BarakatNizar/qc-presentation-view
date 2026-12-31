import { Compass, Moon, Sun, Palette } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const colors = [
  { name: "فحمي دافئ", hex: "#0E0C09", usage: "الخلفية الرئيسية", className: "swatch-bg" },
  { name: "ذهبي", hex: "#FFBA29", usage: "العناوين والتركيز", className: "swatch-gold" },
  { name: "نعناعي", hex: "#63D5AC", usage: "الإشارات الثانوية", className: "swatch-mint" },
  { name: "عاجي", hex: "#F3EEE3", usage: "النصوص الأساسية", className: "swatch-ivory" },
  { name: "رمادي دافئ", hex: "#BCB0A0", usage: "النصوص المساندة", className: "swatch-muted" },
];

export default function Slide10Identity() {
  return (
    <SlideFrame number="10" eyebrow="التجربة البصرية" title="الهوية البصرية" lead="لغة هادئة تجمع الطابع الأكاديمي بلمسات دافئة وإشارات تقنية واضحة.">
      <div className="identity-layout">
        <div className="identity-board">
          <div className="identity-board-head"><span><Palette size={18} /> لوحة الألوان</span><span>QC / DESIGN TOKENS</span></div>
          <div className="swatch-grid">
            {colors.map((color) => (
              <div className="swatch-card" key={color.hex}>
                <div className={`swatch-color ${color.className}`} />
                <b>{color.name}</b><small>{color.usage}</small><code>{color.hex}</code>
              </div>
            ))}
          </div>
        </div>
        <div className="identity-preview">
          <div className="preview-mode"><Moon size={16} /> Dark / Primary</div>
          <div className="mini-brand-card">
            <div className="mini-brand-mark"><Compass size={48} /></div>
            <span className="mini-brand-en">QALAMOON COMPASS</span>
            <strong>بوصلة القلمون</strong>
            <p>منصة لاكتشاف المشاريع الأكاديمية وتطوير أفكارها</p>
            <button type="button" className="mini-brand-button">استكشف المشاريع <span>←</span></button>
          </div>
          <div className="mode-chips"><span><Sun size={15} /> وضع فاتح</span><span><Moon size={15} /> وضع داكن</span></div>
        </div>
      </div>
    </SlideFrame>
  );
}
