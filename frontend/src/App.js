import './App.css';
import Sidebar from './components/sidebar';
import Content from './components/content/content';
import Report from './components/report/report';
import Assignment from './components/assignment/assignment';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SidebarProvider } from './components/SidebarContext';
import Message from './components/message/message';
import Stats from './components/stats/Stats';
import Courses from './components/courses/Courses';
import Login from './components/auth/login';
import Sign from './components/auth/sign';
import AddStudent from './components/student/AddStudent';
import StudentTable from './components/student/StudentTable';
import { ToastContainer } from 'react-toastify';
import { useState, useEffect } from 'react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check login status on page load
  useEffect(() => {
    const storedLoginStatus = localStorage.getItem('isLoggedIn');
    setIsLoggedIn(storedLoginStatus === 'true');
  }, []);

  const handleLogin = () => {
    localStorage.setItem('isLoggedIn', 'true');
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
  };

  return (
    <SidebarProvider>
      <BrowserRouter>
        <ToastContainer />
        <div className="dashboard">
          {isLoggedIn && <Sidebar onLogout={handleLogout} />}
          <div className="dashboard--content">
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login onLogin={handleLogin} />} />
              <Route path="/sign" element={<Sign />} />

              {/* Protected Routes */}
              <Route
                path="/"
                element={isLoggedIn ? <Content /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/assignment"
                element={isLoggedIn ? <Assignment /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/report"
                element={isLoggedIn ? <Report /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/message"
                element={isLoggedIn ? <Message /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/stats"
                element={isLoggedIn ? <Stats /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/courses"
                element={isLoggedIn ? <Courses /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/AddStudent"
                element={isLoggedIn ? <AddStudent /> : <Navigate to="/login" replace />}
              />
              <Route
                path="/StudentTable"
                element={isLoggedIn ? <StudentTable /> : <Navigate to="/login" replace />}
              />

              {/* Redirect all other routes to login */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </SidebarProvider>
  );
}

export default App;
