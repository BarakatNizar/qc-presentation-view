import { CheckCircle2, CircleDot, ClipboardList, Eye, Layers3 } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const stages = [
  { id: "01", name: "قائمة العمل", detail: "تجميع المهام وترتيب أولوياتها.", className: "stage-backlog", Icon: ClipboardList, task: "تجهيز ملخص المشروع" },
  { id: "02", name: "قيد التنفيذ", detail: "سحب مهمة مع مراعاة حد العمل الجاري.", className: "stage-progress", Icon: CircleDot, task: "تحليل المستندات" },
  { id: "03", name: "المراجعة والتحقق", detail: "مراجعة الناتج والتحقق من المتطلبات.", className: "stage-review", Icon: Eye, task: "مراجعة الحقول المستخرجة" },
  { id: "04", name: "مكتمل", detail: "إغلاق المهمة بعد استيفاء معاييرها.", className: "stage-done", Icon: CheckCircle2, task: "اعتماد ملخص المشروع" },
];

const reasons = [
  ["وضوح فوري", "كل مهمة مرئية ضمن مرحلتها الحالية مما يمنع التداخل أو التأخير."],
  ["تقليل التشتّت", "تحديد عدد المهام الجاري تنفيذها يحافظ على جودة المخرجات وسرعة الإنجاز."],
  ["مرونة مستمرة", "سهولة إعادة ترتيب الأولويات حسب ملاحظات المشرف واحتياجات المشروع."],
  ["تحسين متدرّج", "متابعة التقدّم خطوة بخطوة مع مراجعة كل جزء قبل إغلاقه نهائياً."],
];

export default function Slide06Kanban() {
  return (
    <SlideFrame number="06" eyebrow="منهجية التطوير" title="المنهجية المستخدمة: كانبان" className="kanban-slide">
      <div className="kanban-layout">
        <div className="kanban-panel">
          <div className="kanban-panel-head"><span><Layers3 size={18} /> تدفّق توضيحي للمهام</span><span className="kanban-live-dot">WORKFLOW</span></div>
          <div className="kanban-board">
            {stages.map(({ id, name, detail, className, Icon, task }) => (
              <div className={`kanban-column ${className}`} key={id}>
                <div className="kanban-column-title"><span className="kanban-stage-number">{id}</span><b>{name}</b><Icon size={17} /></div>
                <p>{detail}</p>
                <div className="kanban-task"><span className="task-marker" /><b>{task}</b><small>مهمة توضيحية</small></div>
              </div>
            ))}
          </div>
          <div className="kanban-principles"><span>إظهار العمل</span><i /><span>الحدّ من العمل الجاري</span><i /><span>التحسين المستمر</span></div>
        </div>
        <aside className="kanban-reasons">
          <p className="eyebrow">لماذا اخترنا كانبان؟</p>
          <h3>إدارة مرنة وبسيطة للتطوير</h3>
          <div className="reason-list">
            {reasons.map(([title, detail], index) => (
              <div className="reason-item" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p><b>{title}:</b> {detail}</p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </SlideFrame>
  );
}
