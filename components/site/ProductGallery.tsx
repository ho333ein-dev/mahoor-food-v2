'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Expand, X } from 'lucide-react';

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const safe = images.length ? images : ['/assets/images/atmosphere/hero_desktop_v2.webp'];
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState(false);
  return (
    <div className="gallery">
      <div className="gallery-main">
        <button type="button" className="gallery-zoom" onClick={() => setZoom(true)} aria-label={`${name} — enlarge`}>
          <Image src={safe[active]} alt={`${name} — view ${active + 1}`} fill sizes="(max-width: 1040px) 100vw, 50vw" priority quality={88} />
        </button>
        <span className="gallery-expand"><Expand size={13} /></span>
        {safe.length > 1 && <span className="gallery-index">{String(active + 1).padStart(2, '0')} / {String(safe.length).padStart(2, '0')}</span>}
      </div>
      {safe.length > 1 && (
        <div className="gallery-thumbs">
          {safe.map((src, i) => (
            <button type="button" key={src + i} className={`gallery-thumb${i === active ? ' is-active' : ''}`} onClick={() => setActive(i)} aria-label={`${name} — view ${i + 1}`}>
              <Image src={src} alt={`${name} thumbnail ${i + 1}`} width={168} height={210} />
            </button>
          ))}
        </div>
      )}
      {zoom && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={name} onClick={() => setZoom(false)}>
          <button type="button" className="gallery-lightbox-close" onClick={() => setZoom(false)} aria-label="Close"><X size={22} /></button>
          <div className="gallery-lightbox-img" onClick={(e) => e.stopPropagation()}>
            <Image src={safe[active]} alt={`${name} — view ${active + 1}`} fill sizes="90vw" quality={92} />
          </div>
          {safe.length > 1 && (
            <div className="gallery-lightbox-thumbs" onClick={(e) => e.stopPropagation()}>
              {safe.map((src, i) => (
                <button type="button" key={src + i} className={`gallery-thumb${i === active ? ' is-active' : ''}`} onClick={() => setActive(i)} aria-label={`View ${i + 1}`}>
                  <Image src={src} alt="" width={140} height={175} />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
