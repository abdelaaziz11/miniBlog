import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Admin.css'

const Admin = ({onLogout}) => {
    const navigate = useNavigate();
    const handleDeconnecter = (e) => {
        e.preventDefault();
        onLogout();
        navigate('/login', { replace: true });
    }

  return (
    <div className='admin'>
        <h2>Admin Dashboard</h2>
        <p>Cette zone est protégée.</p>
        <ul>
          <li><Link to={"/profile"}>profile</Link></li>
        </ul>
        <button onClick={handleDeconnecter}>Se déconnecter</button>
    </div>
  )
}

export default Admin