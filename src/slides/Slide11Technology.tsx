import { Code2, Layers3, Palette, Database, Workflow, Boxes, Cpu } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

const tools = [
  ["TypeScript", "لغة التطبيق وتعريف الأنواع"],
  ["Next.js — App Router", "تنظيم الصفحات والمنطق الخادمي"],
  ["React", "بناء المكونات وتفاعلات الواجهة"],
  ["Tailwind CSS / DaisyUI / shadcn/ui", "تنسيق الواجهات والهوية البصرية"],
  ["PostgreSQL", "حفظ بيانات المنصة"],
  ["Prisma", "تعريف النماذج والوصول إلى البيانات"],
  ["Redis / Upstash", "التخزين المؤقت بحسب اللغة"],
];

const stack = [
  { title: "React", sub: "واجهة المستخدم", Icon: Code2 },
  { title: "Next.js", sub: "تطبيق الويب", Icon: Layers3 },
  { title: "Prisma", sub: "الوصول للبيانات", Icon: Workflow },
  { title: "PostgreSQL", sub: "قاعدة البيانات", Icon: Database },
];

export default function Slide11Technology() {
  return (
    <SlideFrame number="11" eyebrow="البنية والأدوات" title="الأدوات المستخدمة في التطبيق">
      <div className="tools-layout">
        <div className="tools-table-panel">
          <div className="tools-table-head"><span>التقنية</span><span>الاستخدام في المشروع</span></div>
          {tools.map(([name, description], index) => (
            <div className="tools-table-row" key={name}>
              <span className="tools-name"><i>{String(index + 1).padStart(2, "0")}</i><bdi>{name}</bdi></span>
              <span>{description}</span>
            </div>
          ))}
        </div>
        <aside className="stack-panel">
          <div className="stack-panel-head"><span><Boxes size={18} /> مكوّنات التقنية</span><span>CORE STACK</span></div>
          <div className="stack-grid">
            {stack.map(({ title, sub, Icon }) => (
              <div className="stack-card" key={title}><Icon size={28} /><bdi>{title}</bdi><small>{sub}</small></div>
            ))}
          </div>
          <div className="stack-note"><Cpu size={18} /><span>واجهات وخدمات مترابطة ضمن تطبيق موحّد.</span></div>
          <div className="stack-tech-tags"><span>TypeScript</span><span>Tailwind CSS</span><span>DaisyUI</span><span>shadcn/ui</span></div>
        </aside>
      </div>
    </SlideFrame>
  );
}
