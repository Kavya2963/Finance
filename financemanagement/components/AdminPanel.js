import { useEffect, useState } from 'react';
import axios from 'axios';

function AdminPanel() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3001/applications')
      .then(res => setApplications(res.data));
  }, []);

  const approve = async (id) => {
    await axios.patch(`http://localhost:3001/applications/${id}`, { status: 'approved' });
    setApplications(applications.map(app => app.id === id ? { ...app, status: 'approved' } : app));
  };

  return (
    <div>
      <h2>Admin Panel</h2>
      {applications.map(app => (
        <div key={app.id}>
          <p>{app.name} - {app.status}</p>
          {app.status === 'pending' && <button onClick={() => approve(app.id)}>Approve</button>}
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;
