import { CONTACT_CHANNELS, STUDIO_INFO, type PageRoute } from '../data/atelierData';

interface FooterProps {
  onNavigate: (route: PageRoute, exhibitionId?: string) => void;
}

const CURRENT_YEAR = new Date().getFullYear();

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="brand-mark">
              <span className="brand-mark-zh">{STUDIO_INFO.nameZh}</span>
              <span className="brand-mark-en">{STUDIO_INFO.nameEn}</span>
            </div>
            <p>{STUDIO_INFO.tagline}。以安靜的策展與個別指導，陪伴成人學員在古典寫實與日常媒材之間建立自己的觀看節奏。</p>
          </div>

          <div className="footer-col">
            <span className="en-kicker">INDEX</span>
            <div className="footer-links">
              <button type="button" className="footer-link" onClick={() => onNavigate('home')}>
                首頁 Home
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigate('exhibitions')}>
                展廳與畫作 Exhibitions
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigate('students')}>
                學員作品 Student Works
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigate('atelier')}>
                關於工作室 Atelier
              </button>
              <button type="button" className="footer-link" onClick={() => onNavigate('contact')}>
                聯繫洽詢 Contact
              </button>
            </div>
          </div>

          <div className="footer-col">
            <span className="en-kicker">CONNECT</span>
            <div className="footer-links">
              {CONTACT_CHANNELS.map((ch) => (
                <a
                  key={ch.id}
                  href={ch.href}
                  target={ch.id === 'email' ? undefined : '_blank'}
                  rel={ch.id === 'email' ? undefined : 'noreferrer'}
                  className="footer-link"
                >
                  {ch.labelZh}：{ch.handle}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {CURRENT_YEAR} {STUDIO_INFO.nameZh} {STUDIO_INFO.nameEn}. All rights reserved.</span>
          <span>示範品牌原型：品牌文字、展覽與聯絡資料集中於 src/data/atelierData.ts，可隨時替換為實際內容。</span>
        </div>
      </div>
    </footer>
  );
}
