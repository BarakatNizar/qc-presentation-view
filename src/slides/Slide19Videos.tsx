import { ArrowUpLeft, FolderKanban, GraduationCap, Layers3, Play, ShieldCheck, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SlideFrame } from "../components/SlideFrame";

type WorkflowVideo = {
  id: string;
  title: string;
  description: string;
  previewLabel: string;
  kind: "full" | "admin" | "supervisor" | "student";
  accent: "gold" | "mint" | "violet" | "blue";
  Icon: LucideIcon;
  /** Add the video URL here when it is ready. The thumbnail becomes clickable automatically. */
  videoUrl: string;
  /** Optional local/public image path for the thumbnail. Leave empty to use the designed preview. */
  thumbnailUrl: string;
};

const workflowVideos: WorkflowVideo[] = [
  {
    id: "01",
    title: "سير العمل الكامل",
    description: "جولة متكاملة تربط إعداد المنصة وإدارة الأدوار مع استكشاف المشاريع واستخدام الخدمات الذكية.",
    previewLabel: "من الإعداد إلى الاستكشاف",
    kind: "full",
    accent: "gold",
    Icon: Workflow,
    videoUrl: "/videos/full-presentation.mp4",
    thumbnailUrl: "",
  },
  {
    id: "02",
    title: "سير عمل المدير",
    description: "إضافة مزوّدي الذكاء الاصطناعي والترجمة، ثم إدارة حسابات المشرفين وصلاحياتهم.",
    previewLabel: "إعداد المنصة وإدارة المشرفين",
    kind: "admin",
    accent: "violet",
    Icon: ShieldCheck,
    videoUrl: "/videos/Admin Lap.mp4",
    thumbnailUrl: "",
  },
  {
    id: "03",
    title: "سير عمل المشرف",
    description: "إدارة المشاريع، إضافة مشروع جديد من ملف، ومتابعة حسابات الطلاب.",
    previewLabel: "إدارة المشاريع والطلاب",
    kind: "supervisor",
    accent: "mint",
    Icon: FolderKanban,
    videoUrl: "/videos/supervisor-lap.mp4",
    thumbnailUrl: "",
  },
  {
    id: "04",
    title: "سير عمل الطالب",
    description: "استكشاف المشاريع، البحث باستخدام المرشحات، وطلب اقتراحات ذكية مرتبطة بالمشروع.",
    previewLabel: "استكشاف المشاريع والاقتراحات",
    kind: "student",
    accent: "blue",
    Icon: GraduationCap,
    videoUrl: "/videos/student-lap.mp4",
    thumbnailUrl: "",
  },
];

function VideoThumbnail({ video }: { video: WorkflowVideo }) {
  const Preview = (
    <div className={`workflow-video-thumbnail workflow-video-thumbnail-${video.kind}`}>
      {video.thumbnailUrl ? (
        <img className="workflow-video-thumbnail-image" src={video.thumbnailUrl} alt={`معاينة فيديو: ${video.title}`} />
      ) : (
        <div className="workflow-video-preview-art">
          <div className="workflow-preview-toolbar">
            <span className="workflow-preview-brand"><Layers3 size={15} /> QALAMOON COMPASS</span>
            <span className="workflow-preview-dots"><i /><i /><i /></span>
          </div>
          <div className="workflow-preview-layout">
            <div className="workflow-preview-sidebar">
              <i /><i /><i /><i />
            </div>
            <div className="workflow-preview-main">
              <div className="workflow-preview-heading"><span /><span /></div>
              <div className="workflow-preview-panels">
                <i /><i /><i />
              </div>
              <div className="workflow-preview-lines"><i /><i /><i /></div>
            </div>
            <div className="workflow-preview-feature">
              <video.Icon size={34} strokeWidth={1.6} />
              <b>{video.previewLabel}</b>
              <small>WORKFLOW PREVIEW</small>
            </div>
          </div>
          <span className="workflow-preview-watermark">QC</span>
        </div>
      )}
      <span className="workflow-video-play" aria-hidden="true"><Play size={23} fill="currentColor" /></span>
      {video.videoUrl ? <span className="workflow-video-open-hint"><ArrowUpLeft size={15} /> مشاهدة الفيديو</span> : null}
    </div>
  );

  return video.videoUrl ? (
    <a className="workflow-video-thumbnail-link" href={video.videoUrl} target="_blank" rel="noreferrer" aria-label={`مشاهدة فيديو ${video.title}`}>
      {Preview}
    </a>
  ) : (
    <div className="workflow-video-thumbnail-link workflow-video-thumbnail-placeholder" aria-label={`معاينة فيديو ${video.title} — أضف الرابط في بيانات الشريحة`}>
      {Preview}
    </div>
  );
}

export default function Slide19Videos() {
  return (
    <SlideFrame
      number="19"
      eyebrow="جولات توضيحية"
      title="فيديوهات سير العمل"
      lead="أربع جولات مرئية توضّح تجربة كل دور والمهام الأساسية داخل بوصلة القلمون."
      className="workflow-videos-slide"
    >
      <div className="workflow-videos-grid">
        {workflowVideos.map(({ id, title, description, accent, Icon, ...video }) => (
          <article className={`workflow-video-card workflow-video-card-${accent}`} key={id}>
            <VideoThumbnail video={{ id, title, description, accent, Icon, ...video }} />
            <div className="workflow-video-copy">
              <div className="workflow-video-meta">
                <span className="workflow-video-index">{id}</span>
                <span className="workflow-video-category">{video.kind === "full" ? "OVERVIEW" : video.kind.toUpperCase()}</span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="workflow-video-action">
                {video.videoUrl ? "مشاهدة الجولة" : "مكان مخصص للفيديو"}
                <Icon size={17} />
              </span>
            </div>
          </article>
        ))}
      </div>
    </SlideFrame>
  );
}
