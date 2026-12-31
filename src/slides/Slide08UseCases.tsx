import { BookOpen, GraduationCap, ShieldCheck, Search, FileSearch, Sparkles, Languages } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const cases = [
  { Icon: Search, label: "استكشاف المشاريع" },
  { Icon: FileSearch, label: "استخراج المعلومات" },
  { Icon: Sparkles, label: "اقتراح ميزات إضافية" },
  { Icon: Languages, label: "ترجمة المحتوى" },
];

export default function Slide08UseCases() {
  return (
    <SlideFrame number="08" eyebrow="التفاعل مع المنصة" title="مخطط حالات الاستخدام" lead="نظرة وظيفية عامة للأدوار والخدمات الأساسية في بوصلة القلمون.">
      <div className="usecase-layout">
        <div className="usecase-actors">
          <div className="actor-card"><span><BookOpen size={25} /></span><b>الطلبة</b><small>استكشاف المعرفة والأفكار</small></div>
          <div className="actor-card"><span><GraduationCap size={25} /></span><b>المشرفون الأكاديميون</b><small>الاطلاع على محتوى المشاريع</small></div>
          <div className="actor-card"><span><ShieldCheck size={25} /></span><b>إدارة المنصة</b><small>إطار إدارة المنصة</small></div>
        </div>
        <div className="usecase-system">
          <div className="system-label"><span>QALAMOON COMPASS</span><b>خدمات المنصة</b></div>
          <div className="usecase-nodes">
            {cases.map(({ Icon, label }) => (
              <div className="usecase-node" key={label}><Icon size={20} /><span>{label}</span></div>
            ))}
          </div>
          <div className="usecase-system-foot">منصة موحّدة لاكتشاف المشاريع وتطوير أفكارها</div>
        </div>
        <div className="usecase-connectors" aria-hidden="true">
          <svg viewBox="0 0 1200 510" preserveAspectRatio="none">
            <path d="M 245 88 C 330 88, 330 90, 445 90" />
            <path d="M 245 255 C 330 255, 330 255, 445 255" />
            <path d="M 245 422 C 330 422, 330 420, 445 420" />
          </svg>
        </div>
      </div>
      <p className="diagram-note">تمثيل توضيحي عالي المستوى للأدوار والوظائف المذكورة في العرض.</p>
    </SlideFrame>
  );
}
