import { BUSINESS, WHATSAPP_ENABLED, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../data/business.js';
import MapPreview from '../components/MapPreview.jsx';
import { WhatsApp } from '../components/Icons.jsx';

export default function Contact() {
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  return (
    <div className="page">
      <p className="eyebrow">CONTACT</p>
      <h1>Visit Us</h1>
      <div className="contact">
        <div>
          <h2>Address</h2>
          <address>{BUSINESS.address[0]}<br />{BUSINESS.address[1]}, Nigeria</address>
          <p><a className="btn btn-green" href={BUSINESS.directions} target="_blank" rel="noreferrer">Get Directions</a></p>
          <h2>Phone, email &amp; social</h2>
          <ul>{BUSINESS.phones.map((p) => <li key={p.tel}>{p.label}: <a href={`tel:${p.tel}`}>{p.number}</a></li>)}
            <li>Enquiries, catering and events: <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></li>
            <li><a href={BUSINESS.instagram} target="_blank" rel="noreferrer">Instagram @cactuslagos</a> · <a href={BUSINESS.facebook} target="_blank" rel="noreferrer">Facebook CactusBakery</a></li>
          </ul>
          {WHATSAPP_ENABLED && (
            <p><a className="btn btn-green" href={waUrl} target="_blank" rel="noreferrer"><WhatsApp />Order on WhatsApp</a></p>
          )}
          <h2>Opening hours</h2>
          <ul>{BUSINESS.hours.map((h) => <li key={h.days}>{h.days}: {h.text}</li>)}</ul>
          <p className="notice">{BUSINESS.hoursNote}</p>
          <h2>Sources</h2>
          <ul className="sources">
            <li><a href={BUSINESS.instagram} target="_blank" rel="noreferrer">@cactuslagos (Instagram bio)</a> — address, phone lines</li>
            <li><a href={BUSINESS.facebook} target="_blank" rel="noreferrer">CactusBakery (Facebook)</a> — bakery, international kitchen, catering, buffet, children&apos;s playground</li>
            <li><a href="https://www.visitlagoscity.com/place/cactus-restaurant-2/" target="_blank" rel="noreferrer">Visit Lagos City</a> — email, address, hours, facilities</li>
            <li><a href={BUSINESS.tripadvisor} target="_blank" rel="noreferrer">Tripadvisor</a> — hours, rating, menu host link</li>
            <li><a href="https://idoff.net/places/cactus-restaurant-victoria-island-lagos-state-nigeria" target="_blank" rel="noreferrer">iDOFF listing</a> — WhatsApp link for +234 802 777 7666</li>
          </ul>
        </div>
        <MapPreview />
      </div>
    </div>
  );
}
