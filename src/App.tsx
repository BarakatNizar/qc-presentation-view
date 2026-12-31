import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "reveal.js";
import { ArrowLeft, ArrowRight, BookOpen, Expand, HelpCircle, List, MessageSquareText, X } from "lucide-react";
import { slideDeck } from "./slides";

type SlideChangeEvent = { indexh: number };
type DeckApi = {
  initialize: () => Promise<void> | void;
  destroy: () => void;
  on: (eventName: string, callback: (event: SlideChangeEvent) => void) => void;
  off: (eventName: string, callback: (event: SlideChangeEvent) => void) => void;
  next: () => void;
  prev: () => void;
  slide: (indexh: number) => void;
};

type Overlay = "overview" | "notes" | "help" | null;

function twoDigits(value: number) {
  return String(value).padStart(2, "0");
}

export default function App() {
  const revealRootRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<DeckApi | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [overlay, setOverlay] = useState<Overlay>(null);
  const [ready, setReady] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    if (!revealRootRef.current) return;

    const reveal = new Reveal(revealRootRef.current, {
      width: 1600,
      height: 900,
      margin: 0,
      minScale: 0.18,
      maxScale: 1.4,
      center: true,
      controls: false,
      progress: false,
      slideNumber: false,
      keyboard: false,
      touch: true,
      overview: false,
      hash: false,
      rtl: true,
      navigationMode: "linear",
      transition: "slide",
      backgroundTransition: "fade",
      transitionSpeed: "slow",
      viewDistance: 3,
      mobileViewDistance: 2,
    });

    const deck = reveal as unknown as DeckApi;
    deckRef.current = deck;

    const handleSlideChanged = (event: SlideChangeEvent) => {
      setCurrentIndex(event.indexh);
    };

    deck.on("slidechanged", handleSlideChanged);

    let active = true;
    Promise.resolve(deck.initialize()).then(() => {
      if (!active) return;
      setReady(true);
      setCurrentIndex(0);
    });

    return () => {
      active = false;
      deck.off("slidechanged", handleSlideChanged);
      deck.destroy();
      deckRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const closeOverlay = useCallback(() => setOverlay(null), []);

  const goToSlide = useCallback((index: number) => {
    deckRef.current?.slide(index);
    setCurrentIndex(index);
    setOverlay(null);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      setOverlay("help");
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;

      if (event.key === "Escape") {
        if (overlay) {
          event.preventDefault();
          closeOverlay();
        }
        return;
      }

      if (event.key === "ArrowLeft" || event.key === " " || event.key === "PageDown") {
        event.preventDefault();
        deckRef.current?.next();
      } else if (event.key === "ArrowRight" || event.key === "PageUp") {
        event.preventDefault();
        deckRef.current?.prev();
      } else if (event.key === "Home") {
        event.preventDefault();
        goToSlide(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goToSlide(slideDeck.length - 1);
      } else if (event.key.toLowerCase() === "o") {
        event.preventDefault();
        setOverlay((value) => value === "overview" ? null : "overview");
      } else if (event.key.toLowerCase() === "n") {
        event.preventDefault();
        setOverlay((value) => value === "notes" ? null : "notes");
      } else if (event.key.toLowerCase() === "f") {
        event.preventDefault();
        void toggleFullscreen();
      } else if (event.key === "?") {
        event.preventDefault();
        setOverlay((value) => value === "help" ? null : "help");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeOverlay, goToSlide, overlay, toggleFullscreen]);

  const activeSlide = slideDeck[currentIndex] ?? slideDeck[0];
  const progress = ((currentIndex + 1) / slideDeck.length) * 100;

  return (
    <main className="presentation-app" dir="rtl">
      <div className="ambient ambient-gold" />
      <div className="ambient ambient-mint" />

      <div className="reveal qc-reveal" ref={revealRootRef}>
        <div className="slides">
          {slideDeck.map(({ id, Component }) => <Component key={id} />)}
        </div>
      </div>

      <div className="presentation-progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="presentation-toolbar" aria-label="أدوات العرض">
        <div className="toolbar-group toolbar-navigation">
          <button type="button" className="toolbar-button" onClick={() => deckRef.current?.prev()} title="الشريحة السابقة — السهم الأيمن" aria-label="الشريحة السابقة">
            <ArrowRight size={19} />
          </button>
          <span className="toolbar-counter"><b>{twoDigits(currentIndex + 1)}</b><i>/</i>{twoDigits(slideDeck.length)}</span>
          <button type="button" className="toolbar-button toolbar-primary" onClick={() => deckRef.current?.next()} title="الشريحة التالية — السهم الأيسر أو Space" aria-label="الشريحة التالية">
            <ArrowLeft size={19} />
          </button>
        </div>
        <span className="toolbar-divider" />
        <div className="toolbar-group">
          <button type="button" className={overlay === "overview" ? "toolbar-button active" : "toolbar-button"} onClick={() => setOverlay((value) => value === "overview" ? null : "overview")} title="فهرس الشرائح (O)" aria-label="فهرس الشرائح">
            <List size={18} />
          </button>
          <button type="button" className={overlay === "notes" ? "toolbar-button active" : "toolbar-button"} onClick={() => setOverlay((value) => value === "notes" ? null : "notes")} title="ملاحظات المتحدث (N)" aria-label="ملاحظات المتحدث">
            <MessageSquareText size={18} />
          </button>
          <button type="button" className={overlay === "help" ? "toolbar-button active" : "toolbar-button"} onClick={() => setOverlay((value) => value === "help" ? null : "help")} title="اختصارات لوحة المفاتيح (?)" aria-label="المساعدة">
            <HelpCircle size={18} />
          </button>
          <button type="button" className="toolbar-button" onClick={() => void toggleFullscreen()} title={fullscreen ? "الخروج من ملء الشاشة (F)" : "ملء الشاشة (F)"} aria-label="ملء الشاشة">
            <Expand size={18} />
          </button>
        </div>
        <div className="toolbar-current-title"><BookOpen size={15} /><span>{activeSlide.title}</span></div>
      </div>

      {!ready ? <div className="loading-indicator">QALAMOON COMPASS <span /></div> : null}

      {overlay === "overview" ? (
        <div className="overlay-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOverlay(); }}>
          <section className="overview-panel" role="dialog" aria-modal="true" aria-labelledby="overview-title">
            <header className="overlay-header"><div><span className="overlay-kicker">PRESENTATION INDEX</span><h2 id="overview-title">فهرس الشرائح</h2></div><button type="button" className="overlay-close" onClick={closeOverlay} aria-label="إغلاق"><X size={20} /></button></header>
            <div className="overview-list">
              {slideDeck.map((slide, index) => (
                <button type="button" key={slide.id} className={index === currentIndex ? "overview-item current" : "overview-item"} onClick={() => goToSlide(index)}>
                  <span>{twoDigits(index + 1)}</span><b>{slide.title}</b><i>{index === currentIndex ? "أنت هنا" : "انتقال"}</i>
                </button>
              ))}
            </div>
            <footer className="overlay-footer">اختر شريحة للانتقال إليها مباشرة.</footer>
          </section>
        </div>
      ) : null}

      {overlay === "notes" ? (
        <div className="overlay-backdrop notes-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOverlay(); }}>
          <aside className="notes-panel" role="dialog" aria-modal="true" aria-labelledby="notes-title">
            <header className="overlay-header"><div><span className="overlay-kicker">PRESENTER NOTES · {twoDigits(currentIndex + 1)}</span><h2 id="notes-title">ملاحظات المتحدث</h2></div><button type="button" className="overlay-close" onClick={closeOverlay} aria-label="إغلاق"><X size={20} /></button></header>
            <h3>{activeSlide.title}</h3>
            <p>{activeSlide.notes}</p>
            <div className="notes-tip">هذه الملاحظات تظهر للمقدّم فقط ولا تظهر ضمن محتوى الشريحة.</div>
            <div className="notes-actions"><button type="button" onClick={() => deckRef.current?.prev()}>السابق</button><button type="button" onClick={() => deckRef.current?.next()}>التالي</button></div>
          </aside>
        </div>
      ) : null}

      {overlay === "help" ? (
        <div className="overlay-backdrop help-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeOverlay(); }}>
          <section className="help-panel" role="dialog" aria-modal="true" aria-labelledby="help-title">
            <header className="overlay-header"><div><span className="overlay-kicker">NAVIGATION GUIDE</span><h2 id="help-title">التحكم بالعرض</h2></div><button type="button" className="overlay-close" onClick={closeOverlay} aria-label="إغلاق"><X size={20} /></button></header>
            <div className="shortcut-grid">
              <div><kbd>←</kbd><b>الشريحة التالية</b></div><div><kbd>Space</kbd><b>الشريحة التالية</b></div>
              <div><kbd>→</kbd><b>الشريحة السابقة</b></div><div><kbd>Home / End</kbd><b>الأولى / الأخيرة</b></div>
              <div><kbd>O</kbd><b>فهرس الشرائح</b></div><div><kbd>N</kbd><b>ملاحظات المتحدث</b></div>
              <div><kbd>F</kbd><b>ملء الشاشة</b></div><div><kbd>Esc</kbd><b>إغلاق النافذة</b></div>
            </div>
          </section>
        </div>
      ) : null}

      <span className="sr-only" aria-live="polite">الشريحة {currentIndex + 1} من {slideDeck.length}: {activeSlide.title}</span>
    </main>
  );
}
