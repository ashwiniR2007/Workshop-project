function Admin({ registrations, workshops }) {
  const totalSeats = workshops.reduce((sum, workshop) => sum + workshop.seats, 0);

  return (
    <section className="container section-spacing">
      <div className="section-heading stacked-mobile">
        <div>
          <span className="eyebrow">Admin Dashboard</span>
          <h2>Track workshops and registrations</h2>
        </div>
      </div>

      <div className="admin-stats">
        <div className="stat-card"><h3>{workshops.length}</h3><p>Total workshops</p></div>
        <div className="stat-card"><h3>{registrations.length}</h3><p>Total registrations</p></div>
        <div className="stat-card"><h3>{totalSeats}</h3><p>Total available seats</p></div>
      </div>

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Workshop</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Organization</th>
            </tr>
          </thead>
          <tbody>
            {registrations.length ? registrations.map((entry) => (
              <tr key={entry.id}>
                <td>{entry.name}</td>
                <td>{entry.workshopTitle}</td>
                <td>{entry.email}</td>
                <td>{entry.phone}</td>
                <td>{entry.organization}</td>
              </tr>
            )) : (
              <tr>
                <td colSpan="5" className="empty-row">No registrations yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default Admin;