import React from 'react'
import { Link } from 'react-router-dom'
import { FaUser, FaCalendarCheck, FaStethoscope } from 'react-icons/fa'

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6">
              <h1 className="display-4 fw-bold text-primary">
                Welcome to HealthCare App
              </h1>
              <p className="lead mt-3">
                Book appointments with top doctors, manage your health records, 
                and get personalized healthcare services.
              </p>
              <div className="mt-4">
                <Link to="/register" className="btn btn-primary btn-lg me-3">
                  <FaUser className="me-2" />
                  Register Now
                </Link>
                <Link to="/login" className="btn btn-outline-primary btn-lg">
                  Login
                </Link>
              </div>
            </div>
            <div className="col-md-6 text-center">
              <img 
                src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=500" 
                alt="Healthcare" 
                className="img-fluid rounded"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5">Our Features</h2>
          <div className="row">
            <div className="col-md-4 text-center mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <FaCalendarCheck className="fa-3x text-primary mb-3" style={{ fontSize: '3rem' }} />
                  <h className="card-title h4">Easy Appointment Booking</h>
                  <p className="card-text">
                    Book appointments with your preferred doctors in just a few clicks.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4 text-center mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <FaStethoscope className="text-primary mb-3" style={{ fontSize: '3rem' }} />
                  <h className="card-title h4">Top Doctors</h>
                  <p className="card-text">
                    Access to experienced doctors across various specializations.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-4 text-center mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <FaUser className="text-primary mb-3" style={{ fontSize: '3rem' }} />
                  <h className="card-title h4">Personal Health Profile</h>
                  <p className="card-text">
                    Manage your health records and appointment history easily.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-primary text-white py-5">
        <div className="container">
          <h2 className="text-center mb-5">How It Works</h2>
          <div className="row">
            <div className="col-md-3 text-center">
              <div className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                1
              </div>
              <h5>Register/Login</h5>
              <p>Create your account or login to existing account</p>
            </div>
            <div className="col-md-3 text-center">
              <div className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                2
              </div>
              <h5>Find Doctor</h5>
              <p>Browse doctors by specialization or name</p>
            </div>
            <div className="col-md-3 text-center">
              <div className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                3
              </div>
              <h5>Book Appointment</h5>
              <p>Select date and time for your appointment</p>
            </div>
            <div className="col-md-3 text-center">
              <div className="bg-white text-primary rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                   style={{ width: '80px', height: '80px', fontSize: '2rem' }}>
                4
              </div>
              <h5>Visit Doctor</h5>
              <p>Meet your doctor and get treatment</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home