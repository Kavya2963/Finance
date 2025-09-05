import { useNavigate } from 'react-router-dom';
import './UserTypeSelection.css';
import './style.css'; 
function UserTypeSelection() {
  const navigate = useNavigate();

  const handleCustomerClick = () => {
    navigate('/register/customer');
  };

  const handleCSRClick = () => {
    alert('Unauthorized: You are not allowed to register as a CSR');
  };

  return (
    <div className="container mt-5 user-type-selection">
      <div className="card p-4 shadow-sm text-center">
        <h2 className="mb-4">Select User Type</h2>
        <div className="d-grid gap-3">
          <button
            className="btn btn-outline-primary"
            onClick={handleCustomerClick}
          >
            Customer
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={handleCSRClick}
          >
            CSR
          </button>
        </div>
      </div>
    </div>
  );
}

export default UserTypeSelection;
