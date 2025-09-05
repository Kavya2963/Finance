import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

function CardSelection() {
  const [cards, setCards] = useState([]);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3001/cards')
      .then(res => setCards(res.data));
  }, []);

  const selectCard = async (card) => {
    await axios.patch(`http://localhost:3001/applications/${id}`, {
      selectedCard: card,
      status: 'card_selected'
    });
    navigate(`/payment/${id}`);
  };

  return (
    <div>
      <h2>Select EMI Card</h2>
      {cards.map(card => (
        <div key={card.id}>
          <h3>{card.type}</h3>
          <p>Limit: ₹{card.limit}</p>
          <p>Fee: ₹{card.fee}</p>
          <button onClick={() => selectCard(card)}>Choose</button>
        </div>
      ))}
    </div>
  );
}

export default CardSelection;
