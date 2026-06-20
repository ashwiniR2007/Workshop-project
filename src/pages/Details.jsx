import { Link, useParams } from 'react-router-dom';

function Details({ workshops }) {
  const { id } = useParams();
  const workshop = workshops.find((item) => item.id === id);

  if (!workshop) {
    return (
      <section className="container section-spacing">
        <div className="empty-state-card">
          <h2>Workshop not found</h2>
          <p>The selected workshop does not exist.</p>
          <Link to="/workshops" className="btn btn-primary">Back to Workshops</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="container section-spacing">
      <div className="details-layout">
        <div className="details-image-card">
          <img src={workshop.image} alt={workshop.title} className="details-image" />
        </div>

        <div className="details-content">
          <span className="category-badge inline-badge">{workshop.category}</span>
          <h1 className="details-title">{workshop.title}</h1>
          <p className="details-description">{workshop.longDescription}</p>

          <div className="info-grid">
            <div><span>Date</span><strong>{workshop.date}</strong></div>
            <div><span>Time</span><strong>{workshop.time}</strong></div>
            <div><span>Venue</span><strong>{workshop.venue}</strong></div>
            <div><span>Speaker</span><strong>{workshop.speaker}</strong></div>
            <div><span>Available Seats</span><strong>{workshop.seats}</strong></div>
          </div>

          <div className="card-actions">
            <Link to={`/register/${workshop.id}`} className="btn btn-primary">Register Now</Link>
            <Link to="/workshops" className="btn btn-secondary">Browse More</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Details;