import { ArrowRight } from 'lucide-react';
import {
  ARTWORKS,
  EXHIBITIONS,
  STUDIO_INFO,
  type Artwork,
  type PageRoute,
} from '../data/atelierData';
import { ArtworkCard } from '../components/ArtworkCard';

interface HomeViewProps {
  onNavigate: (route: PageRoute, exhibitionId?: string) => void;
  onOpenArtwork: (artwork: Artwork, collection: Artwork[]) => void;
}

export function HomeView({ onNavigate, onOpenArtwork }: HomeViewProps) {
  const heroArtwork = ARTWORKS[0];
  const selectedWorks = ARTWORKS.filter((item) => item.featuredOnHome);

  return (
    <main>
      {/* Editorial Monograph Hero */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy reveal">
            <span className="en-kicker">{STUDIO_INFO.heroKicker}</span>
            <h1 className="heading-xl">
              {STUDIO_INFO.heroHeadlineLine1}
              <br />
              {STUDIO_INFO.heroHeadlineLine2}
            </h1>
            <div className="hero-divider" aria-hidden="true" />
            <p className="body-lead hero-description">{STUDIO_INFO.heroDescription}</p>
            <div className="hero-actions">
              <button
                id="hero-explore-btn"
                type="button"
                className="btn-primary"
                onClick={() => onNavigate('exhibitions')}
              >
                <span>瀏覽當期展廳</span>
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
              <button
                id="hero-contact-btn"
                type="button"
                className="btn-ghost"
                onClick={() => onNavigate('contact')}
              >
                <span>聯繫洽詢招生</span>
                <ArrowRight size={15} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          <div className="hero-visual reveal-d1">
            <button
              id="hero-featured-artwork"
              type="button"
              className="artwork-card"
              onClick={() => onOpenArtwork(heroArtwork, ARTWORKS)}
              aria-label={`檢視精選作品《${heroArtwork.title}》`}
            >
              <div className="artwork-mat">
                <div className="artwork-frame">
                  <img
                    src={heroArtwork.image}
                    alt={`${heroArtwork.title} — ${heroArtwork.medium}`}
                  />
                </div>
              </div>
              <div className="hero-plate-note">
                <span>
                  當期精選｜《{heroArtwork.title}》· {heroArtwork.studentName}
                </span>
                <span className="en-label" style={{ fontSize: '0.72rem' }}>
                  AFTER THE JOURNEY · 2026
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Curatorial Quote Band */}
      <section className="quote-band" aria-label="教學理念摘句">
        <div className="quote-inner reveal-d1">
          <p className="quote-text">{STUDIO_INFO.quote}</p>
          <span className="quote-attribution">{STUDIO_INFO.quoteAuthor}</span>
        </div>
      </section>

      {/* Featured Exhibitions Index */}
      <section className="section-block">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="en-kicker">CURATED EXHIBITIONS</span>
              <h2 className="heading-lg">主題策展與期別紀錄</h2>
            </div>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate('exhibitions')}
            >
              <span>查看全部展廳</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div className="exhibition-index-list">
            {EXHIBITIONS.map((exhibition) => {
              const count = ARTWORKS.filter((w) => w.exhibitionId === exhibition.id).length;
              return (
                <button
                  key={exhibition.id}
                  id={`home-exhibition-${exhibition.id}`}
                  type="button"
                  className="exhibition-index-row"
                  onClick={() => onNavigate('exhibitions', exhibition.id)}
                >
                  <div className="exhibition-index-thumb">
                    <div className="exhibition-index-thumb-inner">
                      <img
                        src={exhibition.coverImage}
                        alt={`${exhibition.title} 策展代表作`}
                      />
                    </div>
                  </div>

                  <div className="exhibition-index-info">
                    <div className="exhibition-index-term">
                      <span className="en-kicker">{exhibition.periodEn}</span>
                      <span className="exhibition-index-count">
                        {exhibition.periodZh} · {count} 件展出
                      </span>
                    </div>
                    <h3 className="heading-md">{exhibition.title}</h3>
                    <p className="exhibition-index-desc">{exhibition.shortDesc}</p>
                    <span className="artwork-meta">{exhibition.mediumSummary}</span>
                  </div>

                  <span className="exhibition-index-arrow">
                    <span>進入展廳</span>
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Selected Student Works Wall */}
      <section className="section-block hairline-top">
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="en-kicker">SELECTED WORKS · AFTER THE JOURNEY</span>
              <h2 className="heading-lg">精選展出作品選輯</h2>
            </div>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate('exhibitions')}
            >
              <span>展開全部 {ARTWORKS.length} 件作品</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>

          <div className="selected-works-grid">
            {selectedWorks.map((artwork, idx) => (
              <div key={artwork.id} className={`selected-slot-${idx}`}>
                <ArtworkCard
                  artwork={artwork}
                  onOpen={(selected) => onOpenArtwork(selected, selectedWorks)}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Enrollment Invitation Band */}
      <section className="invite-band">
        <div className="container invite-inner">
          <div className="invite-copy">
            <span className="en-kicker">ADMISSIONS &amp; INQUIRIES</span>
            <h2 className="heading-lg">成人小班招生與參觀洽詢</h2>
            <p className="body-lead" style={{ margin: 0 }}>
              {STUDIO_INFO.enrollmentInvite}
            </p>
          </div>

          <button
            id="home-invite-contact-btn"
            type="button"
            className="btn-primary"
            onClick={() => onNavigate('contact')}
          >
            <span>前往聯繫方式</span>
            <ArrowRight size={16} strokeWidth={1.6} />
          </button>
        </div>
      </section>
    </main>
  );
}
