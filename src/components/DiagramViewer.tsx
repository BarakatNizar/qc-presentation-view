import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type WheelEvent as ReactWheelEvent } from "react";
import { createPortal } from "react-dom";
import { Maximize2, Minus, Plus, RotateCcw, X } from "lucide-react";

type DiagramViewerProps = { src: string; alt: string; title: string; onClose: () => void };
const MIN_ZOOM = 0.5;
const MAX_ZOOM = 4;
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export function DiagramViewer({ src, alt, title, onClose }: DiagramViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const drag = useRef<{ pointerId: number; x: number; y: number; startX: number; startY: number } | null>(null);
  const reset = useCallback(() => { setZoom(1); setOffset({ x: 0, y: 0 }); }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "+" || event.key === "=") setZoom((value) => clamp(value + 0.2, MIN_ZOOM, MAX_ZOOM));
      if (event.key === "-") setZoom((value) => clamp(value - 0.2, MIN_ZOOM, MAX_ZOOM));
      if (event.key === "0") reset();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, reset]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, startX: offset.x, startY: offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;
    setOffset({ x: active.startX + event.clientX - active.x, y: active.startY + event.clientY - active.y });
  };
  const onWheel = (event: ReactWheelEvent<HTMLDivElement>) => {
    event.preventDefault();
    setZoom((value) => clamp(value - event.deltaY * 0.0012, MIN_ZOOM, MAX_ZOOM));
  };

  return createPortal(
    <div className="diagram-viewer-backdrop" role="dialog" aria-modal="true" aria-label={`عرض مكبّر: ${title}`}>
      <header className="diagram-viewer-toolbar">
        <div className="diagram-viewer-heading">
          <span className="diagram-viewer-mark"><Maximize2 size={17} /></span>
          <div><b>{title}</b><small>اسحب للتحريك · عجلة الفأرة للتكبير</small></div>
        </div>
        <div className="diagram-viewer-controls">
          <button type="button" onClick={() => setZoom((value) => clamp(value - 0.2, MIN_ZOOM, MAX_ZOOM))} aria-label="تصغير"><Minus size={19} /></button>
          <span>{Math.round(zoom * 100)}%</span>
          <button type="button" onClick={() => setZoom((value) => clamp(value + 0.2, MIN_ZOOM, MAX_ZOOM))} aria-label="تكبير"><Plus size={19} /></button>
          <button type="button" onClick={reset} aria-label="إعادة ضبط العرض"><RotateCcw size={18} /></button>
          <button type="button" className="viewer-close" onClick={onClose} aria-label="إغلاق"><X size={21} /></button>
        </div>
      </header>
      <div
        className={`diagram-viewer-viewport ${zoom > 1 ? "is-zoomed" : ""}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => { drag.current = null; }}
        onPointerCancel={() => { drag.current = null; }}
        onLostPointerCapture={() => { drag.current = null; }}
        onWheel={onWheel}
        onDoubleClick={() => setZoom((value) => value === 1 ? 2 : 1)}
      >
        <img src={src} alt={alt} draggable={false} className="diagram-viewer-image"
          style={{ transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})` }} />
      </div>
      <footer className="diagram-viewer-footer">
        <span>اسحب الصورة أفقياً وعمودياً لتحريكها</span>
        <span>+ / − للتكبير والتصغير · 0 لإعادة الضبط · Esc للإغلاق</span>
      </footer>
    </div>,
    document.body,
  );
}

type DiagramSlideProps = { number: string; title: string; src: string; alt: string; expectedFile: string; note?: string };

export function DiagramSlide({ number, title, src, alt, expectedFile, note }: DiagramSlideProps) {
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState(false);
  return (
    <section className="qc-slide uml-slide" aria-label={title}>
      <header className="uml-slide-title"><span>{number}</span><h2>{title}</h2></header>
      {missing ? (
        <div className="uml-missing-image">
          <div className="uml-missing-icon"><Maximize2 size={34} /></div>
          <h3>ملف المخطط غير متوفر بعد</h3>
          <p>ضع الصورة الأصلية في المسار التالي لإظهارها مباشرة:</p>
          <code>{expectedFile}</code>
          {note ? <small>{note}</small> : null}
        </div>
      ) : (
        <button type="button" className="diagram-preview" onClick={() => setOpen(true)} aria-label={`تكبير ${title}`}>
          <img src={src} alt={alt} onError={() => setMissing(true)} draggable={false} />
          <span className="diagram-preview-hint"><Maximize2 size={17} /> انقر لعرض المخطط والتحكم بالتكبير والتحريك</span>
        </button>
      )}
      {open && !missing ? <DiagramViewer src={src} alt={alt} title={title} onClose={() => setOpen(false)} /> : null}
    </section>
  );
}

export function ScreenshotSlide({ number, title, src, alt }: { number: string; title: string; src: string; alt: string }) {
  const [open, setOpen] = useState(false);
  const [missing, setMissing] = useState(false);
  return (
    <section className="qc-slide reference-image-slide" aria-label={title}>
      {missing ? <div className="uml-missing-image"><h3>الصورة المرجعية غير متوفرة</h3><code>{src}</code></div> : (
        <button type="button" className="reference-image-trigger" onClick={() => setOpen(true)} aria-label={`تكبير ${title}`}>
          <img src={src} alt={alt} onError={() => setMissing(true)} />
        </button>
      )}
      <span className="reference-slide-number">{number}</span>
      {open ? <DiagramViewer src={src} alt={alt} title={title} onClose={() => setOpen(false)} /> : null}
    </section>
  );
}
