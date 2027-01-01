import { MessageCircleQuestion } from "lucide-react";
import { BrandLockup } from "../components/Brand";
export default function Slide20Closing() {
  return (
    <section className="qc-slide closing-slide" aria-label="ختام العرض">
      <div className="closing-glow"/><div className="closing-orbit closing-orbit-a"/><div className="closing-orbit closing-orbit-b"/>
      <div className="closing-content">
        {/* <div className="closing-mark"><Compass size={78} strokeWidth={1.1}/><Sparkles size={20}/></div> */}
        <img src="QC Logo.png" style={{backgroundColor:"white", width:"140px", padding:"4px", borderRadius:"4px", border:"4px solid orange" }} />
        <p className="closing-brand-en">QALAMOON COMPASS</p><h2>شكراً لحسن <em>استماعكم</em></h2>
        <p className="closing-subtitle">يسعدنا الإجابة عن أسئلتكم</p><div className="closing-divider"/>
        <div className="closing-question"><MessageCircleQuestion size={20}/><span>نقاش وأسئلة</span></div>
        <BrandLockup/>
      </div>
      <span className="closing-page">20 / 20</span>
    </section>
  );
}
