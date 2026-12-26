import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookingContext } from '../components/Layout.jsx';
import MapPreview from '../components/MapPreview.jsx';
import * as I from '../components/Icons.jsx';
import { BUSINESS, PUBLIC_REVIEWS } from '../data/business.js';
import { SAMPLE_CARDS, img } from '../data/menu.js';

const FEATURES = [
  [I.Cutlery, 'Delicious Menu', 'Local & International Dishes'],
  [I.Cup, 'Bakery & Pastries', 'Freshly Baked Daily'],
  [I.People, 'Family-Friendly', 'Perfect for Everyone'],
  [I.Pin, 'Prime Location', 'Victoria Island, Lagos'],
];
const CARDS = SAMPLE_CARDS;

// Verified public review excerpts (with attribution and source links) plus a
// rating-summary slide. No invented quotations or guest names.
const SLIDES = [
  ...PUBLIC_REVIEWS,
  {
    stars: 0,
    quote: `Public rating: ${BUSINESS.ratings[0].score} / 5 from ${BUSINESS.ratings[0].count} Google reviews and ${BUSINESS.ratings[1].score} / 5 from ${BUSINESS.ratings[1].count} Tripadvisor reviews. Read the guest reviews on the public platforms.`,
    author: 'Google Maps & Tripadvisor',
    source: 'Public rating summaries',
    date: BUSINESS.ratings[1].asOf,
    url: BUSINESS.tripadvisor,
    note: 'Aggregate rating, not a guest quotation',
  },
];

function Reviews() {
  const [i, setI] = useState(0);
  const s = SLIDES[i];
  return (
    <section className="panel reviews" id="reviews" aria-roledescription="carousel" aria-labelledby="rev-h">
      <h2 id="rev-h">What Our Guests Say</h2>
      <div aria-live="polite">
        <div className="stars" role="img" aria-label={s.stars ? `${s.stars} out of 5 stars` : 'Aggregate public rating'}>
          {[1, 2, 3, 4, 5].map((n) => <I.Star key={n} filled={n <= s.stars} />)}
        </div>
        <blockquote>“{s.quote}”</blockquote>
        <div className="who">
          <span className="avatar" aria-hidden="true">{s.author[0]}</span>
          <p>— {s.author}<small>{s.source} · {s.date} · {s.stars ? 'public excerpt' : 'aggregate rating'}</small></p>
        </div>
      </div>
      <a className="more" href={s.url} target="_blank" rel="noreferrer">Read More Reviews</a>
      <div className="dots">
        {SLIDES.map((_, n) => <button key={n} type="button" aria-label={`Show review slide ${n + 1}`} aria-current={n === i} onClick={() => setI(n)} />)}
      </div>
      <button type="button" className="next" aria-label="Next review" onClick={() => setI((i + 1) % SLIDES.length)}><I.Chevron /></button>
    </section>
  );
}

export default function Home() {
  const book = useContext(BookingContext);
  return (
    <>
      <section className="hero">
        <img src={img('hero')} alt="Concept image from the supplied design mockup: a lit waterfront restaurant terrace at dusk with palm trees and outdoor dining" fetchPriority="high" />
        <div className="hero-copy">
          <p className="eyebrow">WELCOME TO CACTUS RESTAURANT</p>
          <h1><span>Great Food.</span><span>Good Vibes.</span><em>Unforgettable Moments.</em></h1>
          <p className="lead">Enjoy delicious meals, refreshing drinks and a relaxing atmosphere — by the waterfront.</p>
          <div className="actions">
            <Link className="btn btn-gold" to="/menu">View Our Menu <I.Chevron /></Link>
            <button type="button" className="btn btn-outline" onClick={book}><I.Calendar />Reserve a Table</button>
          </div>
        </div>
        <span className="concept-tag">Concept image</span>
      </section>

      <ul className="features">
        {FEATURES.map(([Icon, title, text]) => (
          <li key={title}><Icon /><div><h2>{title}</h2><p>{text}</p></div></li>
        ))}
      </ul>

      <section className="menu-intro" aria-labelledby="menu-h">
        <div>
          <p className="eyebrow">OUR MENU</p>
          <h2 id="menu-h">A Taste for Every Craving</h2>
          <p>From hearty meals to delightful pastries, we've got something for you.</p>
          <Link className="btn btn-green" to="/menu">Explore Full Menu <I.Arrow /></Link>
        </div>
        <ul className="cards">
          {CARDS.map((c) => (
            <li key={c.id}>
              <Link to={`/menu?category=${c.category}`} aria-label={`Explore ${c.name} category (sample illustration)`}>
                <img src={img(c.image)} alt="" loading="lazy" />
                <span>{c.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="panels">
        <section className="panel booking" aria-labelledby="book-h">
          <img src={img('table')} alt="Illustrative set table with glasses and a plant from the design mockup" loading="lazy" />
          <I.Calendar className="panel-icon" />
          <div>
            <h2 id="book-h">Book a Table</h2>
            <p>Plan your visit and enjoy a perfect dining experience.</p>
            <button type="button" className="btn btn-cream" onClick={book}>Reserve Now <I.Arrow /></button>
          </div>
        </section>
        <Reviews />
        <section className="panel visit" aria-labelledby="visit-h">
          <div className="visit-info">
            <div className="row"><I.Pin className="pin" /><div>
              <h2 id="visit-h">Visit Us</h2>
              <address>{BUSINESS.address[0]}<br />{BUSINESS.address[1]}, Nigeria</address>
            </div></div>
            <div className="row hours"><I.Clock /><p>{BUSINESS.hoursShort}<small>Public listing hours · to be confirmed</small></p></div>
            <a className="btn btn-cream" href={BUSINESS.directions} target="_blank" rel="noreferrer">Get Directions <I.Arrow /></a>
          </div>
          <MapPreview />
        </section>
      </div>
    </>
  );
}
