import { Bot, Braces, FileType2, Fingerprint, KeyRound, BellRing } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const services = [
  ["OpenRouter / Local API", "تنفيذ الاقتراحات واستخراج المعلومات", Bot],
  ["Zod", "التحقق من المدخلات والمخرجات المنظمة", Braces],
  ["unpdf + mammoth", "استخراج النص من المستندات", FileType2],
  ["bcryptjs", "تجزئة كلمات المرور والتحقق منها", Fingerprint],
  ["jose", "توقيع رموز الجلسات والتحقق منها", KeyRound],
  ["Sonner + Lucide", "عرض التنبيهات والأيقونات", BellRing],
] as const;

export default function Slide12Services() {
  return (
    <SlideFrame number="12" eyebrow="خدمات مساندة" title="أدوات الخدمات والتحقق" lead="مكتبات متخصصة تدعم الذكاء الاصطناعي، معالجة المستندات، والتحقق.">
      <div className="services-layout">
        <div className="service-table">
          <div className="service-table-head"><span>التقنية</span><span>الاستخدام في المشروع</span></div>
          {services.map(([name, description, Icon], index) => (
            <div className="service-row" key={name}>
              <span className="service-name"><i><Icon size={19} /></i><bdi>{name}</bdi></span>
              <span>{description}</span>
              <small>{String(index + 1).padStart(2, "0")}</small>
            </div>
          ))}
        </div>
        <aside className="service-orbit">
          <div className="service-orbit-ring orbit-ring-1" />
          <div className="service-orbit-ring orbit-ring-2" />
          <div className="service-orbit-core"><span>QC</span><b>AI</b></div>
          <span className="orbit-token token-zod">Zod</span>
          <span className="orbit-token token-pdf">PDF</span>
          <span className="orbit-token token-api">API</span>
          <span className="orbit-token token-ai">AI</span>
        </aside>
      </div>
    </SlideFrame>
  );
}
