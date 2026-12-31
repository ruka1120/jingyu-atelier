import { ArrowRight } from 'lucide-react';
import {
  ARTWORKS,
  EXHIBITIONS,
  STUDIO_INFO,
  type Artwork,
  type PageRoute,
} from '../data/atelierData';
import { ArtworkCard } from '../components/ArtworkCard';

interface StudentsViewProps {
  selectedGroupId: string;
  onSelectGroup: (id: string) => void;
  onNavigate: (route: PageRoute, exhibitionId?: string) => void;
  onOpenArtwork: (artwork: Artwork, collection: Artwork[]) => void;
}

export function StudentsView({
  selectedGroupId,
  onSelectGroup,
  onNavigate,
  onOpenArtwork,
}: StudentsViewProps) {
  const studentShowcases = EXHIBITIONS.filter((ex) => ex.category === 'student');
  const studentIds = new Set(studentShowcases.map((ex) => ex.id));
  const allStudentWorks = ARTWORKS.filter((w) => studentIds.has(w.exhibitionId));

  const visibleShowcases =
    selectedGroupId === 'all'
      ? studentShowcases
      : studentShowcases.filter((ex) => ex.id === selectedGroupId);

  const visibleCollection =
    selectedGroupId === 'all'
      ? allStudentWorks
      : allStudentWorks.filter((w) => w.exhibitionId === selectedGroupId);

  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner reveal">
          <span className="en-kicker">STUDENT WORKS · ATELIER ARCHIVE</span>
          <h1 className="heading-xl">學員作品專區</h1>
          <p className="body-lead" style={{ margin: 0 }}>
            收錄三木目畫室成人學員在不同學習階段完成的繪畫作品——從炭筆結構練習、古典寫實油畫到水彩與粉彩日常觀察。點擊任一幅作品即可開啟全螢幕燈箱，閱讀學員創作自述與老師札記。
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="container">
        <div className="filter-tabs-bar" role="tablist" aria-label="篩選學員作品分類">
          <button
            id="filter-student-all"
            type="button"
            role="tab"
            aria-selected={selectedGroupId === 'all'}
            className={`filter-tab ${selectedGroupId === 'all' ? 'is-active' : ''}`}
            onClick={() => onSelectGroup('all')}
          >
            <span>全部學員作品</span>
            <span className="filter-tab-count">({allStudentWorks.length})</span>
          </button>

          {studentShowcases.map((showcase) => {
            const count = allStudentWorks.filter((w) => w.exhibitionId === showcase.id).length;
            const isActive = selectedGroupId === showcase.id;
            return (
              <button
                key={showcase.id}
                id={`filter-student-${showcase.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`filter-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectGroup(showcase.id)}
              >
                <span>{showcase.title}</span>
                <span className="filter-tab-count">({count})</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Student Showcase Chapters */}
      <div className="container">
        {visibleShowcases.map((showcase) => {
          const chapterWorks = allStudentWorks.filter((w) => w.exhibitionId === showcase.id);
          const isSingleWithDetail =
            chapterWorks.length === 1 && Boolean(chapterWorks[0].detailPlate);

          return (
            <section
              key={showcase.id}
              id={`student-chapter-${showcase.id}`}
              className="exhibition-chapter reveal"
            >
              <div className="exhibition-chapter-head">
                <div className="chapter-title-stack">
                  <span className="en-kicker">
                    {showcase.termCode} · {showcase.periodEn}
                  </span>
                  <h2 className="heading-lg">
                    {showcase.periodZh}｜{showcase.title}
                  </h2>
                  <span className="en-label">{showcase.englishTitle}</span>
                  <span className="artwork-meta" style={{ marginTop: '0.25rem' }}>
                    {showcase.mediumSummary}
                  </span>
                </div>

                <div className="chapter-curatorial">
                  <span className="en-kicker" style={{ fontSize: '0.7rem' }}>
                    TEACHING NOTE｜單元說明
                  </span>
                  <p>{showcase.curatorialStatement}</p>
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

      {/* Quiet Invitation to Join */}
      <section className="invite-band">
        <div className="container invite-inner">
          <div className="invite-copy">
            <span className="en-kicker">JOIN THE ATELIER</span>
            <h2 className="heading-lg">從一筆觀察開始，慢慢畫出自己的作品</h2>
            <p className="body-lead" style={{ margin: 0 }}>
              {STUDIO_INFO.enrollmentInvite}
            </p>
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => onNavigate('contact')}
          >
            <span>聯繫洽詢招生</span>
            <ArrowRight size={16} strokeWidth={1.6} />
          </button>
        </div>
      </section>
    </main>
  );
}
