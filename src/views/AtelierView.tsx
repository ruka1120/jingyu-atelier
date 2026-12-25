import { ArrowRight } from 'lucide-react';
import {
  STUDIO_INFO,
  STUDIO_PILLARS,
  TEACHER_PROFILE,
  type PageRoute,
} from '../data/atelierData';

interface AtelierViewProps {
  onNavigate: (route: PageRoute, exhibitionId?: string) => void;
}

export function AtelierView({ onNavigate }: AtelierViewProps) {
  return (
    <main>
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container page-hero-inner reveal">
          <span className="en-kicker">ABOUT THE ATELIER</span>
          <h1 className="heading-xl">關於老師與工作室</h1>
          <p className="body-lead" style={{ margin: 0 }}>
            一間保留自然光、木桌與安靜節奏的成人畫室。我們不追求速成，只在每週固定的幾個小時裡，陪你把目光放回眼前真實的世界。
          </p>
        </div>
      </section>

      {/* Teacher Profile Spread */}
      <section className="section-block">
        <div className="container atelier-profile-grid">
          <div className="reveal">
            <div className="atelier-feature-image">
              <img
                src={TEACHER_PROFILE.portraitImage}
                alt={TEACHER_PROFILE.portraitCaption}
              />
            </div>
            <p className="atelier-feature-caption">{TEACHER_PROFILE.portraitCaption}</p>
          </div>

          <div className="atelier-bio reveal-d1">
            <div>
              <span className="en-kicker">{TEACHER_PROFILE.role}</span>
              <h2 className="heading-lg" style={{ marginTop: '0.4rem' }}>
                {TEACHER_PROFILE.name}{' '}
                <span
                  style={{
                    fontFamily: 'var(--font-serif-en)',
                    fontWeight: 400,
                    fontSize: '1.35rem',
                    color: 'var(--ink-muted)',
                    letterSpacing: '0.08em',
                  }}
                >
                  {TEACHER_PROFILE.englishName}
                </span>
              </h2>
            </div>

            {TEACHER_PROFILE.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <div className="atelier-cv-section">
              <span className="en-kicker">EDUCATION &amp; TEACHING｜學經歷</span>
              <ul className="atelier-edu-list">
                {TEACHER_PROFILE.education.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            <div className="atelier-cv-section">
              <span className="en-kicker">EXHIBITIONS｜展覽經歷</span>
              <div className="atelier-timeline">
                {TEACHER_PROFILE.exhibitions.map((item, idx) => (
                  <div key={`${item.year}-${idx}`} className="timeline-row">
                    <span className="timeline-year">{item.year}</span>
                    <span className="body-sm">{item.event}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars with Detail Plates */}
      <section className="section-block hairline-top" style={{ backgroundColor: 'var(--bg-surface)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-header-left">
              <span className="en-kicker">TEACHING APPROACH</span>
              <h2 className="heading-lg">我們如何陪伴成人學習繪畫</h2>
            </div>
          </div>

          <div className="pillars-grid">
            {STUDIO_PILLARS.map((pillar) => (
              <article key={pillar.id} className="pillar-item">
                <div className="pillar-thumb">
                  <div className="pillar-thumb-inner">
                    <img src={pillar.image} alt={pillar.alt} />
                  </div>
                </div>
                <span className="en-kicker" style={{ fontSize: '0.72rem' }}>
                  {pillar.kicker}
                </span>
                <h3 className="heading-md">{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Quiet Call to Contact */}
      <section className="invite-band" style={{ backgroundColor: 'var(--bg-paper)' }}>
        <div className="container invite-inner">
          <div className="invite-copy">
            <span className="en-kicker">VISIT &amp; CONNECT</span>
            <h2 className="heading-lg">歡迎預約參觀工作室</h2>
            <p className="body-lead" style={{ margin: 0 }}>
              {STUDIO_INFO.enrollmentInvite}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', alignItems: 'center' }}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate('contact')}
            >
              <span>聯繫洽詢</span>
              <ArrowRight size={16} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => onNavigate('exhibitions')}
            >
              <span>先看看學員畫作</span>
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
