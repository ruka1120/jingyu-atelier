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
            依季度策展與研究主題收錄成人學員的完成作品。點擊任一幅畫作即可開啟全螢幕燈箱，細看筆觸、閱讀學員創作自述與老師札記。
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

              {isSingleWithDetail ? (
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
