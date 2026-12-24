import { Maximize2 } from 'lucide-react';
import type { Artwork } from '../data/atelierData';

interface ArtworkCardProps {
  artwork: Artwork;
  onOpen: (artwork: Artwork) => void;
  showMediumLine?: boolean;
}

export function ArtworkCard({ artwork, onOpen, showMediumLine = true }: ArtworkCardProps) {
  return (
    <button
      id={`artwork-card-${artwork.id}`}
      type="button"
      className="artwork-card"
      onClick={() => onOpen(artwork)}
      aria-label={`檢視作品《${artwork.title}》與創作自述`}
    >
      <div className="artwork-mat">
        <div className="artwork-frame">
          <img
            src={artwork.image}
            alt={`${artwork.title} — ${artwork.medium}`}
          />
          <span className="artwork-overlay-hint" aria-hidden="true">
            <Maximize2 size={12} strokeWidth={1.6} />
            賞析自述
          </span>
        </div>
      </div>

      <div className="artwork-caption">
        <div className="artwork-caption-top">
          <h3 className="artwork-title">{artwork.title}</h3>
          <span className="artwork-year">{artwork.year}</span>
        </div>
        {showMediumLine && <span className="artwork-meta">{artwork.medium.split('（')[0]} · {artwork.dimensions}</span>}
        <span className="artwork-artist">
          {artwork.isAnonymous ? `${artwork.studentName}（${artwork.studentContext}）` : `${artwork.studentName}｜${artwork.studentContext}`}
        </span>
      </div>
    </button>
  );
}
