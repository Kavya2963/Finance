import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './CSRRegistration.css';


function CSRRegistration() {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const submit = async () => {
    const res = await axios.post('http://localhost:3001/users', {
      name,
      role: 'csr',
      status: 'registered'
    });
    navigate(`/status/${res.data.id}`);
  };

  return (
    <div className="container mt-5 csr-form">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-4 text-center">CSR Registration</h2>
        <input
          type="text"
          className="form-control mb-3"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Enter your name"
        />
        <button className="btn btn-primary w-100" onClick={submit}>
          Submit
        </button>
      </div>
    </div>
  );
}

export default CSRRegistration;
