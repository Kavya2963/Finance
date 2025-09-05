import { useEffect, useState } from 'react';
import axios from 'axios';
import './style.css'; 

function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/users')
      .then(res => setUsers(res.data.filter(u => u.role === 'customer')));
  }, []);

  const approve = async (id) => {
    await axios.patch(`http://localhost:3001/users/${id}`, { status: 'approved' });
    alert('Customer approved!');
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">Admin Dashboard</h2>
      {users.map(u => (
        <div key={u.id} className="card mb-3 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">{u.name}</h5>
            <p className="card-text">
              <strong>Status:</strong> <span className={`badge ${
                u.status === 'approved' ? 'bg-success' :
                u.status === 'rejected' ? 'bg-danger' : 'bg-warning text-dark'
              }`}>{u.status}</span>
            </p>
            <p className="card-text"><strong>ID Proof:</strong> {u.idProof}</p>
            <p className="card-text"><strong>Address Proof:</strong> {u.addressProof}</p>
            <p className="card-text"><strong>Income Certificate:</strong> {u.incomeCert}</p>
            {u.status === 'pending' && (
              <button className="btn btn-outline-success" onClick={() => approve(u.id)}>
                Approve
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;
