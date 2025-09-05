import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useEffect, useState } from 'react';

function PaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [card, setCard] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:3001/applications/${id}`)
      .then(res => setCard(res.data.selectedCard));
  }, [id]);

  const pay = async () => {
    await axios.post('http://localhost:3001/payments', {
      userId: id,
      amount: card.fee
    });
    await axios.patch(`http://localhost:3001/applications/${id}`, {
      status: 'paid'
    });
    navigate(`/activation/${id}`);
  };

  return card ? (
    <div>
      <h2>Pay ₹{card.fee} for {card.type} Card</h2>
      <button onClick={pay}>Pay Now</button>
    </div>
  ) : <p>Loading...</p>;
}

export default PaymentPage;
