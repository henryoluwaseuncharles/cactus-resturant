import ReservationForm from '../components/ReservationForm.jsx';
export default function Reservations() {
  return (
    <div className="page narrow">
      <p className="eyebrow">RESERVATIONS</p>
      <h1>Book a Table</h1>
      <p>Tell us when you would like to visit. A booking only counts once the restaurant confirms it.</p>
      <ReservationForm />
    </div>
  );
}
