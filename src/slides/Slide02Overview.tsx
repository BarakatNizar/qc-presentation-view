import { FileSearch, Languages, Search, Sparkles } from "lucide-react";
import { SlideFrame, Tag } from "../components/SlideFrame";

export default function Slide02Overview() {
  return (
    <SlideFrame number="02" title="منصّة ذكية لاكتشاف وتطوير الأفكار الجامعية" className="overview-slide">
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
          <div className="screen-float">
            <div className="screen-bezel">
              <img alt="الواجهة الترحيبية لبوصلة القلمون في الوضع الداكن" src="QC Landing Page ScreenShot.jpeg" />
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
