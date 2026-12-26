import { useEffect, useState, createContext } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { CactusMark, WhatsApp } from './Icons.jsx';
import Modal from './Modal.jsx';
import ReservationForm from './ReservationForm.jsx';
import { BUSINESS, WHATSAPP_ENABLED, WHATSAPP_NUMBER, WHATSAPP_MESSAGE } from '../data/business.js';

export const BookingContext = createContext(() => {});

const NAV = [['/', 'Home'], ['/menu', 'Our Menu'], ['/gallery', 'Gallery'], ['/reservations', 'Reservations'], ['/reviews', 'Reviews'], ['/contact', 'Contact']];
const TITLES = Object.fromEntries(NAV);

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    setModal(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = pathname === '/'
      ? 'Cactus Restaurant, Victoria Island — Website Concept'
      : `${TITLES[pathname] || 'Page'} — Cactus Restaurant Concept`;
  }, [pathname]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  const whatsapp = WHATSAPP_ENABLED ? (
    <a className="whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer">
      <WhatsApp />Order on WhatsApp
    </a>
  ) : (
    <button type="button" className="whatsapp" onClick={() => setModal('whatsapp')}>
      <WhatsApp />Order on WhatsApp
    </button>
  );

  return (
    <BookingContext.Provider value={() => setModal('booking')}>
      <a className="skip" href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main').focus(); }}>Skip to content</a>
      <header className="header">
        <Link to="/" className="logo" aria-label="Cactus Restaurant home">
          <CactusMark />
          <span><b>Cactus</b><i>Restaurant</i></span>
        </Link>
        <button type="button" className="burger" aria-expanded={open} aria-controls="nav" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="nav" className={open ? 'open' : ''} aria-label="Main" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          {NAV.map(([to, label]) => <NavLink key={to} to={to} end>{label}</NavLink>)}
          {whatsapp}
        </nav>
      </header>
      <main id="main" tabIndex="-1"><Outlet /></main>
      <footer className="footer">
        <p><strong>Unofficial website concept.</strong> Prepared independently as a client pitch; not affiliated with or authorised by {BUSINESS.name}.</p>
        <p>Mockup-derived photography is illustrative. Public listing photos are credited on the Gallery page and require permission before publication.</p>
      </footer>
      {modal === 'booking' && <Modal title="Book a Table" onClose={() => setModal(null)}><ReservationForm /></Modal>}
      {modal === 'whatsapp' && (
        <Modal title="WhatsApp not connected yet" onClose={() => setModal(null)}>
          <p>The restaurant has not yet confirmed which number receives WhatsApp messages, so nothing will be opened or sent.</p>
          <p><strong>Planned message:</strong> “{WHATSAPP_MESSAGE}”</p>
          <p>Published restaurant line: <a href={`tel:${BUSINESS.phones[0].tel}`}>{BUSINESS.phones[0].number}</a></p>
        </Modal>
      )}
    </BookingContext.Provider>
  );
}
