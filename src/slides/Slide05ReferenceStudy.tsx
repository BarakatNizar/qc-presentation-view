import { SlideFrame } from "../components/SlideFrame";

const rows = [
  ["الغرض الأساسي", "إتاحة الرسائل الأكاديمية", "عرض فرص المشاريع الجامعية", "مساعدة المتعلم على اختيار مشروع عملي", "استكشاف أفكار المشاريع الجامعية وتطويرها"],
  ["الجمهور الأساسي", "الباحثون وقرّاء الرسائل", "طلاب البرامج الهندسية المعنية", "طلاب المشاريع العلمية المدرسية", "طلاب ومشرفو جامعة القلمون"],
  ["شكل المحتوى", "رسائل كاملة النص", "إعلانات وأوصاف مشاريع", "أفكار وإرشادات تنفيذ", "ملخصات منظّمة للأفكار"],
  ["وسيلة الاستكشاف", "البحث في الرسائل", "البحث بحسب المجال والموضوع", "أسئلة الاهتمامات وتصنيف الأفكار", "البحث النصي والتصفية بحسب النوع والمشرف"],
  ["توليد ميزات إضافية", "لا يدعم", "لا يدعم", "لا يدعم", "يدعم"]
];

export default function Slide05ReferenceStudy() {
  return (
    <SlideFrame number="05" eyebrow="مراجعة الحلول القائمة" title="الدراسة المرجعية" lead="مقارنة نطاق المحتوى وطرق الاستكشاف والميزة التطويرية.">
      <div className="comparison-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th className="criterion-head">معيار المقارنة</th>
              <th><bdi>DSpace@MIT</bdi></th>
              <th><bdi>Cornell</bdi></th>
              <th><bdi>Science Buddies</bdi></th>
              <th className="qc-head"><span className="table-compass">✦</span> Qalamoon Compass</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {row.slice(1).map((cell, index) => (
                  <td key={index} className={index === 3 ? "qc-cell" : ""}>
                    {row[0] === "توليد ميزات إضافية" ? <span className={cell === "يدعم" ? "support-yes" : "support-no"}>{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="comparison-footnote"><span /> تميّز بوصلة القلمون: الجمع بين استكشاف المشاريع ودعم تطوير أفكارها.</div>
      </div>
    </SlideFrame>
  );
}
