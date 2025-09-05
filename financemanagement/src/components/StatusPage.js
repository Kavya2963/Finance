import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './style.css'; 

function StatusPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/users/${id}`).then(res => {
      setUser(res.data);
      if (res.data.status === 'approved') {
        navigate(`/cards/${id}`);
      }
    });
  }, [id, navigate]);

  return (
    <div className="container mt-5 status-page">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-4 text-center">User Status</h2>
        {user ? (
          <>
            <p className="fs-5 text-center">
              <strong>{user.name}</strong> ({user.role}) - <span className="text-primary">{user.status}</span>
            </p>
            {user.status === 'pending' && <p className="text-warning text-center">⏳ Waiting for admin approval.</p>}
            {user.status === 'card_selected' && <p className="text-info text-center">💳 Card selected. Proceed to payment.</p>}
            {user.status === 'activated' && (
              <p className="text-success text-center">
                🎉 Card Activated! <br />
                <strong>Credit Limit:</strong> ₹{user.creditLimit}
              </p>
            )}
          </>
        ) : (
          <p className="text-center">Loading user details...</p>
        )}
      </div>
    </div>
  );
}

export default StatusPage;
