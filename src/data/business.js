// All business facts, sources and approval status live here.
// See README.md for the full verified / unverified registers.
export const BUSINESS = {
  name: 'Cactus Restaurant',
  address: ['20/24 Ozumba Mbadiwe Avenue,', 'Victoria Island, Lagos'],
  addressFull: '20/24 Ozumba Mbadiwe Ave, Victoria Island, Lagos 106104, Nigeria',
  email: 'cactus.lagos@hotmail.com',
  phones: [
    { label: 'Restaurant', number: '0802 777 7666', tel: '+2348027777666' },
    { label: 'Restaurant (alt.)', number: '0805 877 7666', tel: '+2348058777666' },
    { label: 'Bakery', number: '0818 177 7666', tel: '+2348181777666' },
    { label: 'Reservations', number: '0807 377 7666', tel: '+2348073777666' },
  ],
  instagram: 'https://www.instagram.com/cactuslagos/',
  facebook: 'https://www.facebook.com/CactusBakery',
  virtualTour: 'https://360human.com.ng/tour/cactus-restaurant/skinned',
  officialMenuHost: 'https://ezshoppers.co/cactus/menu/',
  tripadvisor: 'https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html',
  googleMaps: 'https://www.google.com/maps/place/?q=place_id:ChIJfyR3h9_0OxARNedg3NyriY0',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=Cactus+Restaurant,+20/24+Ozumba+Mbadiwe+Avenue,+Victoria+Island,+Lagos',
  mapEmbed: 'https://www.google.com/maps?q=Cactus+Restaurant,+Ozumba+Mbadiwe+Avenue,+Victoria+Island,+Lagos&output=embed',
  // Multiple third-party listings agree on these hours, but Visit Lagos City lists
  // Friday as 22:00 rather than 22:30 and Trip.com says 07:00. Confirm with management.
  hoursShort: '7:30AM – 10PM (Fri–Sat 10:30PM)',
  hours: [
    { days: 'Sunday – Thursday', open: '07:30', close: '22:00', text: '7:30 AM – 10:00 PM' },
    { days: 'Friday – Saturday', open: '07:30', close: '22:30', text: '7:30 AM – 10:30 PM' },
  ],
  hoursNote: 'Hours are compiled from public listings (Google, Tripadvisor, Campidu) and conflict with Visit Lagos City on Friday and Trip.com on opening time. Confirm before publishing.',
  ratings: [
    { score: '4.4', count: '6,718', source: 'Google Maps', asOf: '5 Nov 2026', url: 'https://www.google.com/maps/place/?q=place_id:ChIJfyR3h9_0OxARNedg3NyriY0' },
    { score: '4.0', count: '372', source: 'Tripadvisor', asOf: '26 Dec 2026', url: 'https://www.tripadvisor.com/Restaurant_Review-g304026-d1091596-Reviews-Cactus_Restaurant-Lagos_Lagos_State.html' },
    { score: '98%', count: '412', source: 'Facebook recommendations', asOf: '26 Dec 2026', url: 'https://www.facebook.com/CactusBakery/reviews' },
  ],
  photoCredit: 'Public listing photos courtesy of Visit Lagos City (visitlagoscity.com); permission from the restaurant is required before publication.',
};

// Public listings explicitly publish wa.me links for the restaurant line
// (idoff.net uses +2348027777666; Campidu uses the reservations line +2348073777666).
// The restaurant should still confirm which number it monitors for WhatsApp.
export const WHATSAPP_ENABLED = true;
export const WHATSAPP_NUMBER = '2348027777666';
export const WHATSAPP_MESSAGE = 'Hello Cactus Restaurant, I would like to make an enquiry about your menu and ordering options.';

// Verified public review excerpts, reproduced with attribution and a source link.
// These are not original testimonials created for this concept.
export const PUBLIC_REVIEWS = [
  {
    stars: 5,
    quote: 'Great location. Beautiful and relaxing environment. The food is great. … Family friendly environment. The ocean view is a 10/10.',
    author: 'TayoZubair',
    source: 'Tripadvisor',
    date: 'Aug 2024',
    url: BUSINESS.tripadvisor,
    note: 'Public review excerpt (ellipsis marks omitted text)',
  },
  {
    stars: 5,
    quote: 'The street style burger was sumptuous. The Mac and Beef, Delicious. … Lovely ambience, water front view and decent play area for young children.',
    author: 'Adetola O',
    source: 'Google review (via Wanderlog)',
    date: '28 Oct 2025',
    url: 'https://wanderlog.com/place/details/40747/cactus-restaurant',
    note: 'Public review excerpt (ellipsis marks omitted text)',
  },
  {
    stars: 5,
    quote: 'Have been coming here for about a few years now and the food has always been delicious. It decently priced and the workers are well trained . The space is quiet on weekdays and very lovely view',
    author: 'Adebayo R',
    source: 'Google review (via Wanderlog)',
    date: '13 Jun 2026',
    url: 'https://wanderlog.com/place/details/40747/cactus-restaurant',
    note: 'Public review excerpt, verbatim',
  },
];

export const REVIEW_PLATFORMS = [
  { label: 'Tripadvisor · 4.0 / 5 (372 reviews)', url: BUSINESS.tripadvisor },
  { label: 'Google Maps · 4.4 / 5 (6,718 reviews)', url: BUSINESS.googleMaps },
  { label: 'Facebook · 98% recommend (412 reviews)', url: 'https://www.facebook.com/CactusBakery/reviews' },
];
