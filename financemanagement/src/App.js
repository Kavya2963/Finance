import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserTypeSelection from './components/UserTypeSelection';
import CustomerRegistration from './components/CustomerRegistration';
import CSRRegistration from './components/CSRRegistration';
import AdminDashboard from './components/AdminDashboard';
import CardSelection from './components/CardSelection';
import PaymentPage from './components/PaymentPage';
import StatusPage from './components/StatusPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserTypeSelection />} />
        <Route path="/register/customer" element={<CustomerRegistration />} />
        <Route path="/register/csr" element={<CSRRegistration />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/cards/:id" element={<CardSelection />} />
        <Route path="/payment/:id" element={<PaymentPage />} />
        <Route path="/status/:id" element={<StatusPage />} />
      </Routes>
    </Router>
  );
}

export default App;
