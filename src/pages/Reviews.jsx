import { BUSINESS, PUBLIC_REVIEWS, REVIEW_PLATFORMS } from '../data/business.js';

export default function Reviews() {
  return (
    <div className="page">
      <p className="eyebrow">REVIEWS</p>
      <h1>What Our Guests Say</h1>
      <p className="notice">
        <strong>Imported public reviews, not original testimonials.</strong> The excerpts below are quoted from
        public review platforms with their authors and sources, and shortened where an ellipsis (…) appears.
        No guest quotes or names have been invented for this concept.
      </p>
      <ul className="grid ratings">
        {BUSINESS.ratings.map((r) => (
          <li key={r.source} className="tile rating-tile">
            <p className="score">{r.score}<small> / 5</small></p>
            <h2>{r.source}</h2>
            <p>{r.count} reviews · as of {r.asOf}</p>
            <a className="btn btn-green" href={r.url} target="_blank" rel="noreferrer">View on {r.source.split(' ')[0]}</a>
          </li>
        ))}
      </ul>
      <h2>Public review excerpts</h2>
      <ul className="grid">
        {PUBLIC_REVIEWS.map((r) => (
          <li key={`${r.author}-${r.date}`} className="tile quote-tile">
            <div className="stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
              {[1, 2, 3, 4, 5].map((n) => <span key={n} aria-hidden="true" className={n <= r.stars ? 'on' : 'off'}>★</span>)}
            </div>
            <blockquote>“{r.quote}”</blockquote>
            <p className="who-line">— {r.author} · {r.date}</p>
            <p className="source"><a href={r.url} target="_blank" rel="noreferrer">{r.source} · {r.note}</a></p>
          </li>
        ))}
      </ul>
      <h2>Overall public sentiment</h2>
      <p>
        A read of public listings suggests guests frequently praise the lagoon-side setting, outdoor terrace,
        breakfast and bakery, desserts, and the children&apos;s play area, as well as attentive service.
        Common criticisms include higher prices, occasional noise, wait times and portion size.
        This is a summary of public reviews by the concept author, not a quotation.
      </p>
      <h2>Read the full reviews</h2>
      <ul className="platforms">
        {REVIEW_PLATFORMS.map((p) => <li key={p.label}><a href={p.url} target="_blank" rel="noreferrer">{p.label}</a></li>)}
      </ul>
    </div>
  );
}
