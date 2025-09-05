import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CustomerForm() {
  const [formData, setFormData] = useState({
    name: '',
    contact: '',
    income: '',
    idProof: '',
    addressProof: '',
    incomeCert: ''
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.post('http://localhost:3001/applications', {
      ...formData,
      status: 'pending'
    });
    navigate(`/card-selection/${res.data.id}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="contact" placeholder="Contact" onChange={handleChange} required />
      <input name="income" placeholder="Income" onChange={handleChange} required />
      <input name="idProof" placeholder="ID Proof URL" onChange={handleChange} required />
      <input name="addressProof" placeholder="Address Proof URL" onChange={handleChange} required />
      <input name="incomeCert" placeholder="Income Certificate URL" onChange={handleChange} required />
      <button type="submit">Submit</button>
    </form>
  );
}

export default CustomerForm;
