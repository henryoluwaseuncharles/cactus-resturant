import { BUSINESS } from '../data/business.js';

export default function MapPreview() {
  return (
    <div className="map">
      <a href={BUSINESS.directions} target="_blank" rel="noreferrer">Cactus Restaurant<br />Victoria Island<br /><u>Open in Google Maps</u></a>
      <iframe title="Map showing Cactus Restaurant, Victoria Island" src={BUSINESS.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  );
}
