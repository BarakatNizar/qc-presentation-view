import { Compass } from "lucide-react";

const futureItems = [
  {
    id: "01",
    title: "اختبارات التكامل",
    description: "قاعدة البيانات والتخزين المؤقت والمزودون والسيناريوهات الكاملة.",
  },
  {
    id: "02",
    title: "تقييم الخدمات الذكية",
    description: "مستندات مرجعية للاستخراج، ومراجعة الاقتراحات والترجمة.",
  },
  {
    id: "03",
    title: "تجربة استخدام جامعية",
    description: "تجارب مع الطلاب والمشرفين، وقياس زمن الاستجابة.",
  },
];

export default function Slide17Future() {
  return (
    <section className="qc-slide future-reference-slide" aria-label="الآفاق المستقبلية">
      <div className="future-reference-canvas">
        <div className="future-reference-mark" aria-hidden="true">
          <Compass size={34} strokeWidth={1.4} />
        </div>

        <header className="future-reference-heading">
          <h2>الآفاق المستقبلية</h2>
          <p>استكمال التحقق والتقييم قبل التوسع في الاستخدام الجامعي.</p>
        </header>

        <div className="future-reference-grid">
          {futureItems.map(({ id, title, description }) => (
            <article className="future-reference-item" key={id}>
              <span className="future-reference-number">{id}</span>
              <div className="future-reference-rule" aria-hidden="true" />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
