import { Compass, GraduationCap } from "lucide-react";

export function BrandLockup({ light = false }: { light?: boolean }) {
  return (
    <div className={light ? "brand-lockup brand-lockup-light" : "brand-lockup"}>
      <div className="brand-symbol"><Compass size={32} strokeWidth={1.4} /></div>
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
      <span className="university-symbol"><GraduationCap size={26} /></span>
      <span>
        <strong>جامعة القلمون الخاصة</strong>
        <small>كلية الهندسة — قسم هندسة تقانة المعلومات</small>
      </span>
    </div>
  );
}
