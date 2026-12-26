import { BUSINESS } from '../data/business.js';

export const lagosNow = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Lagos', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, time: `${p.hour}:${p.minute}` };
};

export const isNigerianPhone = (v) => /^(\+?234|0)[789][01]\d{8}$/.test(v.replace(/[\s()-]/g, ''));

export function validate(v, now = lagosNow()) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Enter your name.';
  if (!isNigerianPhone(v.phone)) e.phone = 'Enter a Nigerian mobile number, e.g. 0803 123 4567.';
  if (v.email && !/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Check the email address.';
  if (!v.date) e.date = 'Choose a date.';
  else if (v.date < now.date) e.date = 'That date has passed.';
  if (!v.time) e.time = 'Choose a time.';
  else if (v.date) {
    const day = new Date(`${v.date}T12:00:00Z`).getUTCDay();
    const h = BUSINESS.hours[day === 5 || day === 6 ? 1 : 0];
    if (v.time < h.open || v.time > h.close) e.time = `Choose a time between ${h.text}.`;
    else if (v.date === now.date && v.time <= now.time) e.time = 'That time has passed today.';
  }
  const g = Number(v.guests);
  if (!Number.isInteger(g) || g < 1 || g > 50) e.guests = 'Enter 1 to 50 guests.';
  return e;
}
