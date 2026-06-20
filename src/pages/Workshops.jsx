import WorkshopCard from '../components/WorkshopCard';

function Workshops({ workshops, searchTerm, setSearchTerm, categoryFilter, setCategoryFilter, dateFilter, setDateFilter, categories }) {
  return (
    <section className="container section-spacing">
      <div className="section-heading stacked-mobile">
        <div>
          <span className="eyebrow">Workshop Listing</span>
          <h2>Search and filter events that match your interest</h2>
        </div>
      </div>

      <div className="filter-panel">
        <input
          type="text"
          placeholder="Search by workshop title or speaker"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
      </div>

      <div className="workshop-grid">
        {workshops.length ? workshops.map((workshop) => (
          <WorkshopCard key={workshop.id} workshop={workshop} />
        )) : (
          <div className="empty-state-card">
            <h3>No workshops found</h3>
            <p>Try a different keyword, category, or date filter.</p>
          </div>
        )}
      </div>
    </section>
  );
}

export default Workshops;