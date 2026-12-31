import { Search, FileUp, FileCheck2, Languages, Sparkles, ArrowLeft, MoreHorizontal } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

export default function Slide14Demo() {
  return (
    <SlideFrame number="14" eyebrow="من الفكرة إلى الاستخدام" title="التطبيق العملي" lead="ثلاث محطات توضّح تجربة استخدام بوصلة القلمون.">
      <div className="demo-grid">
        <article className="demo-card">
          <div className="demo-step"><span>01</span><b>استكشاف مشروع</b></div>
          <div className="demo-window">
            <div className="demo-window-bar"><span /><span /><span /><MoreHorizontal size={15} /></div>
            <div className="demo-search"><Search size={16} /><span>البحث عن مشروع...</span></div>
            <div className="demo-result"><i className="result-dot amber" /><span><b>عنوان المشروع</b><small>ملخص أكاديمي منظّم</small></span><ArrowLeft size={15} /></div>
            <div className="demo-result"><i className="result-dot mint" /><span><b>مجال المشروع</b><small>التقنيات وحدود النطاق</small></span><ArrowLeft size={15} /></div>
          </div>
          <p>البحث وعرض التفاصيل</p>
        </article>
        <article className="demo-card demo-card-active">
          <div className="demo-step"><span>02</span><b>رفع مستند</b></div>
          <div className="demo-window">
            <div className="demo-window-bar"><span /><span /><span /><MoreHorizontal size={15} /></div>
            <div className="upload-zone"><FileUp size={28} /><b>رفع مستند المشروع</b><small>PDF / DOCX</small></div>
            <div className="extract-status"><span><FileCheck2 size={16} /> استخراج المعلومات</span><b>مراجعة الحقول</b></div>
            <div className="extract-lines"><i /><i /><i /></div>
          </div>
          <p>استخراج المعلومات ومراجعتها</p>
        </article>
        <article className="demo-card">
          <div className="demo-step"><span>03</span><b>خدمات المشروع</b></div>
          <div className="demo-window">
            <div className="demo-window-bar"><span /><span /><span /><MoreHorizontal size={15} /></div>
            <div className="ai-service"><i><Sparkles size={18} /></i><span><b>اقتراحات تطوير</b><small>ميزات مرتبطة بسياق المشروع</small></span></div>
            <div className="ai-service"><i><Languages size={18} /></i><span><b>ترجمة المحتوى</b><small>عرض باللغة المطلوبة</small></span></div>
            <div className="service-response">تظهر النتائج عند الطلب</div>
          </div>
          <p>طلب اقتراحات وعرض الترجمة</p>
        </article>
      </div>
      <div className="demo-disclaimer">نماذج بصرية توضيحية لمسارات العرض العملي.</div>
    </SlideFrame>
  );
}
