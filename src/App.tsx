import { useState, useEffect } from 'react';
import {
  ARTWORKS,
  STUDIO_PILLARS,
  TEACHER_PROFILE,
  type Artwork,
  type PageRoute,
} from './data/atelierData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { HomeView } from './views/HomeView';
import { ExhibitionsView } from './views/ExhibitionsView';
import { StudentsView } from './views/StudentsView';
import { AtelierView } from './views/AtelierView';
import { ContactView } from './views/ContactView';

interface LightboxState {
  artwork: Artwork;
  collection: Artwork[];
}

function getInitialRoute(): PageRoute {
  const hash = window.location.hash.replace('#', '');
  if (
    hash === 'exhibitions' ||
    hash === 'students' ||
    hash === 'atelier' ||
    hash === 'contact'
  ) {
    return hash;
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(getInitialRoute);
  const [selectedExhibitionId, setSelectedExhibitionId] = useState<string>('all');
  const [selectedStudentGroupId, setSelectedStudentGroupId] = useState<string>('all');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getInitialRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const urls = [
      ...ARTWORKS.map((w) => w.image),
      ...ARTWORKS.flatMap((w) => (w.detailPlate ? [w.detailPlate.image] : [])),
      ...STUDIO_PILLARS.map((p) => p.image),
      TEACHER_PROFILE.portraitImage,
    ];
    for (const src of new Set(urls)) {
      const img = new Image();
      img.src = src;
    }
  }, []);

  const handleNavigate = (nextRoute: PageRoute, targetId?: string) => {
    setRoute(nextRoute);
    if (nextRoute === 'exhibitions') {
      setSelectedExhibitionId(targetId ?? 'all');
    } else if (nextRoute === 'students') {
      setSelectedStudentGroupId(targetId ?? 'all');
    }
    window.location.hash = nextRoute === 'home' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenArtwork = (artwork: Artwork, collection: Artwork[] = ARTWORKS) => {
    setLightbox({ artwork, collection });
  };

  return (
    <>
      <Header activeRoute={route} onNavigate={handleNavigate} />

      {route === 'home' && (
        <HomeView onNavigate={handleNavigate} onOpenArtwork={handleOpenArtwork} />
      )}

      {route === 'exhibitions' && (
        <ExhibitionsView
          selectedExhibitionId={selectedExhibitionId}
          onSelectExhibition={setSelectedExhibitionId}
          onOpenArtwork={handleOpenArtwork}
        />
      )}

      {route === 'students' && (
        <StudentsView
          selectedGroupId={selectedStudentGroupId}
          onSelectGroup={setSelectedStudentGroupId}
          onNavigate={handleNavigate}
          onOpenArtwork={handleOpenArtwork}
        />
      )}

      {route === 'atelier' && <AtelierView onNavigate={handleNavigate} />}

      {route === 'contact' && <ContactView />}

      <Footer onNavigate={handleNavigate} />

      {lightbox && (
        <ArtworkLightbox
          artwork={lightbox.artwork}
          collection={lightbox.collection}
          onClose={() => setLightbox(null)}
          onSelect={(nextArtwork) =>
            setLightbox((prev) => (prev ? { ...prev, artwork: nextArtwork } : null))
          }
        />
      )}
    </>
  );
}

export default App;
