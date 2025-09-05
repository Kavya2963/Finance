import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css'; 

function CardSelection() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [cards, setCards] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:3001/users/${id}`).then(res => {
      if (res.data.status !== 'approved') {
        alert('Not approved yet');
        navigate(`/status/${id}`);
      } else {
        setUser(res.data);
      }
    });
    axios.get('http://localhost:3001/cards').then(res => setCards(res.data));
  }, [id, navigate]);

  const selectCard = async (card) => {
    await axios.patch(`http://localhost:3001/users/${id}`, {
      selectedCard: card,
      status: 'card_selected'
    });
    navigate(`/payment/${id}`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-primary">Select EMI Card</h2>
      <div className="row">
        {cards.map(card => (
          <div key={card.id} className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 className="card-title">{card.name}</h5>
                  <p className="card-text"><strong>Fee:</strong> ₹{card.fee}</p>
                  <p className="card-text"><strong>Limit:</strong> ₹{card.limit}</p>
                </div>
                <button className="btn btn-outline-primary mt-3" onClick={() => selectCard(card)}>
                  Choose
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CardSelection;
