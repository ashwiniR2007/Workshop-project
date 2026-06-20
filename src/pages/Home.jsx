import { Link } from 'react-router-dom';
import WorkshopCard from '../components/WorkshopCard';

function Home({ featuredWorkshops }) {
  return (
    <div>
      <section className="hero-section container">
        <div className="hero-copy fade-up">
          <span className="eyebrow">Workshop Registration Platform</span>
          <h1>Join expert-led workshops and confirm your seat in minutes.</h1>
          <p>
            Discover practical sessions on React, design systems, APIs, and AI-powered product building.
            Search, filter, register, and get instant confirmation.
          </p>
          <div className="hero-actions">
            <Link to="/workshops" className="btn btn-primary">Explore Workshops</Link>
            <Link to="/admin" className="btn btn-secondary">View Dashboard</Link>
          </div>
        </div>
        <div className="hero-panel fade-up-delayed">
          <div className="stat-card">
            <h3>4+</h3>
            <p>Upcoming practical sessions</p>
          </div>
          <div className="stat-card">
            <h3>90%</h3>
            <p>Hands-on learning with guided activities</p>
          </div>
          <div className="stat-card highlight">
            <h3>Instant</h3>
            <p>Registration confirmation with saved details</p>
          </div>
        </div>
      </section>

      <section className="container section-spacing">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Featured Sessions</span>
            <h2>Trending workshops for learners and developers</h2>
          </div>
          <Link to="/workshops" className="text-link">See all workshops →</Link>
        </div>

        <div className="workshop-grid">
          {featuredWorkshops.map((workshop) => (
            <WorkshopCard key={workshop.id} workshop={workshop} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;