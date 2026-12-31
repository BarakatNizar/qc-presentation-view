import { Compass, GraduationCap, Sparkles } from "lucide-react";
import { BrandLockup, UniversityLockup } from "../components/Brand";

export default function Slide01Cover() {
  return (
    <section className="qc-slide cover-slide" data-background="#0e0c09">
      <div className="cover-orbit orbit-one" />
      <div className="cover-orbit orbit-two" />
      <div className="cover-orbit orbit-three" />
      <div className="cover-glow" />
      <div className="cover-frame">
        <div className="cover-header">
          <UniversityLockup />
          <span className="cover-edition"><GraduationCap size={16} /> مشروع تخرّج</span>
        </div>
        <div className="cover-main">
          <div className="cover-copy">
            <p className="cover-overline">QALAMOON COMPASS</p>
            <h1>بوصلة <em>القلمون</em></h1>
            <p className="cover-subtitle">منصّة لاكتشاف المشاريع الأكاديمية<br />وتطوير أفكارها</p>
            <div className="cover-divider"><span /></div>
            <div className="cover-team">
              <div>
                <span className="cover-meta-label">إعداد الطلاب</span>
                <p>نزار أيمن بركات</p>
                <p>محمد غسان الجلاب</p>
                <p>محمد أمير خرنوب</p>
              </div>
              <div className="cover-supervisor">
                <span className="cover-meta-label">بإشراف</span>
                <p>د.م. مريم النديوي</p>
              </div>
            </div>
          </div>
          <div className="cover-emblem" aria-hidden="true">
            <div className="emblem-ring emblem-ring-a" />
            <div className="emblem-ring emblem-ring-b" />
            <div className="emblem-face">
              <span className="emblem-north">N</span>
              <span className="emblem-east">E</span>
              <span className="emblem-south">S</span>
              <span className="emblem-west">W</span>
              <Compass size={238} strokeWidth={0.75} />
              <div className="emblem-center"><Sparkles size={26} /></div>
            </div>
            <span className="emblem-orbit-dot" />
            <span className="emblem-orbit-dot mint-dot" />
          </div>
        </div>
        <div className="cover-bottom">
          <BrandLockup />
          <span className="cover-bottom-note">دليل المشاريع الأكاديمي الموحّد</span>
          <span className="cover-page">01 / 15</span>
        </div>
      </div>
    </section>
  );
}
