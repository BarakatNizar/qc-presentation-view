import { useState, type PointerEvent as ReactPointerEvent } from "react";
import { Bot, Braces, FileType2, Fingerprint, KeyRound, BellRing } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";
const services = [
  ["OpenRouter / Local API","تنفيذ الاقتراحات واستخراج المعلومات",Bot],["Zod","التحقق من المدخلات والمخرجات المنظمة",Braces],
  ["unpdf + mammoth","استخراج النص من المستندات",FileType2],["bcryptjs","تجزئة كلمات المرور والتحقق منها",Fingerprint],
  ["jose","توقيع رموز الجلسات والتحقق منها",KeyRound],["Sonner + Lucide","عرض التنبيهات والأيقونات",BellRing],
] as const;
const orbitItems = ["AI","Zod","PDF","API"];
export default function Slide16Services() {
  const [follow,setFollow] = useState({x:0,y:0});
  const moveCore = (event:ReactPointerEvent<HTMLDivElement>) => {
    const rect=event.currentTarget.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    setFollow({x:x*22,y:y*22});
  };
  return (
    <SlideFrame number="16" eyebrow="خدمات مساندة" title="أدوات الخدمات والتحقق" className="services-slide">
      <div className="services-layout">
        <div className="service-table">
          <div className="service-table-head"><span>التقنية</span><span>الاستخدام في المشروع</span></div>
          {services.map(([name,description,Icon],index)=><div className="service-row" key={name}>
            <span className="service-name"><i><Icon size={21}/></i><bdi>{name}</bdi></span><span>{description}</span><small>{String(index+1).padStart(2,"0")}</small>
          </div>)}
        </div>
        <div className="service-orbit-stage" onPointerMove={moveCore} onPointerLeave={()=>setFollow({x:0,y:0})}>
          <div className="service-orbit-aura"/><div className="service-orbit-ring service-orbit-ring-outer"/><div className="service-orbit-ring service-orbit-ring-inner"/>
          <div className="service-orbit-track">{orbitItems.map((item,index)=><div className={`service-orbit-token token-${index+1}`} key={item}><span>{item}</span></div>)}</div>
          <div className="service-orbit-core" style={{transform:`translate(-50%,-50%) translate3d(${follow.x}px,${follow.y}px,0)`}}><span>QC</span><small>INTELLIGENCE CORE</small></div>
          <span className="orbit-stage-caption">AI · VALIDATION · DOCUMENTS · SECURITY</span>
        </div>
      </div>
    </SlideFrame>
  );
}
