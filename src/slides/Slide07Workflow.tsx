import { FileText, FileSearch, ClipboardCheck, Search, WandSparkles, Languages, ArrowLeft } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const steps = [
  { id: "01", title: "إعداد ملخص المشروع", detail: "القالب، البرومبت، أو الإدخال المباشر لبيانات المشروع.", Icon: FileText, tone: "gold" },
  { id: "02", title: "استخراج المعلومات", detail: "عند رفع مستند: تحويل النص تلقائياً إلى حقول منظّمة.", Icon: FileSearch, tone: "mint" },
  { id: "03", title: "المراجعة والحفظ", detail: "تدقيق المحتوى والتحقّق منه وتحديد حالة ظهوره.", Icon: ClipboardCheck, tone: "gold" },
  { id: "04", title: "استكشاف المشاريع", detail: "البحث والتصفية وعرض التفاصيل الكاملة للمشاريع.", Icon: Search, tone: "mint" },
  { id: "05", title: "اقتراح ميزات إضافية", detail: "أفكار تطوير تستند إلى سياق المشروع، عند الطلب.", Icon: WandSparkles, tone: "gold" },
  { id: "06", title: "ترجمة المحتوى", detail: "عرض محتوى المشروع باللغة المطلوبة، عند الحاجة.", Icon: Languages, tone: "mint" },
];

export default function Slide07Workflow() {
  return (
    <SlideFrame number="07" eyebrow="من الإدخال إلى الاستفادة" title="سير العمل داخل المنصة">
      <div className="workflow-grid">
        {steps.map(({ id, title, detail, Icon, tone }) => (
          <article className={`workflow-step workflow-${tone}`} key={id}>
            <div className="workflow-step-top"><span>{id}</span><i><Icon size={25} /></i></div>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
      <div className="workflow-loop"><span>تدفّق مترابط</span><ArrowLeft size={17} /><b>من توثيق الفكرة إلى استكشافها وتطويرها</b></div>
    </SlideFrame>
  );
}
