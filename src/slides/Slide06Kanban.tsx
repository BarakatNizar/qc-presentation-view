import { useEffect, useState } from "react";
import { CheckCircle2, CircleDot, ClipboardList, Eye } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const stages = [
  { id: "01", title: "قائمة العمل", detail: "تجميع المهام وترتيب أولوياتها.", Icon: ClipboardList, tone: "gold" },
  { id: "02", title: "قيد التنفيذ", detail: "سحب مهمة مع مراعاة حد العمل الجاري.", Icon: CircleDot, tone: "blue" },
  { id: "03", title: "المراجعة والتحقق", detail: "مراجعة الناتج والتحقق من المتطلبات.", Icon: Eye, tone: "violet" },
  { id: "04", title: "مكتمل", detail: "إغلاق المهمة بعد استيفاء معاييرها.", Icon: CheckCircle2, tone: "mint" },
];

const reasons = [
  ["وضوح فوري", "كل مهمة مرئية ضمن مرحلتها الحالية مما يمنع التداخل أو التأخير."],
  ["تقليل التشتّت", "تحديد عدد المهام الجاري تنفيذها يحافظ على جودة المخرجات وسرعة الإنجاز."],
  ["مرونة مستمرة", "سهولة إعادة ترتيب الأولويات حسب ملاحظات المشرف واحتياجات المشروع."],
  ["تحسين متدرّج", "متابعة التقدّم خطوة بخطوة مع مراجعة كل جزء قبل إغلاقه نهائياً."],
];

export default function Slide06Kanban() {
  const [activeStage, setActiveStage] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => setActiveStage((current) => (current + 1) % stages.length), 3000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <SlideFrame number="06" eyebrow="منهجية التطوير" title="المنهجية المستخدمة: كانبان" className="kanban-slide">
      <section className="kanban-workflow-panel">
        <div className="kanban-section-heading">
          <div><span className="kanban-live-dot" /><h3>تدفّق توضيحي للمهام</h3></div>
          <small>WORKFLOW · CYCLE 3s</small>
        </div>
        <div className="kanban-stage-row">
          {stages.map(({ id, title, detail, Icon, tone }, index) => (
            <button type="button" className={`kanban-stage-card kanban-${tone} ${activeStage === index ? "is-active" : ""}`} key={id} onClick={() => setActiveStage(index)} aria-pressed={activeStage === index}>
              <div className="kanban-stage-top"><span>{id}</span><Icon size={27} /></div>
              <h4>{title}</h4><p>{detail}</p><span className="kanban-stage-progress" />
            </button>
          ))}
        </div>
        <p className="kanban-practices"><b>مبادئ كانبان:</b> إظهار العمل <i /> الحدّ من العمل الجاري <i /> التحسين المستمر</p>
      </section>
      <section className="kanban-why-panel">
        <header><span className="eyebrow">لماذا اخترنا كانبان؟</span><h3>إدارة مرنة وبسيطة للتطوير</h3></header>
        <div className="kanban-reason-grid">
          {reasons.map(([title, detail]) => <article className="kanban-reason-card" key={title}><span className="reason-highlight-dot" /><h4>{title}</h4><p>{detail}</p></article>)}
        </div>
      </section>
    </SlideFrame>
  );
}
