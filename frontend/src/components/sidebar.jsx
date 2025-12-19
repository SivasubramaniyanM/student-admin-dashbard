import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSidebar } from './SidebarContext';
import { BiHome, BiBookAlt, BiMessage, BiSolidReport, BiStats, BiTask, BiHelpCircle } from 'react-icons/bi';
import './style/sidebar.css';

function Sidebar({ onLogout }) {
  const { setCurrentTitle } = useSidebar();
  const location = useLocation(); // Get current path
  const navigate = useNavigate(); // Use navigate hook to redirect

  const handleLogout = () => {
    onLogout(); // Call logout function passed from App
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <div className="menu">
      <div className="logo">
        <BiBookAlt className="icon" />
        <h2>logicFirst</h2>
      </div>
      <div className="menu--list">
        <Link
          to="/"
          className={`item ${location.pathname === '/' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Dashboard"); }}
        >
          <BiHome className="icon" />
          Home
        </Link>
        <Link
          to="/assignment"
          className={`item ${location.pathname === '/assignment' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Assignments"); }}
        >
          <BiTask className="icon" />
          Work
        </Link>
        <Link
          to="/report"
          className={`item ${location.pathname === '/report' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Report"); }}
        >
          <BiSolidReport className="icon" />
          Report
        </Link>
        <Link
          to="/stats"
          className={`item ${location.pathname === '/stats' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Stats"); }}
        >
          <BiStats className="icon" />
          Statistics
        </Link>
        <Link
          to="/message"
          className={`item ${location.pathname === '/message' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Message"); }}
        >
          <BiMessage className="icon" />
          Message
        </Link>
        <Link
          to="/Courses"
          className={`item ${location.pathname === '/Courses' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("Courses"); }}
        >
          <BiHelpCircle className="icon" />
          Courses
        </Link>
        <Link
          to="/StudentTable"
          className={`item ${location.pathname === '/StudentTable' ? 'active' : ''}`}
          onClick={() => { setCurrentTitle("StudentTable"); }}
        >
          <BiHelpCircle className="icon" />
          StudentTable
        </Link>
        
        {/* Log out button */}
        <button className={`item ${location.pathname === '/logout' ? 'active' : ''}`} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
