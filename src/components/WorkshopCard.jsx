import { Link } from 'react-router-dom';

function WorkshopCard({ workshop }) {
  return (
    <article className="workshop-card">
      <div className="card-image-wrap">
        <img src={workshop.image} alt={workshop.title} className="card-image" />
        <span className="category-badge">{workshop.category}</span>
      </div>
      <div className="card-content">
        <p className="card-meta">{workshop.date} • {workshop.time}</p>
        <h3>{workshop.title}</h3>
        <p>{workshop.description}</p>
        <ul className="detail-list">
          <li><strong>Speaker:</strong> {workshop.speaker}</li>
          <li><strong>Venue:</strong> {workshop.venue}</li>
          <li><strong>Seats Left:</strong> {workshop.seats}</li>
        </ul>
        <div className="card-actions">
          <Link to={`/workshops/${workshop.id}`} className="btn btn-secondary">View Details</Link>
          <Link to={`/register/${workshop.id}`} className="btn btn-primary">Register</Link>
        </div>
      </div>
    </article>
  );
}

export default WorkshopCard;