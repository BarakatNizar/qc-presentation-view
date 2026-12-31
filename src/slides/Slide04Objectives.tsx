import { BookOpenCheck, SlidersHorizontal, WandSparkles, FileInput } from "lucide-react";
import { IconCard, SlideFrame } from "../components/SlideFrame";

export default function Slide04Objectives() {
  return (
    <SlideFrame number="04" eyebrow="ما الذي نحققه؟" title="أهداف المشروع" lead="تحويل المعرفة الأكاديمية السابقة إلى نقطة انطلاق منظّمة لأفكار جديدة.">
      <div className="objectives-layout">
        <div className="objective-grid">
          <IconCard icon={BookOpenCheck} number="01" title="تنظيم المعرفة" description="جمع معلومات المشاريع في ملخصات أكاديمية موحّدة." />
          <IconCard icon={SlidersHorizontal} number="02" title="تسهيل الاستكشاف" description="البحث والتصفية للوصول إلى المشاريع الملائمة." tone="mint" />
          <IconCard icon={WandSparkles} number="03" title="دعم تطوير الأفكار" description="اقتراح ميزات إضافية تستند إلى سياق المشروع." tone="mint" />
          <IconCard icon={FileInput} number="04" title="تيسير إدخال المحتوى" description="استخراج المعلومات من المستندات ومراجعتها وترجمتها." />
        </div>
        <div className="objective-side-mark"><div className="objective-mark-ring"><span>QC</span></div><p>من المعرفة السابقة<br /><b>إلى فكرة أكثر وضوحاً</b></p></div>
      </div>
    </SlideFrame>
  );
}
