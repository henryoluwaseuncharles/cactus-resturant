import { useState } from 'react';
import { validate, lagosNow } from '../services/validate.js';
import { submitReservation } from '../services/reservations.js';

const EMPTY = { name: '', phone: '', email: '', date: '', time: '', guests: '2', requests: '' };

function Field({ id, label, error, as: Tag = 'input', ...rest }) {
  return (
    <label className={`field ${Tag === 'textarea' ? 'wide' : ''}`}>
      <span>{label}</span>
      <Tag name={id} aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
      {error && <small id={`${id}-err`} role="alert">{error}</small>}
    </label>
  );
}

export default function ReservationForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const props = (id) => ({ id, value: values[id], error: errors[id], onChange: (e) => setValues({ ...values, [id]: e.target.value }) });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return e.target.elements[first].focus();
    setStatus('sending');
    try {
      await submitReservation(values);
      setStatus('done');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'done') {
    return (
      <div className="notice" role="status">
        <h3>Demo only: your request was not sent</h3>
        <p>No table has been booked or confirmed. This is a website concept and it is not connected to the restaurant.</p>
        <button type="button" className="btn btn-green" onClick={() => { setValues(EMPTY); setStatus('idle'); }}>Start again</button>
      </div>
    );
  }
  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <p className="form-note wide">Demo form: requests are not sent to the restaurant.</p>
      <Field label="Name" autoComplete="name" {...props('name')} />
      <Field label="Phone number" type="tel" autoComplete="tel" {...props('phone')} />
      <Field label="Email (optional)" type="email" autoComplete="email" {...props('email')} />
      <Field label="Guests" type="number" min="1" max="50" {...props('guests')} />
      <Field label="Preferred date" type="date" min={lagosNow().date} {...props('date')} />
      <Field label="Preferred time" type="time" {...props('time')} />
      <Field label="Special requests (optional)" as="textarea" rows="3" maxLength="500" {...props('requests')} />
      {status === 'error' && <p className="wide err" role="alert">Something went wrong. Please try again.</p>}
      <button className="btn btn-green wide" disabled={status === 'sending'}>{status === 'sending' ? 'Checking…' : 'Request a table'}</button>
    </form>
  );
}
