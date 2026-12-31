import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { STUDIO_INFO, type PageRoute } from '../data/atelierData';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, exhibitionId?: string) => void;
}

const NAV_ITEMS: { route: PageRoute; zh: string; en: string }[] = [
  { route: 'home', zh: '首頁', en: 'HOME' },
  { route: 'exhibitions', zh: '展廳與畫作', en: 'EXHIBITIONS' },
  { route: 'students', zh: '學員作品', en: 'STUDENTS' },
  { route: 'atelier', zh: '關於工作室', en: 'ATELIER' },
  { route: 'contact', zh: '聯繫洽詢', en: 'CONTACT' },
];

export function Header({ activeRoute, onNavigate }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const handleSelect = (route: PageRoute) => {
    setDrawerOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <button
            id="brand-home-link"
            type="button"
            className="brand-mark"
            onClick={() => handleSelect('home')}
            aria-label="回到三木目畫室首頁"
          >
            <span className="brand-mark-zh">{STUDIO_INFO.nameZh}</span>
            <span className="brand-mark-en">{STUDIO_INFO.nameEn}</span>
          </button>

          <nav className="nav-desktop" aria-label="主導覽列">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.route}
                id={`nav-${item.route}`}
                type="button"
                className={`nav-link ${activeRoute === item.route ? 'is-active' : ''}`}
                aria-current={activeRoute === item.route ? 'page' : undefined}
                onClick={() => handleSelect(item.route)}
              >
                <span className="nav-link-zh">{item.zh}</span>
                <span className="nav-link-en">{item.en}</span>
              </button>
            ))}
          </nav>

          <button
            id="nav-mobile-toggle"
            type="button"
            className="nav-mobile-toggle"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {drawerOpen && (
        <nav className="nav-mobile-drawer" aria-label="行動版導覽列">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.route}
              id={`nav-mobile-${item.route}`}
              type="button"
              className={`nav-mobile-item ${activeRoute === item.route ? 'is-active' : ''}`}
              onClick={() => handleSelect(item.route)}
            >
              <span className="nav-link-zh" style={{ fontSize: '1.15rem' }}>
                {item.zh}
              </span>
              <span className="en-label">{item.en}</span>
            </button>
          ))}
        </nav>
      )}
    </>
  );
}
