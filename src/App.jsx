import { useEffect, useMemo, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Workshops from './pages/Workshops';
import Details from './pages/Details';
import Register from './pages/Register';
import Confirmation from './pages/Confirmation';
import Admin from './pages/Admin';
import { categories, workshopsData } from './data';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('');
  const [registrations, setRegistrations] = useState(() => {
    const saved = localStorage.getItem('workshopRegistrations');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('workshopRegistrations', JSON.stringify(registrations));
  }, [registrations]);

  const filteredWorkshops = useMemo(() => {
    return workshopsData.filter((workshop) => {
      const matchesSearch = `${workshop.title} ${workshop.speaker}`.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || workshop.category === categoryFilter;
      const matchesDate = !dateFilter || workshop.date === dateFilter;
      return matchesSearch && matchesCategory && matchesDate;
    });
  }, [searchTerm, categoryFilter, dateFilter]);

  const handleRegister = (registration) => {
    setRegistrations((prev) => [registration, ...prev]);
  };

  return (
    <div className="app-shell">
      <Navbar registrationCount={registrations.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home featuredWorkshops={workshopsData.slice(0, 3)} />} />
          <Route
            path="/workshops"
            element={
              <Workshops
                workshops={filteredWorkshops}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                categoryFilter={categoryFilter}
                setCategoryFilter={setCategoryFilter}
                dateFilter={dateFilter}
                setDateFilter={setDateFilter}
                categories={categories}
              />
            }
          />
          <Route path="/workshops/:id" element={<Details workshops={workshopsData} />} />
          <Route path="/register/:id" element={<Register workshops={workshopsData} onRegister={handleRegister} />} />
          <Route path="/confirmation" element={<Confirmation registrations={registrations} />} />
          <Route path="/admin" element={<Admin registrations={registrations} workshops={workshopsData} />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;