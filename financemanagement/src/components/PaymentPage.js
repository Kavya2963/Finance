import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './style.css'; 

function PaymentPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [upiId, setUpiId] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isPaying, setIsPaying] = useState(false);

  useEffect(() => {
    axios.get(`http://localhost:3001/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error('Error fetching user:', err));
  }, [id]);

  const handlePayment = async () => {
    if (!acceptedTerms) {
      alert('Please accept the terms and conditions.');
      return;
    }

    if (paymentMethod === 'UPI' && !upiId) {
      alert('Please enter a valid UPI ID.');
      return;
    }

    setIsPaying(true);

    setTimeout(async () => {
      try {
        await axios.post('http://localhost:3001/payments', {
          userId: id,
          amount: user.selectedCard.fee,
          method: paymentMethod,
          upiId: paymentMethod === 'UPI' ? upiId : null
        });

        await axios.patch(`http://localhost:3001/users/${id}`, {
          status: 'activated',
          creditLimit: user.selectedCard.limit
        });

        alert('Payment successful! Your EMI card is now active.');
        navigate(`/status/${id}`);
      } catch (err) {
        alert('Payment failed. Please try again.');
        console.error(err);
      } finally {
        setIsPaying(false);
      }
    }, 2000);
  };

  if (!user || !user.selectedCard) return <p className="text-center mt-5">Loading payment details...</p>;

  const { selectedCard } = user;

  return (
    <div className="container mt-5 payment-page">
      <div className="card p-4 shadow-sm">
        <h2 className="mb-4 text-center">Pay for {selectedCard.name} Card</h2>
        <ul className="list-group mb-3">
          <li className="list-group-item"><strong>Joining Fee:</strong> ₹{selectedCard.fee}</li>
          <li className="list-group-item"><strong>Credit Limit:</strong> ₹{selectedCard.limit}</li>
          <li className="list-group-item"><strong>EMI (12 months):</strong> ₹{(selectedCard.fee / 12).toFixed(2)} / month</li>
        </ul>

        <div className="mb-3">
          <label className="form-label"><strong>Payment Method:</strong></label>
          <select className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="UPI">UPI</option>
            <option value="Card">Credit/Debit Card</option>
            <option value="NetBanking">Net Banking</option>
          </select>
        </div>

        {paymentMethod === 'UPI' && (
          <div className="mb-3">
            <label className="form-label">Enter UPI ID:</label>
            <input
              type="text"
              className="form-control"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
            />
          </div>
        )}

        <div className="form-check mb-3">
          <input
            className="form-check-input"
            type="checkbox"
            checked={acceptedTerms}
            onChange={() => setAcceptedTerms(!acceptedTerms)}
            id="termsCheck"
          />
          <label className="form-check-label" htmlFor="termsCheck">
            I accept the Terms & Conditions
          </label>
        </div>

        <button
          className="btn btn-primary w-100"
          onClick={handlePayment}
          disabled={!acceptedTerms || isPaying}
        >
          {isPaying ? 'Processing Payment...' : 'Pay & Activate'}
        </button>
      </div>
    </div>
  );
}

export default PaymentPage;
