import { Link, useParams } from 'react-router-dom';
import RegistrationForm from '../components/RegistrationForm';

function Register({ workshops, onRegister }) {
  const { id } = useParams();
  const workshop = workshops.find((item) => item.id === id);

  if (!workshop) {
    return (
      <section className="container section-spacing">
        <div className="empty-state-card">
          <h2>Workshop unavailable</h2>
          <p>Please choose another workshop to continue.</p>
          <Link to="/workshops" className="btn btn-primary">View Workshops</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container section-spacing">
      <div className="register-layout">
        <div className="register-info">
          <span className="eyebrow">Registration Form</span>
          <h2>{workshop.title}</h2>
          <p>{workshop.description}</p>
          <div className="info-grid compact-grid">
            <div><span>Date</span><strong>{workshop.date}</strong></div>
            <div><span>Time</span><strong>{workshop.time}</strong></div>
            <div><span>Venue</span><strong>{workshop.venue}</strong></div>
            <div><span>Speaker</span><strong>{workshop.speaker}</strong></div>
          </div>
        </div>

        <RegistrationForm workshop={workshop} onRegister={onRegister} />
      </div>
    </section>
  );
}

export default Register;