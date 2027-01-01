import { Compass } from "lucide-react";
export function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <div className={light ? "brand-lockup brand-lockup-light" : "brand-lockup"}>
      <div className="brand-symbol" style={{ flexShrink: 0 }}>
        <Compass size={32} strokeWidth={1.4} />
      </div>
      <div>
        <strong>بوصلة القلمون</strong>
        <span>QALAMOON COMPASS</span>
      </div>
    </div>
  );
}

export function UniversityLockup() {
  return (
    <div className="university-lockup">
      <img src="University of Kalamoon Logo.png" style={{backgroundColor:"white", width:"72px", padding:"5px", borderRadius:"4px", border:"2px solid orange" }} />
      <span>
        <strong>جامعة القلمون الخاصة</strong>
        <small>كلية الهندسة — قسم هندسة تقانة المعلومات</small>
      </span>
    </div>
  );
}
