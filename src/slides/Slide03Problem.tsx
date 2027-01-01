import { SlideFrame } from "../components/SlideFrame";

const problems = [
  { number: "01", title: "صعوبة إيجاد فكرة مشروع جديدة", description: "تكرار الأفكار السابقة وغياب رؤية واضحة لما أُنجز فعلياً يُصعّب على الطلاب ابتكار مشاريع مميّزة.", path: "M5 35H55L85 12L115 58L145 20L175 48L200 35H245" },
  { number: "02", title: "تشتّت معلومات المشاريع", description: "صعوبة الرجوع إلى الأفكار السابقة ضمن مصدر موحّد.", path: "M5 35H70L90 10L120 60L150 35H245" },
  { number: "03", title: "تفاوت وصف الأفكار", description: "غياب بنية ثابتة توضّح المشكلة والحل والأهداف وحدود النطاق.", path: "M5 15H65V55H135V35H245" },
  { number: "04", title: "الحاجة إلى تطوير الفكرة", description: "صعوبة اقتراح إضافات مرتبطة بسياق المشروع وتقنياته.", path: "M5 35H100L125 10L150 35H245" },
];

export default function Slide03Problem() {
  return (
    <SlideFrame number="03" eyebrow="التحديات التي يعالجها المشروع" title="مشكلة المشروع" className="problem-slide">
      <div className="problem-rows">
        {problems.map((problem) => (
          <article className="problem-row" key={problem.number}>
            <span className="problem-ordinal">{problem.number}</span>
            <div className="problem-row-copy"><h3>{problem.title}</h3><p>{problem.description}</p></div>
            <svg className="problem-signal" viewBox="0 0 250 70" role="img" aria-label="مؤشر بصري">
              <path d={problem.path} />
              <circle r="5"><animateMotion dur="4s" path={problem.path} repeatCount="indefinite" /></circle>
            </svg>
          </article>
        ))}
      </div>
    </SlideFrame>
  );
}
