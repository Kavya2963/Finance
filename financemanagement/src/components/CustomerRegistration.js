import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './CustomerRegistration.css';
import './style.css'; // Import your global styles


function CustomerRegistration() {
  const [form, setForm] = useState({
    name: '',
    contact: '',
    income: '',
    idProof: '',
    addressProof: '',
    incomeCert: ''
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: false }));
  };

  const validateFields = () => {
    const newErrors = {};
    let hasError = false;

    // Name: at least 2 characters, only letters and spaces
    if (!form.name.trim() || !/^[A-Za-z\s]{2,}$/.test(form.name)) {
      newErrors.name = 'Please enter a valid name (letters only, min 2 characters)';
      hasError = true;
    }

    // Contact: must be a 10-digit number
    if (!/^\d{10}$/.test(form.contact)) {
      newErrors.contact = 'Please enter a valid 10-digit mobile number';
      hasError = true;
    }

    // Income: must be a number ≥ 5000
    const incomeValue = parseFloat(form.income);
    if (isNaN(incomeValue) || incomeValue < 5000) {
      newErrors.income = 'Income must be a number greater than ₹5000';
      hasError = true;
    }

    // Other fields: required
    ['idProof', 'addressProof', 'incomeCert'].forEach(field => {
      if (!form[field].trim()) {
        newErrors[field] = 'This field is required';
        hasError = true;
      }
    });

    setErrors(newErrors);
    return !hasError;
  };

  const submit = async () => {
    if (!validateFields()) {
      alert('Please correct the highlighted errors.');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3001/users', {
        ...form,
        role: 'customer',
        status: 'pending'
      });
      navigate(`/status/${res.data.id}`);
    } catch (err) {
      alert('Submission failed. Please try again.');
      console.error(err);
    }
  };

  return (
    <div className="container mt-5 customer-form">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-4 text-center text-primary">Customer Registration</h2>
        <form>
          <div className="mb-3">
            <input
              name="name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="Name"
              onChange={handleChange}
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          <div className="mb-3">
            <input
              name="contact"
              className={`form-control ${errors.contact ? 'is-invalid' : ''}`}
              placeholder="Contact"
              onChange={handleChange}
            />
            {errors.contact && <div className="invalid-feedback">{errors.contact}</div>}
          </div>

          <div className="mb-3">
            <input
              name="income"
              className={`form-control ${errors.income ? 'is-invalid' : ''}`}
              placeholder="Income"
              onChange={handleChange}
            />
            {errors.income && <div className="invalid-feedback">{errors.income}</div>}
          </div>

          <div className="mb-3">
            <input
              name="idProof"
              className={`form-control ${errors.idProof ? 'is-invalid' : ''}`}
              placeholder="ID Proof URL"
              onChange={handleChange}
            />
            {errors.idProof && <div className="invalid-feedback">{errors.idProof}</div>}
          </div>

          <div className="mb-3">
            <input
              name="addressProof"
              className={`form-control ${errors.addressProof ? 'is-invalid' : ''}`}
              placeholder="Address Proof URL"
              onChange={handleChange}
            />
            {errors.addressProof && <div className="invalid-feedback">{errors.addressProof}</div>}
          </div>

          <div className="mb-3">
            <input
              name="incomeCert"
              className={`form-control ${errors.incomeCert ? 'is-invalid' : ''}`}
              placeholder="Income Certificate URL"
              onChange={handleChange}
            />
            {errors.incomeCert && <div className="invalid-feedback">{errors.incomeCert}</div>}
          </div>

          <button type="button" className="btn btn-primary w-100" onClick={submit}>
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomerRegistration;
