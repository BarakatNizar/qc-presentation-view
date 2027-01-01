import { Code2, Layers3, Database, Workflow, Boxes, Cpu } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";
const tools = [
  ["TypeScript","لغة التطبيق وتعريف الأنواع"],["Next.js — App Router","تنظيم الصفحات والمنطق الخادمي"],["React","بناء المكونات وتفاعلات الواجهة"],
  ["Tailwind CSS / DaisyUI / shadcn/ui","تنسيق الواجهات والهوية البصرية"],["PostgreSQL","حفظ بيانات المنصة"],["Prisma","تعريف النماذج والوصول إلى البيانات"],["Redis / Upstash","التخزين المؤقت بحسب اللغة"],
];
const stack = [
  { title:"React",sub:"واجهة المستخدم",Icon:Code2 },{ title:"Next.js",sub:"تطبيق الويب",Icon:Layers3 },
  { title:"Prisma",sub:"الوصول للبيانات",Icon:Workflow },{ title:"PostgreSQL",sub:"قاعدة البيانات",Icon:Database },
];
export default function Slide15Technology() {
  return (
    <SlideFrame number="15" eyebrow="البنية والأدوات" title="الأدوات المستخدمة في التطبيق" className="technology-slide">
      <div className="technology-layout">
        <div className="technology-table">
          <div className="technology-table-head"><span>التقنية</span><span>الاستخدام في المشروع</span></div>
          {tools.map(([name,description],index)=><div className="technology-table-row" key={name}><span className="technology-name"><i>{String(index+1).padStart(2,"0")}</i><bdi>{name}</bdi></span><span>{description}</span></div>)}
        </div>
        <aside className="technology-stack-panel">
          <div className="technology-stack-head"><span><Boxes size={20}/> مكوّنات التقنية</span><small>CORE STACK</small></div>
          <div className="technology-stack-grid">{stack.map(({title,sub,Icon})=><div className="technology-stack-card" key={title}><Icon size={34}/><bdi>{title}</bdi><small>{sub}</small></div>)}</div>
          <div className="technology-stack-note"><Cpu size={21}/><span>واجهات وخدمات مترابطة ضمن تطبيق موحّد.</span></div>
          <div className="technology-stack-tags"><span>TypeScript</span><span>Tailwind CSS</span><span>DaisyUI</span><span>shadcn/ui</span></div>
        </aside>
      </div>
    </SlideFrame>
  );
}
