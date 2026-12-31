import { FileSearch, Languages, Search, Sparkles, ArrowUpLeft, FolderKanban } from "lucide-react";
import { SlideFrame, Tag } from "../components/SlideFrame";

export default function Slide02Overview() {
  return (
    <SlideFrame number="02" eyebrow="عن المشروع" title="منصّة ذكية لاكتشاف وتطوير الأفكار الجامعية" className="overview-slide">
      <div className="overview-layout">
        <div className="overview-copy">
          <p className="overview-kicker">بوصلة القلمون — دليل المشاريع الموحّد</p>
          <p className="overview-description">بيئة أكاديمية متكاملة توثّق مشاريع التخرج في قوالب موحّدة، وتُبرز نطاقها وأدواتها وتقنياتها لتسهيل البناء عليها وتجنّب التكرار.</p>
          <div className="audience-tags">
            <Tag>الطلبة</Tag><Tag>المشرفون الأكاديميون</Tag><Tag>إدارة المنصة</Tag>
          </div>
          <p className="overview-support">تصفّح ذكي، تحليل آلي للمستندات، اقتراحات تطوير مخصّصة، وترجمة فورية للمحتوى.</p>
          <div className="feature-mini-grid">
            <span><Search size={17} /> استكشاف ذكي</span>
            <span><FileSearch size={17} /> تحليل المستندات</span>
            <span><Sparkles size={17} /> اقتراحات تطوير</span>
            <span><Languages size={17} /> ترجمة فورية</span>
          </div>
        </div>
        <div className="overview-screen" aria-label="تصوّر توضيحي لواجهة استكشاف المشاريع">
          <div className="screen-topbar">
            <div className="screen-brand"><FolderKanban size={16} /> بوصلة القلمون</div>
            <div className="screen-avatar">ن</div>
          </div>
          <div className="screen-welcome">
            <span>مساحة استكشاف المشاريع</span>
            <strong>اعثر على الفكرة التي تبدأ منها</strong>
          </div>
          <div className="screen-search"><Search size={17} /><span>ابحث عن مشروع أو مجال...</span><ArrowUpLeft size={16} /></div>
          <div className="screen-filter-row"><span className="filter-active">الكل</span><span>هندسة البرمجيات</span><span>الذكاء الاصطناعي</span></div>
          <div className="screen-projects">
            <div className="screen-project-card"><span className="project-icon project-amber"><FolderKanban size={18} /></span><span><b>نظام إدارة المعرفة</b><small>مشروع تخرج · تقانة المعلومات</small></span><i /></div>
            <div className="screen-project-card"><span className="project-icon project-mint"><Sparkles size={18} /></span><span><b>تحليل البيانات الذكي</b><small>مشروع تخرج · تقانة المعلومات</small></span><i /></div>
            <div className="screen-project-card"><span className="project-icon project-violet"><FileSearch size={18} /></span><span><b>منصة تعليم تفاعلية</b><small>مشروع تخرج · تقانة المعلومات</small></span><i /></div>
          </div>
          <div className="screen-caption">رسم توضيحي للواجهة — ليس لقطة شاشة فعلية</div>
        </div>
      </div>
    </SlideFrame>
  );
}
