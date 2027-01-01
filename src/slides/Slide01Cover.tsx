import { GraduationCap  } from "lucide-react";
import { BrandLockup, UniversityLockup } from "../components/Brand";

export default function Slide01Cover() {
  return (
    <div className="qc-slide cover-slide">
      <div className="cover-orbit orbit-one" />
      <div className="cover-orbit orbit-two" />
      <div className="cover-orbit orbit-three" />
      <div className="cover-glow" />
      <div className="cover-frame">
        <div className="cover-header">
          <UniversityLockup />
          <span className="cover-edition"><GraduationCap size={16} /> مشروع تخرّج</span>
        </div>
        <div className="cover-main">
          <div className="cover-copy">
            <p className="cover-overline">QALAMOON COMPASS</p>
            <h1>بوصلة <em>القلمون</em></h1>
            <p className="cover-subtitle">منصّة لاكتشاف المشاريع الأكاديمية<br />وتطوير أفكارها</p>
            <div className="cover-divider"><span /></div>
            <div className="cover-team">
              <div>
                <span className="cover-meta-label">إعداد الطلاب</span>
                <p>نزار أيمن بركات</p>
                <p>محمد غسان الجلاب</p>
                <p>محمد أمير خرنوب</p>
              </div>
              <div className="cover-supervisor">
                <span className="cover-meta-label">بإشراف</span>
                <p>د.م. مريم النديوي</p>
              </div>
            </div>
          </div>
          {/* <div className="cover-emblem" aria-hidden="true">
            <div className="emblem-ring emblem-ring-a" />
            <div className="emblem-ring emblem-ring-b" />
            <div className="emblem-face">
              <span className="emblem-north">N</span>
              <span className="emblem-east">E</span>
              <span className="emblem-south">S</span>
              <span className="emblem-west">W</span>
              <Compass size={238} strokeWidth={0.75} />
              <div className="emblem-center"><Sparkles size={26} /></div>
            </div>
            <span className="emblem-orbit-dot" />
            <span className="emblem-orbit-dot mint-dot" />
          </div> */}
         
        </div>
        <div className="compass-world" aria-hidden="true">
            <div className="orbit orbit-a">
            </div>
            <div className="orbit orbit-b">
            </div>
            <div className="orbit orbit-c">
            </div>
            <div className="compass-tilt" data-tilt="">
              <div className="compass-body">
                <div className="compass-depth">
                </div>
                <div className="compass-face">
                  <svg className="ticks" viewBox="0 0 500 500">
                    <line x1="250.00" y1="32.00" x2="250.00" y2="13.00" stroke-width="3">
                    </line>
                    <line x1="273.83" y1="23.25" x2="274.77" y2="14.30" stroke-width="1">
                    </line>
                    <line x1="297.40" y1="26.98" x2="299.28" y2="18.18" stroke-width="1">
                    </line>
                    <line x1="320.46" y1="33.16" x2="323.24" y2="24.60" stroke-width="1">
                    </line>
                    <line x1="342.74" y1="41.71" x2="346.40" y2="33.49" stroke-width="1">
                    </line>
                    <line x1="359.00" y1="61.21" x2="368.50" y2="44.75" stroke-width="3">
                    </line>
                    <line x1="384.02" y1="65.54" x2="389.31" y2="58.26" stroke-width="1">
                    </line>
                    <line x1="402.56" y1="80.56" x2="408.58" y2="73.87" stroke-width="1">
                    </line>
                    <line x1="419.44" y1="97.44" x2="426.13" y2="91.42" stroke-width="1">
                    </line>
                    <line x1="434.46" y1="115.98" x2="441.74" y2="110.69" stroke-width="1">
                    </line>
                    <line x1="438.79" y1="141.00" x2="455.25" y2="131.50" stroke-width="3">
                    </line>
                    <line x1="458.29" y1="157.26" x2="466.51" y2="153.60" stroke-width="1">
                    </line>
                    <line x1="466.84" y1="179.54" x2="475.40" y2="176.76" stroke-width="1">
                    </line>
                    <line x1="473.02" y1="202.60" x2="481.82" y2="200.72" stroke-width="1">
                    </line>
                    <line x1="476.75" y1="226.17" x2="485.70" y2="225.23" stroke-width="1">
                    </line>
                    <line x1="468.00" y1="250.00" x2="487.00" y2="250.00" stroke-width="3">
                    </line>
                    <line x1="476.75" y1="273.83" x2="485.70" y2="274.77" stroke-width="1">
                    </line>
                    <line x1="473.02" y1="297.40" x2="481.82" y2="299.28" stroke-width="1">
                    </line>
                    <line x1="466.84" y1="320.46" x2="475.40" y2="323.24" stroke-width="1">
                    </line>
                    <line x1="458.29" y1="342.74" x2="466.51" y2="346.40" stroke-width="1">
                    </line>
                    <line x1="438.79" y1="359.00" x2="455.25" y2="368.50" stroke-width="3">
                    </line>
                    <line x1="434.46" y1="384.02" x2="441.74" y2="389.31" stroke-width="1">
                    </line>
                    <line x1="419.44" y1="402.56" x2="426.13" y2="408.58" stroke-width="1">
                    </line>
                    <line x1="402.56" y1="419.44" x2="408.58" y2="426.13" stroke-width="1">
                    </line>
                    <line x1="384.02" y1="434.46" x2="389.31" y2="441.74" stroke-width="1">
                    </line>
                    <line x1="359.00" y1="438.79" x2="368.50" y2="455.25" stroke-width="3">
                    </line>
                    <line x1="342.74" y1="458.29" x2="346.40" y2="466.51" stroke-width="1">
                    </line>
                    <line x1="320.46" y1="466.84" x2="323.24" y2="475.40" stroke-width="1">
                    </line>
                    <line x1="297.40" y1="473.02" x2="299.28" y2="481.82" stroke-width="1">
                    </line>
                    <line x1="273.83" y1="476.75" x2="274.77" y2="485.70" stroke-width="1">
                    </line>
                    <line x1="250.00" y1="468.00" x2="250.00" y2="487.00" stroke-width="3">
                    </line>
                    <line x1="226.17" y1="476.75" x2="225.23" y2="485.70" stroke-width="1">
                    </line>
                    <line x1="202.60" y1="473.02" x2="200.72" y2="481.82" stroke-width="1">
                    </line>
                    <line x1="179.54" y1="466.84" x2="176.76" y2="475.40" stroke-width="1">
                    </line>
                    <line x1="157.26" y1="458.29" x2="153.60" y2="466.51" stroke-width="1">
                    </line>
                    <line x1="141.00" y1="438.79" x2="131.50" y2="455.25" stroke-width="3">
                    </line>
                    <line x1="115.98" y1="434.46" x2="110.69" y2="441.74" stroke-width="1">
                    </line>
                    <line x1="97.44" y1="419.44" x2="91.42" y2="426.13" stroke-width="1">
                    </line>
                    <line x1="80.56" y1="402.56" x2="73.87" y2="408.58" stroke-width="1">
                    </line>
                    <line x1="65.54" y1="384.02" x2="58.26" y2="389.31" stroke-width="1">
                    </line>
                    <line x1="61.21" y1="359.00" x2="44.75" y2="368.50" stroke-width="3">
                    </line>
                    <line x1="41.71" y1="342.74" x2="33.49" y2="346.40" stroke-width="1">
                    </line>
                    <line x1="33.16" y1="320.46" x2="24.60" y2="323.24" stroke-width="1">
                    </line>
                    <line x1="26.98" y1="297.40" x2="18.18" y2="299.28" stroke-width="1">
                    </line>
                    <line x1="23.25" y1="273.83" x2="14.30" y2="274.77" stroke-width="1">
                    </line>
                    <line x1="32.00" y1="250.00" x2="13.00" y2="250.00" stroke-width="3">
                    </line>
                    <line x1="23.25" y1="226.17" x2="14.30" y2="225.23" stroke-width="1">
                    </line>
                    <line x1="26.98" y1="202.60" x2="18.18" y2="200.72" stroke-width="1">
                    </line>
                    <line x1="33.16" y1="179.54" x2="24.60" y2="176.76" stroke-width="1">
                    </line>
                    <line x1="41.71" y1="157.26" x2="33.49" y2="153.60" stroke-width="1">
                    </line>
                    <line x1="61.21" y1="141.00" x2="44.75" y2="131.50" stroke-width="3">
                    </line>
                    <line x1="65.54" y1="115.98" x2="58.26" y2="110.69" stroke-width="1">
                    </line>
                    <line x1="80.56" y1="97.44" x2="73.87" y2="91.42" stroke-width="1">
                    </line>
                    <line x1="97.44" y1="80.56" x2="91.42" y2="73.87" stroke-width="1">
                    </line>
                    <line x1="115.98" y1="65.54" x2="110.69" y2="58.26" stroke-width="1">
                    </line>
                    <line x1="141.00" y1="61.21" x2="131.50" y2="44.75" stroke-width="3">
                    </line>
                    <line x1="157.26" y1="41.71" x2="153.60" y2="33.49" stroke-width="1">
                    </line>
                    <line x1="179.54" y1="33.16" x2="176.76" y2="24.60" stroke-width="1">
                    </line>
                    <line x1="202.60" y1="26.98" x2="200.72" y2="18.18" stroke-width="1">
                    </line>
                    <line x1="226.17" y1="23.25" x2="225.23" y2="14.30" stroke-width="1">
                    </line>
                  </svg>
                  <div className="face-centre">
                    <svg viewBox="0 35 145 141">
                      <image href="QC Logo.png" width="150" height="212">
                      </image>
                    </svg>
                  </div>
                  <div className="compass-glint">
                  </div>
                </div>
              </div>
            </div>
            <div className="compass-shadow">
            </div>
          </div>
        <div className="cover-bottom">
          <BrandLockup />
          <span className="cover-bottom-note">دليل المشاريع الأكاديمي الموحّد</span>
          <span className="cover-page">01 / 19</span>
        </div>
      </div>
    </div>
  );
}
