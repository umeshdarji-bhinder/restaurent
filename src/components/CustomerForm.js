import React, { useState } from 'react';
import './CustomerForm.css';

const CustomerForm = ({ onChange, onClose }) => {
  const [details, setDetails] = useState({
    name: '', tableNo: '', phone: '', email: '', dob: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...details, [name]: value };
    setDetails(updated);
    onChange(updated);
  };

  return (
    <div className="customer-form-wrapper">
      <div className="customer-form">
        <div className="form-header">
          <h2>🍽 Customer KOT Details</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <input name="name" placeholder="Customer Name" value={details.name} onChange={handleChange} />
        <input name="tableNo" placeholder="Table Number" value={details.tableNo} onChange={handleChange} />
        <input name="phone" placeholder="Phone Number" value={details.phone} onChange={handleChange} />
        <input name="email" placeholder="Email" value={details.email} onChange={handleChange} />
        <label className="dob-label">Date of Birth</label>
        <input type="date" name="dob" value={details.dob} onChange={handleChange} />

        <button className="submit-btn">Continue</button>
      </div>
    </div>
  );
};

export default CustomerForm;
