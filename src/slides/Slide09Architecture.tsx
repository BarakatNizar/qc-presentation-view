import { PanelsTopLeft, Layers3, Workflow, ShieldCheck, Database, BrainCircuit, Network } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const process = ["عرض الصفحة", "التحقق والصلاحيات", "خدمات الوحدات", "الوصول إلى البيانات", "خدمات عند الحاجة"];

export default function Slide09Architecture() {
  return (
    <SlideFrame number="09" eyebrow="البنية التقنية" title="المعمارية العامة للمشروع" lead="تطبيق موحّد بوحدات وظيفية مبني على Next.js App Router.">
      <div className="architecture">
        <div className="architecture-main">
          <div className="architecture-layer">
            <div className="layer-label"><span>01</span><b>طبقة العرض</b></div>
            <div className="arch-node"><PanelsTopLeft size={23} /><span><b>المتصفح ومكوّنات العميل</b><small>Browser & Client Components</small></span></div>
            <div className="arch-arrow">←</div>
            <div className="arch-node"><Layers3 size={23} /><span><b>صفحات ومكوّنات الخادم</b><small>Pages & Server Components</small></span></div>
            <div className="arch-arrow">←</div>
            <div className="arch-node"><Workflow size={23} /><span><b>إجراءات الخادم وواجهات القراءة</b><small>Server Actions & Getters</small></span></div>
          </div>
          <div className="architecture-layer">
            <div className="layer-label"><span>02</span><b>طبقة الخدمات</b></div>
            <div className="arch-node arch-node-wide"><Network size={23} /><span><b>خدمات الوحدات</b><small>المستخدمون · المشاريع · الذكاء الاصطناعي · الترجمة</small></span></div>
            <div className="arch-node"><ShieldCheck size={23} /><span><b>المصادقة والصلاحيات</b><small>Authentication & Authorization</small></span></div>
          </div>
          <div className="architecture-layer">
            <div className="layer-label"><span>03</span><b>طبقة التكامل والبيانات</b></div>
            <div className="arch-node"><Database size={23} /><span><b>مستودعات البيانات</b><small>Repositories & Prisma</small></span></div>
            <div className="arch-node"><BrainCircuit size={23} /><span><b>مزودو الذكاء الاصطناعي والترجمة</b><small>AI & Translation Providers</small></span></div>
          </div>
        </div>
        <div className="architecture-storage">
          <div className="storage-card"><Database size={24} /><b>PostgreSQL</b><small>قاعدة البيانات</small></div>
          <div className="storage-card storage-redis"><Layers3 size={24} /><b>Upstash Redis</b><small>التخزين المؤقت</small></div>
        </div>
      </div>
      <div className="architecture-flow">
        <span className="flow-caption">مسار الطلب</span>
        {process.map((step, index) => <span className="flow-step" key={step}><i>{String(index + 1).padStart(2, "0")}</i>{step}</span>)}
      </div>
    </SlideFrame>
  );
}
