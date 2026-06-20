import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  organization: '',
  year: '',
  notes: ''
};

function RegistrationForm({ workshop, onRegister }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const validationRules = useMemo(() => ({
    name: !formData.name.trim() ? 'Name is required.' : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email) ? 'Enter a valid email address.' : '',
    phone: !/^[6-9]\d{9}$/.test(formData.phone) ? 'Enter a valid 10-digit phone number.' : '',
    organization: !formData.organization.trim() ? 'College or company is required.' : ''
  }), [formData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = Object.fromEntries(
      Object.entries(validationRules).filter(([, value]) => value)
    );

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const registration = {
      id: Date.now(),
      workshopId: workshop.id,
      workshopTitle: workshop.title,
      date: workshop.date,
      time: workshop.time,
      venue: workshop.venue,
      speaker: workshop.speaker,
      ...formData,
      submittedAt: new Date().toLocaleString()
    };

    onRegister(registration);
    setShowSuccess(true);

    setTimeout(() => {
      navigate('/confirmation', { state: { registration } });
    }, 1400);
  };

  return (
    <>
      <form className="registration-form" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <label>
            Full Name *
            <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </label>

          <label>
            Email Address *
            <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </label>

          <label>
            Phone Number *
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="10-digit mobile number" />
            {errors.phone && <span className="error-text">{errors.phone}</span>}
          </label>

          <label>
            College / Company *
            <input type="text" name="organization" value={formData.organization} onChange={handleChange} placeholder="Enter college or company name" />
            {errors.organization && <span className="error-text">{errors.organization}</span>}
          </label>

          <label>
            Year / Role
            <input type="text" name="year" value={formData.year} onChange={handleChange} placeholder="Example: 3rd Year / Frontend Intern" />
          </label>

          <label>
            Notes
            <textarea name="notes" value={formData.notes} onChange={handleChange} rows="4" placeholder="Any goals or special requirements?" />
          </label>
        </div>

        <button className="btn btn-primary submit-btn" type="submit">Confirm Registration</button>
      </form>

      {showSuccess && (
        <div className="success-popup" role="alert">
          <div className="success-card">
            <div className="success-icon">✓</div>
            <h3>Registration Successful</h3>
            <p>Your seat for {workshop.title} has been reserved.</p>
          </div>
        </div>
      )}
    </>
  );
}

export default RegistrationForm;