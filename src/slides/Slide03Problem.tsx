import { SearchX, PanelsTopLeft, FileQuestion, Lightbulb } from "lucide-react";
import { IconCard, SlideFrame } from "../components/SlideFrame";

export default function Slide03Problem() {
  return (
    <SlideFrame number="03" eyebrow="الحاجة إلى المنصة" title="مشكلة المشروع" lead="تحديات تجعل الوصول إلى أفكار واضحة وقابلة للتطوير أكثر صعوبة.">
      <div className="problem-grid">
        <IconCard icon={SearchX} number="01" title="صعوبة إيجاد فكرة مشروع جديدة" description="تكرار الأفكار السابقة وغياب رؤية واضحة لما أُنجز فعلياً يُصعّب على الطلاب ابتكار مشاريع مميّزة." />
        <IconCard icon={PanelsTopLeft} number="02" title="تشتّت معلومات المشاريع" description="صعوبة الرجوع إلى الأفكار السابقة ضمن مصدر موحّد." tone="mint" />
        <IconCard icon={FileQuestion} number="03" title="تفاوت وصف الأفكار" description="غياب بنية ثابتة توضّح المشكلة والحل والأهداف وحدود النطاق." tone="mint" />
        <IconCard icon={Lightbulb} number="04" title="الحاجة إلى تطوير الفكرة" description="صعوبة اقتراح إضافات مرتبطة بسياق المشروع وتقنياته." />
      </div>
    </SlideFrame>
  );
}
