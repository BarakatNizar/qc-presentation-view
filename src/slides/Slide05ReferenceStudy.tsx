import { SlideFrame } from "../components/SlideFrame";

const rows = [
  ["الغرض الأساسي", "إتاحة الرسائل الأكاديمية", "عرض فرص المشاريع الجامعية", "مساعدة المتعلم على اختيار مشروع عملي", "استكشاف أفكار المشاريع الجامعية وتطويرها"],
  ["الجمهور الأساسي", "الباحثون وقرّاء الرسائل", "طلاب البرامج الهندسية المعنية", "طلاب المشاريع العلمية المدرسية", "طلاب ومشرفو جامعة القلمون"],
  ["شكل المحتوى", "رسائل كاملة النص", "إعلانات وأوصاف مشاريع", "أفكار وإرشادات تنفيذ", "ملخصات منظّمة للأفكار"],
  ["وسيلة الاستكشاف", "البحث في الرسائل", "البحث بحسب المجال والموضوع", "أسئلة الاهتمامات وتصنيف الأفكار", "البحث النصي والتصفية بحسب النوع والمشرف"],
  ["توليد ميزات إضافية للمشروع باستخدام نموذج لغوي", "لا يدعم", "لا يدعم", "لا يدعم", "يدعم"],
];

export default function Slide05ReferenceStudy() {
  return (
    <SlideFrame number="05" title="الدراسة المرجعية" className="reference-study-slide" minimal>
      <div className="reference-table-wrap">
        <table className="reference-table">
          <thead>
            <tr>
              <th>معيار المقارنة</th>
              <th><bdi>DSpace@MIT</bdi></th>
              <th><bdi>Cornell</bdi></th>
              <th><bdi>Science Buddies</bdi></th>
              <th className="reference-table-qc"><bdi>Qalamoon Compass</bdi><span>بوصلة القلمون</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row[0]}>
                <th scope="row">{row[0]}</th>
                {row.slice(1).map((cell, index) => (
                  <td key={index} className={index === 3 ? "reference-table-qc" : ""}>
                    {row[0].startsWith("توليد ميزات") ? <span className={cell === "يدعم" ? "reference-support" : "reference-no-support"}>{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SlideFrame>
  );
}
