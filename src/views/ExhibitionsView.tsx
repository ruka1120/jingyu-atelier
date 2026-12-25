import { Calendar, Clock, MapPin, Users } from 'lucide-react';
import { ARTWORKS, EXHIBITIONS, type Artwork } from '../data/atelierData';
import { ArtworkCard } from '../components/ArtworkCard';

interface ExhibitionsViewProps {
  selectedExhibitionId: string;
  onSelectExhibition: (id: string) => void;
  onOpenArtwork: (artwork: Artwork, collection: Artwork[]) => void;
}

export function ExhibitionsView({
  selectedExhibitionId,
  onSelectExhibition,
  onOpenArtwork,
}: ExhibitionsViewProps) {
  const visibleExhibitions =
    selectedExhibitionId === 'all'
      ? EXHIBITIONS
      : EXHIBITIONS.filter((ex) => ex.id === selectedExhibitionId);

  const visibleCollection =
    selectedExhibitionId === 'all'
      ? ARTWORKS
      : ARTWORKS.filter((w) => w.exhibitionId === selectedExhibitionId);

  return (
    <main>
      {/* Page Title */}
      <section className="page-hero">
        <div className="container page-hero-inner reveal">
          <span className="en-kicker">EXHIBITIONS &amp; ARCHIVE</span>
          <h1 className="heading-xl">主題展廳與學員畫作</h1>
          <p className="body-lead" style={{ margin: 0 }}>
            依季度策展與研究主題收錄展出作品。點擊任一幅畫作即可開啟全螢幕燈箱，細看筆觸與閱讀完整創作自述。
          </p>
        </div>
      </section>

      {/* Term Filter Tabs */}
      <div className="container">
        <div className="filter-tabs-bar" role="tablist" aria-label="篩選主題策展期別">
          <button
            id="filter-exhibition-all"
            type="button"
            role="tab"
            aria-selected={selectedExhibitionId === 'all'}
            className={`filter-tab ${selectedExhibitionId === 'all' ? 'is-active' : ''}`}
            onClick={() => onSelectExhibition('all')}
          >
            <span>全部展廳</span>
            <span className="filter-tab-count">({ARTWORKS.length})</span>
          </button>

          {EXHIBITIONS.map((ex) => {
            const count = ARTWORKS.filter((w) => w.exhibitionId === ex.id).length;
            const isActive = selectedExhibitionId === ex.id;
            return (
              <button
                key={ex.id}
                id={`filter-exhibition-${ex.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectExhibition(ex.id)}
              >
                <span>{ex.periodZh}・{ex.title}</span>
                <span className="filter-tab-count">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Exhibition Chapters */}
      <div className="container">
        {visibleExhibitions.map((exhibition) => {
          const chapterWorks = ARTWORKS.filter((w) => w.exhibitionId === exhibition.id);
          const isSingleWithDetail =
            chapterWorks.length === 1 && Boolean(chapterWorks[0].detailPlate);

          return (
            <section
              key={exhibition.id}
              id={`chapter-${exhibition.id}`}
              className="exhibition-chapter reveal"
            >
              <div className="exhibition-chapter-head">
                <div className="chapter-title-stack">
                  <span className="en-kicker">
                    {exhibition.termCode} · {exhibition.periodEn}
                  </span>
                  <h2 className="heading-lg">
                    {exhibition.periodZh}｜{exhibition.title}
                  </h2>
                  <span className="en-label">{exhibition.englishTitle}</span>
                  <span className="artwork-meta" style={{ marginTop: '0.25rem' }}>
                    {exhibition.mediumSummary}
                  </span>
                </div>

                <div className="chapter-curatorial">
                  <span className="en-kicker" style={{ fontSize: '0.7rem' }}>
                    CURATORIAL STATEMENT｜策展導言
                  </span>
                  <p>{exhibition.curatorialStatement}</p>
                </div>
              </div>

              {/* Real Exhibition Venue / Schedule Strip */}
              {exhibition.meta && (
                <div className="exhibition-meta-strip">
                  <div className="meta-strip-grid">
                    <div className="meta-strip-item">
                      <Calendar size={14} strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <span className="meta-strip-label">展期 DATES</span>
                        <span className="meta-strip-val">{exhibition.meta.dates}</span>
                      </div>
                    </div>

                    <div className="meta-strip-item">
                      <MapPin size={14} strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <span className="meta-strip-label">地點 VENUE</span>
                        <span className="meta-strip-val">
                          {exhibition.meta.venue}｜{exhibition.meta.address}
                        </span>
                      </div>
                    </div>

                    <div className="meta-strip-item">
                      <Clock size={14} strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <span className="meta-strip-label">開放時間 HOURS</span>
                        <span className="meta-strip-val">{exhibition.meta.hours}</span>
                      </div>
                    </div>

                    <div className="meta-strip-item">
                      <Users size={14} strokeWidth={1.6} aria-hidden="true" />
                      <div>
                        <span className="meta-strip-label">參展 ARTISTS</span>
                        <span className="meta-strip-val">{exhibition.meta.artists}</span>
                      </div>
                    </div>
                  </div>
                  {exhibition.meta.note && (
                    <p className="meta-strip-note">{exhibition.meta.note}</p>
                  )}
                </div>
              )}

              {/* Grouped by Series if exhibition has curated sub-series */}
              {exhibition.series && exhibition.series.length > 0 ? (
                <div className="exhibition-series-list">
                  {exhibition.series.map((series, sIdx) => {
                    const seriesWorks = chapterWorks.filter((w) => w.seriesId === series.id);
                    if (seriesWorks.length === 0) return null;

                    return (
                      <div key={series.id} className="exhibition-series-group">
                        <div className="exhibition-series-head">
                          <div className="series-title-group">
                            <span className="en-kicker" style={{ fontSize: '0.72rem' }}>
                              SERIES 0{sIdx + 1} · {series.englishTitle}
                            </span>
                            <h3 className="heading-md">{series.title}</h3>
                          </div>
                          <p className="series-desc">{series.description}</p>
                        </div>

                        <div className="chapter-works-grid">
                          {seriesWorks.map((artwork) => (
                            <div
                              key={artwork.id}
                              className={
                                artwork.aspect === 'panoramic' ? 'artwork-grid-panoramic' : ''
                              }
                            >
                              <ArtworkCard
                                artwork={artwork}
                                onOpen={(selected) =>
                                  onOpenArtwork(selected, visibleCollection)
                                }
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : isSingleWithDetail ? (
                <div className="chapter-study-layout">
                  <ArtworkCard
                    artwork={chapterWorks[0]}
                    onOpen={(selected) => onOpenArtwork(selected, visibleCollection)}
                  />

                  {chapterWorks[0].detailPlate && (
                    <div className="study-detail-panel">
                      <span className="en-kicker">DETAIL PLATE｜局部筆觸研究</span>
                      <div className="study-detail-mat">
                        <img
                          src={chapterWorks[0].detailPlate.image}
                          alt={chapterWorks[0].detailPlate.caption}
                        />
                      </div>
                      <div className="study-detail-note">
                        <span className="artwork-title" style={{ fontSize: '0.96rem' }}>
                          {chapterWorks[0].detailPlate.caption}
                        </span>
                        <p className="body-sm" style={{ margin: 0 }}>
                          {chapterWorks[0].detailPlate.note}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className={`chapter-works-grid ${
                    chapterWorks.length === 2 ? 'is-two-col' : ''
                  }`}
                >
                  {chapterWorks.map((artwork) => (
                    <ArtworkCard
                      key={artwork.id}
                      artwork={artwork}
                      onOpen={(selected) => onOpenArtwork(selected, visibleCollection)}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </main>
  );
}
