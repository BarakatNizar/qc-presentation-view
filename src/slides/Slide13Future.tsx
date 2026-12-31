import { FlaskConical, Gauge, UsersRound, ArrowUpLeft } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const futureItems = [
  { id: "01", title: "اختبارات التكامل", description: "قاعدة البيانات والتخزين المؤقت والمزودون والسيناريوهات الكاملة.", detail: "التحقق من ترابط المكوّنات", Icon: FlaskConical },
  { id: "02", title: "تقييم الخدمات الذكية", description: "مستندات مرجعية للاستخراج، ومراجعة الاقتراحات والترجمة.", detail: "قياس جودة المخرجات", Icon: Gauge },
  { id: "03", title: "تجربة استخدام جامعية", description: "تجارب مع الطلاب والمشرفين، وقياس زمن الاستجابة.", detail: "تقييم واقعي للاستخدام", Icon: UsersRound },
];

export default function Slide13Future() {
  return (
    <SlideFrame number="13" eyebrow="ما بعد النسخة الحالية" title="الآفاق المستقبلية" lead="استكمال التحقق والتقييم قبل التوسع في الاستخدام الجامعي.">
      <div className="future-grid">
        {futureItems.map(({ id, title, description, detail, Icon }) => (
          <article className="future-card" key={id}>
            <div className="future-card-head"><span>{id}</span><Icon size={28} /></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="future-card-foot"><span>{detail}</span><ArrowUpLeft size={17} /></div>
          </article>
        ))}
      </div>
      <div className="future-roadmap"><span className="roadmap-label">مسار التقدّم</span><div><i /><b>التحقق</b></div><div><i /><b>التقييم</b></div><div><i /><b>التجربة الجامعية</b></div></div>
    </SlideFrame>
  );
}
