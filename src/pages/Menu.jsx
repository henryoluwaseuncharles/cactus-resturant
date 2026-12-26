import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATEGORIES, PUBLIC_MENU, SAMPLE_CARDS, img } from '../data/menu.js';
import { BUSINESS } from '../data/business.js';
import { CactusMark } from '../components/Icons.jsx';

export default function Menu() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const active = params.get('category') || 'all';
  const q = query.trim().toLowerCase();
  const items = PUBLIC_MENU.filter(
    (m) => (active === 'all' || m.category === active)
      && (!q || `${m.name} ${m.note || ''}`.toLowerCase().includes(q)),
  );

  return (
    <div className="page">
      <p className="eyebrow">OUR MENU</p>
      <h1>A Taste for Every Craving</h1>
      <p className="notice">
        <strong>Concept menu awaiting restaurant approval.</strong> Dishes and prices below come from
        {' '}public third-party menu listings (FlavorQueste, updated 23 Aug 2026, and Legit.ng, 26 Jun 2025),
        not from the restaurant directly. Availability and prices must be confirmed before publication.
        The four homepage image cards are illustrative sample category labels from the design mockup.
      </p>
      <p>
        For the restaurant&apos;s own menu listing, see{' '}
        <a href={BUSINESS.officialMenuHost} target="_blank" rel="noreferrer">ezshoppers.co/cactus/menu</a>{' '}
        or <a href={BUSINESS.instagram} target="_blank" rel="noreferrer">@cactuslagos</a>.
      </p>
      <div className="toolbar">
        <div role="group" aria-label="Filter by category">
          {[{ id: 'all', label: 'All' }, ...CATEGORIES].map((c) => (
            <button key={c.id} type="button" className="chip" aria-pressed={active === c.id}
              onClick={() => setParams(c.id === 'all' ? {} : { category: c.id }, { replace: true })}>{c.label}</button>
          ))}
        </div>
        <label className="search"><span className="sr-only">Search the menu</span>
          <input type="search" placeholder="Search dishes" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      {items.length === 0 && (
        <p role="status" className="notice">No listed dishes match your search. Try another category or term.</p>
      )}
      <ul className="grid">
        {items.map((m) => (
          <li key={m.id} className="tile">
            {m.image ? (
              <img src={img(m.image)} alt={`Illustrative concept photo for ${m.name}`} loading="lazy" />
            ) : (
              <div className="nophoto"><CactusMark /><span>Approved photo to come</span></div>
            )}
            <h2>{m.name}</h2>
            <p className="dish-note">{m.note}</p>
            <p className="price">
              {m.price ? `₦${m.price.toLocaleString('en-NG')}` : 'Price on request'}
              {m.price && <small> · public listing, confirm</small>}
            </p>
            {m.source && <p className="source"><a href={m.source.url} target="_blank" rel="noreferrer">Source: {m.source.label}</a></p>}
          </li>
        ))}
      </ul>
      {active === 'all' && !q && (
        <>
          <h2>Homepage sample categories</h2>
          <p>Illustrative photographs cropped from the supplied design mockup, awaiting approved food photography.</p>
          <ul className="grid samples">
            {SAMPLE_CARDS.map((c) => (
              <li key={c.id} className="tile">
                <img src={img(c.image)} alt={`Illustrative concept photo: ${c.name}`} loading="lazy" />
                <h2>{c.name}</h2>
                <p>Sample label · <button type="button" className="linklike" onClick={() => setParams({ category: c.category }, { replace: true })}>View {CATEGORIES.find((x) => x.id === c.category)?.label}</button></p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
