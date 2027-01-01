import { useEffect, useState } from "react";
import { ChevronDown, CheckCircle2, CircleDot, ClipboardList, Eye } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const stages = [
  { id: "01", title: "قائمة العمل", detail: "تجميع المهام وترتيب أولوياتها.", Icon: ClipboardList, tone: "gold" },
  { id: "02", title: "قيد التنفيذ", detail: "سحب مهمة مع مراعاة حد العمل الجاري.", Icon: CircleDot, tone: "blue" },
  { id: "03", title: "المراجعة والتحقق", detail: "مراجعة الناتج والتحقق من المتطلبات.", Icon: Eye, tone: "violet" },
  { id: "04", title: "مكتمل", detail: "إغلاق المهمة بعد استيفاء معاييرها.", Icon: CheckCircle2, tone: "mint" },
];

export default function Slide06Kanban() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(
      () => setActiveStage((current) => (current + 1) % stages.length),
      3000,
    );
    return () => window.clearInterval(interval);
  }, []);

  return (
    <SlideFrame number="06" title="المنهجية المستخدمة: كانبان" className="kanban-slide">
      <div className="kanban-reference-layout">
        <section className="kanban-reference-workflow" aria-label="تدفّق توضيحي للمهام">
          <h3>تدفّق توضيحي للمهام</h3>
          <div className="kanban-reference-stage-list">
            {stages.map(({ id, title, detail, Icon }, index) => (
              <div className="kanban-reference-stage-wrap" key={id}>
                <button
                  type="button"
                  className={`kanban-reference-stage ${activeStage === index ? "is-active" : ""}`}
                  onClick={() => setActiveStage(index)}
                  aria-pressed={activeStage === index}
                >
                  <span className="kanban-reference-stage-number">{id}</span>
                  <span className="kanban-reference-stage-copy">
                    <h4>{title}</h4>
                    <p>{detail}</p>
                  </span>
                  <span className="sr-only"><Icon size={20} /></span>
                </button>
                {index < stages.length - 1 ? <ChevronDown className="kanban-reference-arrow" aria-hidden="true" /> : null}
              </div>
            ))}
          </div>
          <p className="kanban-reference-principles">إظهار العمل، الحدّ من العمل الجاري، والتحسين المستمر.</p>
        </section>

        <section className="kanban-reference-why" aria-label="لماذا اخترنا كانبان؟">
          <p className="kanban-reference-kicker">لماذا اخترنا كانبان؟</p>
          <h3>إدارة مرنة وبسيطة للتطوير</h3>
          <ul className="kanban-reference-reasons">
            <li><strong>وضوح فوري:</strong> كل مهمة مرئية ضمن مرحلتها الحالية مما يمنع التداخل أو التأخير.</li>
            <li><strong>تقليل التشتّت:</strong> تحديد عدد المهام الجاري تنفيذها يحافظ على جودة المخرجات وسرعة الإنجاز.</li>
            <li><strong>مرونة مستمرة:</strong> سهولة إعادة ترتيب الأولويات حسب ملاحظات المشرف واحتياجات المشروع.</li>
            <li><strong>تحسين متدرّج:</strong> متابعة التقدّم خطوة بخطوة مع مراجعة كل جزء قبل إغلاقه نهائياً.</li>
          </ul>
        </section>
      </div>
    </SlideFrame>
  );
}
