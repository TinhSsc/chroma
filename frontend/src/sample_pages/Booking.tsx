import { useState } from 'react';

import { jumpTo, PaintText, Region, type SampleProps } from './SampleLayout';

const sessions = [
  { day: 'Saturday · 14 June', options: ['10:00', '14:30'] },
  { day: 'Sunday · 15 June', options: ['11:30', '16:00'] },
  { day: 'Saturday · 21 June', options: ['10:00', '13:00', '15:30'] },
];

export function BookingForm({ theme }: SampleProps) {
  const [day, setDay] = useState(0);
  const [time, setTime] = useState('');
  const [name, setName] = useState('');
  const [booked, setBooked] = useState(false);
  return (
    <Region
      theme={theme}
      region="Booking:form"
      tone="wash"
      className="demo-pad"
      id="booking-form"
      tabIndex={-1}
    >
      <div className="demo-row">
        <h2>Reserve a seat</h2>
        <span className="demo-pill">2-hour workshop</span>
      </div>
      <ol className="booking-progress" aria-label="Reservation progress">
        {['Choose date', 'Choose time', 'Your details'].map((step, index) => (
          <li
            key={step}
            aria-current={!booked && index === (time ? 2 : 1) ? 'step' : undefined}
            data-complete={booked || index === 0 || (index === 1 && !!time)}
          >
            <span>0{index + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      {booked ? (
        <Region theme={theme} region="Booking:confirmation" className="demo-inset">
          <h3>Reservation confirmed</h3>
          <p role="status">
            {name}, your seat is reserved for {sessions[day].day}, {time}.
          </p>
          <div className="demo-row">
            <button type="button" className="demo-action" onClick={() => setBooked(false)}>
              Change reservation
            </button>
            <button
              type="button"
              onClick={() => {
                setBooked(false);
                setTime('');
                setName('');
              }}
            >
              Cancel reservation
            </button>
          </div>
        </Region>
      ) : (
        <form
          className="demo-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (time && name.trim()) setBooked(true);
          }}
        >
          <label>
            Workshop date{' '}
            <select
              value={day}
              onChange={(event) => {
                setDay(Number(event.target.value));
                setTime('');
              }}
            >
              {sessions.map((session, index) => (
                <option value={index} key={session.day}>
                  {session.day}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend>Start time</legend>
            <div className="demo-choice-row">
              {sessions[day].options.map((option) => (
                <label key={option} className="booking-time-chip">
                  <input
                    required
                    type="radio"
                    name="booking-time"
                    value={option}
                    checked={time === option}
                    onChange={() => setTime(option)}
                  />{' '}
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Your name{' '}
            <input required value={name} onChange={(event) => setName(event.target.value)} />
          </label>
          <Region
            as="div"
            theme={theme}
            region="Booking:form:action"
            tone="accent"
            className="booking-submit"
          >
            <button type="submit" className="demo-action">
              Confirm reservation
            </button>
          </Region>
        </form>
      )}
    </Region>
  );
}

export function BookingDetails({ theme }: SampleProps) {
  return (
    <Region theme={theme} region="Booking:details" className="demo-pad">
      <h2>What we’ll make</h2>
      <ol className="demo-steps">
        <li>
          <h3>Sketch the shape</h3>
          <p>Choose a form that fits comfortably in your hand.</p>
        </li>
        <li>
          <h3>Throw the clay</h3>
          <p>Learn to center it and pull a simple wall at the wheel.</p>
        </li>
        <li>
          <h3>Pick a glaze</h3>
          <p>Mark your piece so we can fire it for collection.</p>
        </li>
      </ol>
      <h2>Plan your visit</h2>
      <details>
        <summary>What should I bring?</summary>
        <p>Wear comfortable clothes and closed shoes. Tools and clay are provided.</p>
      </details>
      <details>
        <summary>How long is the session?</summary>
        <p>Allow two hours for the workshop and cleanup.</p>
      </details>
    </Region>
  );
}

export function Booking({ theme }: SampleProps) {
  return (
    <div className="demo-page booking-demo">
      <Region as="header" theme={theme} tone="ink" region="Booking:header" className="demo-bar">
        <strong>Open Kiln</strong>
        <span>Lisbon · Weekend workshops</span>
      </Region>
      <Region theme={theme} tone="accent" region="Booking:hero" className="demo-pad demo-split">
        <div>
          <p className="demo-meta">Workshop no. 01 / Wheel throwing</p>
          <h1>
            <PaintText theme={theme} region="Booking:hero:title">
              Make your first cup.
            </PaintText>
          </h1>
          <p>A small-group introduction to wheel throwing.</p>
          <div className="booking-facts">
            <span>2 hours</span>
            <span>Beginner friendly</span>
            <span>Tools included</span>
          </div>
          <button
            type="button"
            className="demo-action"
            onClick={(event) => jumpTo(event, 'booking-form')}
          >
            Find a session
          </button>
        </div>
        <div aria-hidden="true" className="booking-wheel">
          <span />
          <i />
          <b />
        </div>
      </Region>
      <BookingDetails theme={theme} />
      <BookingForm theme={theme} />
      <Region as="footer" theme={theme} tone="ink" region="Booking:footer" className="demo-bar">
        <strong>Open Kiln</strong>
        <span>Workshop booking demo</span>
      </Region>
    </div>
  );
}
