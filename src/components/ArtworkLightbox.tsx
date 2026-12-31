import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { EXHIBITIONS, TEACHER_PROFILE, type Artwork } from '../data/atelierData';

interface ArtworkLightboxProps {
  artwork: Artwork;
  collection: Artwork[];
  onClose: () => void;
  onSelect: (artwork: Artwork) => void;
}

export function ArtworkLightbox({
  artwork,
  collection,
  onClose,
  onSelect,
}: ArtworkLightboxProps) {
  const currentIndex = collection.findIndex((item) => item.id === artwork.id);
  const exhibition = EXHIBITIONS.find((ex) => ex.id === artwork.exhibitionId);
  const series = exhibition?.series?.find((s) => s.id === artwork.seriesId);

  const goPrev = () => {
    const prevIndex = (currentIndex - 1 + collection.length) % collection.length;
    onSelect(collection[prevIndex]);
  };

  const goNext = () => {
    const nextIndex = (currentIndex + 1) % collection.length;
    onSelect(collection[nextIndex]);
  };

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const formattedIndex = String(currentIndex + 1).padStart(2, '0');
  const formattedTotal = String(collection.length).padStart(2, '0');
  const paragraphs = artwork.statement ? artwork.statement.split('\n').filter(Boolean) : [];

  return (
    <div
      id="artwork-lightbox"
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-artwork-title"
      onClick={onClose}
    >
      <button
        id="lightbox-close-btn"
        type="button"
        className="lightbox-close"
        onClick={onClose}
        aria-label="關閉作品燈箱"
      >
        <span>CLOSE</span>
        <X size={20} strokeWidth={1.5} />
      </button>

      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-stage">
          <img src={artwork.image} alt={`${artwork.title}（高畫質賞析）`} />
        </div>

        <aside className="lightbox-sheet">
          <div className="lightbox-sheet-top">
            {exhibition && (
              <span className="en-kicker">
                {exhibition.title}
                {series ? ` · ${series.title}` : ` · ${exhibition.periodEn}`}
              </span>
            )}

            <div className="lightbox-title-group">
              <h2 id="lightbox-artwork-title" className="lightbox-title">
                {artwork.title}
              </h2>
              {artwork.subtitleZh && (
                <span className="artwork-meta" style={{ fontSize: '0.9rem' }}>
                  {artwork.subtitleZh}
                </span>
              )}
              <span className="lightbox-subtitle">{artwork.englishTitle}</span>
            </div>

            <div className="lightbox-specs">
              <span className="lightbox-spec-label">創作者</span>
              <span className="lightbox-spec-value">
                {artwork.studentName}（{artwork.studentContext}）
              </span>
              {artwork.medium && (
                <>
                  <span className="lightbox-spec-label">媒材</span>
                  <span className="lightbox-spec-value">{artwork.medium}</span>
                </>
              )}
              {artwork.dimensions && (
                <>
                  <span className="lightbox-spec-label">尺寸</span>
                  <span className="lightbox-spec-value">{artwork.dimensions}</span>
                </>
              )}
              <span className="lightbox-spec-label">年份</span>
              <span className="lightbox-spec-value">{artwork.year}</span>
            </div>

            {paragraphs.length > 0 && (
              <div className="lightbox-statement">
                <span className="en-kicker">ARTIST STATEMENT｜創作自述</span>
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            )}

            {artwork.teacherNote && (
              <div className="lightbox-teacher-note">
                <span className="en-kicker" style={{ fontSize: '0.7rem' }}>
                  CURATOR&apos;S NOTE｜{TEACHER_PROFILE.name}老師札記
                </span>
                <p>{artwork.teacherNote}</p>
              </div>
            )}
          </div>

          <div className="lightbox-nav">
            <button
              id="lightbox-prev-btn"
              type="button"
              className="lightbox-nav-btn"
              onClick={goPrev}
              aria-label="上一幅作品"
            >
              <ChevronLeft size={18} strokeWidth={1.5} />
              <span>上一幅</span>
            </button>

            <span className="lightbox-counter">
              {formattedIndex} / {formattedTotal}
            </span>

            <button
              id="lightbox-next-btn"
              type="button"
              className="lightbox-nav-btn"
              onClick={goNext}
              aria-label="下一幅作品"
            >
              <span>下一幅</span>
              <ChevronRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
