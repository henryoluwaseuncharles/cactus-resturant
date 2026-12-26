import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import { BUSINESS } from '../data/business.js';
import { img, publicImg } from '../data/menu.js';

const PHOTOS = [
  ...[2, 3, 4, 5, 6].map((n) => ({
    src: publicImg(`cactus-${n}`),
    category: 'Public Cactus Photos',
    label: `Cactus Restaurant — public listing photo ${n - 1}`,
    credit: 'Visit Lagos City listing',
    concept: false,
  })),
  { src: img('terrace'), category: 'Concept Images', label: 'Waterfront terrace (concept crop)', credit: 'Supplied design mockup', concept: true },
  { src: img('waterfront'), category: 'Concept Images', label: 'Waterfront at dusk (concept crop)', credit: 'Supplied design mockup', concept: true },
  { src: img('table'), category: 'Concept Images', label: 'Table setting (concept crop)', credit: 'Supplied design mockup', concept: true },
  { src: img('grilled-chicken'), category: 'Food (illustrative)', label: 'Grilled chicken (sample)', credit: 'Supplied design mockup', concept: true },
  { src: img('jollof-rice'), category: 'Food (illustrative)', label: 'Jollof rice (sample)', credit: 'Supplied design mockup', concept: true },
  { src: img('chocolate-cake'), category: 'Food (illustrative)', label: 'Chocolate cake (sample)', credit: 'Supplied design mockup', concept: true },
  { src: img('fresh-pastries'), category: 'Food (illustrative)', label: 'Fresh pastries (sample)', credit: 'Supplied design mockup', concept: true },
];
const FILTERS = ['All', 'Public Cactus Photos', 'Concept Images', 'Food (illustrative)', 'Family Facilities'];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [index, setIndex] = useState(null);
  const shown = PHOTOS.filter((p) => filter === 'All' || p.category === filter);
  const step = (d) => setIndex((index + d + shown.length) % shown.length);
  return (
    <div className="page">
      <p className="eyebrow">GALLERY</p>
      <h1>A Look Around</h1>
      <p className="notice">
        <strong>Public photographs &amp; concept images.</strong> The “Public Cactus Photos” set is sourced from
        {' '}the <a href="https://www.visitlagoscity.com/place/cactus-restaurant-2/" target="_blank" rel="noreferrer">Visit Lagos City listing</a>{' '}
        and is included for this unofficial pitch with attribution; obtain the restaurant&apos;s permission before publication.
        Other images are illustrative crops from the supplied design mockup, not photographs of Cactus.
      </p>
      <div className="toolbar"><div role="group" aria-label="Filter photos">
        {FILTERS.map((f) => <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => { setFilter(f); setIndex(null); }}>{f}</button>)}
      </div></div>
      {shown.length === 0 && <p role="status" className="notice">Approved photographs of the children&apos;s play area and family facilities are still needed.</p>}
      <ul className="grid">
        {shown.map((p, i) => (
          <li key={p.src}>
            <button type="button" className="shot" onClick={() => setIndex(i)} aria-label={`View ${p.label}`}>
              <img src={p.src} alt={p.concept ? `Illustration: ${p.label}` : p.label} loading="lazy" />
              <span>{p.label}<small>{p.credit}</small></span>
            </button>
          </li>
        ))}
      </ul>
      {index !== null && shown[index] && (
        <Modal title={shown[index].label} onClose={() => setIndex(null)}>
          <div onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}>
            <img className="large" src={shown[index].src} alt={shown[index].label} />
            <p className="credit">{shown[index].credit}{shown[index].concept ? ' · illustrative concept image' : ' · permission required before publication'}</p>
            <div className="pager">
              <button type="button" className="chip" onClick={() => step(-1)}>Previous</button>
              <button type="button" className="chip" onClick={() => step(1)}>Next</button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
