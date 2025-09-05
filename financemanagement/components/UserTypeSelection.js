import { useNavigate } from 'react-router-dom';

function UserTypeSelection() {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Select User Type</h2>
      <button onClick={() => navigate('/register/customer')}>Customer</button>
      <button onClick={() => alert('CSR form not implemented')}>CSR</button>
    </div>
  );
}

export default UserTypeSelection;
