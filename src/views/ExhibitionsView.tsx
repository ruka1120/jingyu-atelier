import { useState } from 'react';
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
  const mainExhibitions = EXHIBITIONS.filter((ex) => ex.category === 'exhibition');
  const mainIds = new Set(mainExhibitions.map((ex) => ex.id));
  const mainArtworks = ARTWORKS.filter((w) => mainIds.has(w.exhibitionId));
  const [selectedSeriesId, setSelectedSeriesId] = useState<string>('all');

  const isSingleExhibition = mainExhibitions.length === 1;
  const activeExhibition = isSingleExhibition ? mainExhibitions[0] : undefined;

  const visibleExhibitions =
    isSingleExhibition || selectedExhibitionId === 'all'
      ? mainExhibitions
      : mainExhibitions.filter((ex) => ex.id === selectedExhibitionId);

  const visibleCollection = isSingleExhibition
    ? selectedSeriesId === 'all'
      ? mainArtworks
      : mainArtworks.filter((w) => w.seriesId === selectedSeriesId)
    : selectedExhibitionId === 'all'
      ? mainArtworks
      : mainArtworks.filter((w) => w.exhibitionId === selectedExhibitionId);

  return (
    <main>
      {/* Page Title */}
      <section className="page-hero">
        <div className="container page-hero-inner reveal">
          <span className="en-kicker">EXHIBITIONS &amp; ARCHIVE</span>
          <h1 className="heading-xl">展廳與畫作</h1>
          <p className="body-lead" style={{ margin: 0 }}>
            收錄三木目畫室主持人之主題展覽與代表作品。點擊任一幅畫作即可開啟全螢幕燈箱，細看筆觸與閱讀完整創作自述。
          </p>
        </div>
      </section>

      {/* Filter Tabs: Series filter when single exhibition, Exhibition filter when multiple */}
      <div className="container">
        {isSingleExhibition && activeExhibition?.series && activeExhibition.series.length > 0 ? (
          <div className="filter-tabs-bar" role="tablist" aria-label="篩選展覽作品系列">
            <button
              id="filter-series-all"
              type="button"
              role="tab"
              aria-selected={selectedSeriesId === 'all'}
              className={`filter-tab ${selectedSeriesId === 'all' ? 'is-active' : ''}`}
              onClick={() => setSelectedSeriesId('all')}
            >
              <span>全部系列</span>
              <span className="filter-tab-count">({mainArtworks.length})</span>
            </button>

            {activeExhibition.series.map((series) => {
              const count = mainArtworks.filter((w) => w.seriesId === series.id).length;
              const isActive = selectedSeriesId === series.id;
              return (
                <button
                  key={series.id}
                  id={`filter-series-${series.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedSeriesId(series.id)}
                >
                  <span>{series.title}</span>
                  <span className="filter-tab-count">({count})</span>
                </button>
              );
            })}
          </div>
        ) : (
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
              <span className="filter-tab-count">({mainArtworks.length})</span>
            </button>

            {mainExhibitions.map((ex) => {
              const count = mainArtworks.filter((w) => w.exhibitionId === ex.id).length;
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
        )}
      </div>

      {/* Curated Exhibition Chapters */}
      <div className="container">
        {visibleExhibitions.map((exhibition) => {
          const chapterWorks = mainArtworks.filter((w) => w.exhibitionId === exhibition.id);
          const visibleSeries = exhibition.series
            ? selectedSeriesId === 'all' || !isSingleExhibition
              ? exhibition.series
              : exhibition.series.filter((s) => s.id === selectedSeriesId)
            : [];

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

              {visibleSeries.length > 0 ? (
                <div className="exhibition-series-list">
                  {visibleSeries.map((series) => {
                    const originalIndex =
                      exhibition.series?.findIndex((s) => s.id === series.id) ?? 0;
                    const seriesWorks = chapterWorks.filter((w) => w.seriesId === series.id);
                    if (seriesWorks.length === 0) return null;

                    return (
                      <div key={series.id} className="exhibition-series-group">
                        <div className="exhibition-series-head">
                          <div className="series-title-group">
                            <span className="en-kicker" style={{ fontSize: '0.72rem' }}>
                              SERIES 0{originalIndex + 1} · {series.englishTitle}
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
