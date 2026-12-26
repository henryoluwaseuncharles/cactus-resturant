const S = ({ children, ...p }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>{children}</svg>
);
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };

export const CactusMark = (p) => (
  <svg viewBox="0 0 54 64" aria-hidden="true" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M27 58V10" strokeWidth="13" />
    <path d="M7 18v12c0 7 4 9 13 9" strokeWidth="9" />
    <path d="M47 14v18c0 7-4 10-13 10" strokeWidth="9" />
    <path d="M27 11v47" stroke="#f4c542" strokeWidth="1.5" />
  </svg>
);
export const WhatsApp = (p) => (
  <S {...p}><path {...line} d="M3.5 20.5l1.3-4.4A8.8 8.8 0 1 1 8 19.3z" /><path d="M8.6 7.6c.5-.3 1.1-.2 1.3.3l.8 1.9-.7 1c.8 1.6 2 2.7 3.6 3.5l.9-1 1.9.9c.2 1.2-.7 2.200-1.9 2.200-3.300 0-7-3.700-7-6.700 0-.9.500-1.700 1.100-2.100z" /></S>
);
export const Chevron = (p) => <S {...p}><path {...line} d="M9 5l7 7-7 7" /></S>;
export const Arrow = (p) => <S {...p}><path {...line} d="M4 12h15M13 6l6 6-6 6" /></S>;
export const Calendar = (p) => (
  <S {...p}><path d="M7 1.5h2V4h6V1.5h2V4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2zM5 10v10h14V10zm2 2h2.500v2.500H7zm3.750 0h2.500v2.500h-2.500zm3.750 0H17v2.500h-2.500zM7 16h2.500v2.500H7zm3.750 0h2.500v2.500h-2.500z" /></S>
);
export const Cutlery = (p) => (
  <S {...p}><path d="M4 2h1.500v7H7V2h1.500v7H10V2h1.500v7.500c0 1.600-1 2.700-2.300 3.200V22H6.300v-9.300C5 12.200 4 11.100 4 9.500zM19.500 2v20h-2.800v-7H14V9c0-4 2.500-7 5.500-7z" /></S>
);
export const Cup = (p) => (
  <S {...p}><path d="M3 10h14v1h1.500a3.500 3.500 0 0 1 0 7H16c-1 1.500-3 2.500-6 2.500-5 0-7-3-7-7zm14 3v3h1.500a1.500 1.500 0 0 0 0-3zM2 21h17v1.800H2z" /><path {...line} strokeWidth="1.600" d="M8 2c-1.500 2 1.500 3 0 5.500M12 2c-1.500 2 1.500 3 0 5.500" /></S>
);
export const People = (p) => (
  <S {...p}><circle cx="12" cy="7" r="3.500" /><circle cx="4.500" cy="10" r="2.500" /><circle cx="19.500" cy="10" r="2.500" /><path d="M6 21v-4c0-7 12-7 12 0v4zM0 19v-2c0-3 3-4.500 5.500-3.500C4.500 15 4.500 17 4.500 19zM24 19v-2c0-3-3-4.500-5.500-3.500 1 1.500 1 3.500 1 5.500z" /></S>
);
export const Pin = (p) => <S {...p}><path d="M12 1a8 8 0 0 1 8 8c0 5.500-8 14-8 14S4 14.500 4 9a8 8 0 0 1 8-8zm0 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" /></S>;
export const Clock = (p) => <S {...p}><circle {...line} cx="12" cy="12" r="9" /><path {...line} d="M12 7v5l3.500 2" /></S>;
export const Star = ({ filled = true, ...p }) => (
  <S {...p}><path fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.500" d="M12 2l3 6.500 7 .800-5.200 4.800 1.400 7-6.200-3.500-6.200 3.500 1.400-7L2 9.300l7-.800z" /></S>
);
