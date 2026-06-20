import { Link, useLocation } from 'react-router-dom';

function Confirmation({ registrations }) {
  const location = useLocation();
  const registration = location.state?.registration || registrations[registrations.length - 1];

  if (!registration) {
    return (
      <section className="container section-spacing">
        <div className="empty-state-card">
          <h2>No registration found</h2>
          <p>Please complete a workshop registration first.</p>
          <Link to="/workshops" className="btn btn-primary">Go to Workshops</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container section-spacing">
      <div className="confirmation-card">
        <div className="success-icon large">✓</div>
        <span className="eyebrow">Confirmation Page</span>
        <h1>Registration Confirmed</h1>
        <p>Your workshop seat is successfully reserved. Here are your submitted details.</p>

        <div className="confirmation-grid">
          <div><span>Name</span><strong>{registration.name}</strong></div>
          <div><span>Email</span><strong>{registration.email}</strong></div>
          <div><span>Phone</span><strong>{registration.phone}</strong></div>
          <div><span>College / Company</span><strong>{registration.organization}</strong></div>
          <div><span>Workshop</span><strong>{registration.workshopTitle}</strong></div>
          <div><span>Date & Time</span><strong>{registration.date} • {registration.time}</strong></div>
          <div><span>Venue</span><strong>{registration.venue}</strong></div>
          <div><span>Speaker</span><strong>{registration.speaker}</strong></div>
          <div><span>Submitted At</span><strong>{registration.submittedAt}</strong></div>
        </div>

        <div className="card-actions center-actions">
          <Link to="/workshops" className="btn btn-secondary">Register Another</Link>
          <Link to="/" className="btn btn-primary">Back Home</Link>
        </div>
      </div>
    </section>
  );
}

export default Confirmation;