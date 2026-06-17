import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser, FaCalendarCheck, FaDoctor } from 'react-icons/fa'

function Navbar() {
  const navigate = useNavigate()
  const [patient, setPatient] = useState(null)

  useEffect(() => {
    const storedPatient = localStorage.getItem('patient')
    if (storedPatient) {
      setPatient(JSON.parse(storedPatient))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('patient')
    setPatient(null)
    navigate('/')
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <FaDoctor className="me-2" />
          HealthCare App
        </Link>
        
        <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            
            {patient ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/doctors">Doctors</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/book-appointment">Book Appointment</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/my-appointments">My Appointments</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">Dashboard</Link>
                </li>
                <li className="nav-item">
                  <button className="btn btn-outline-light" onClick={handleLogout}>
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">Login</Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register">Register</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar