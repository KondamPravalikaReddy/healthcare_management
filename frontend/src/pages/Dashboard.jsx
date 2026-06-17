import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { patientAPI, appointmentAPI } from '../services/api'
import { FaCalendarCheck, FaUser, FaStethoscope } from 'react-icons/fa'

function Dashboard() {
  const [patient, setPatient] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const storedPatient = localStorage.getItem('patient')
    if (storedPatient) {
      setPatient(JSON.parse(storedPatient))
      loadAppointments(JSON.parse(storedPatient).patientId)
    }
    setLoading(false)
  }, [])

  const loadAppointments = async (patientId) {
    try {
      const response = await appointmentAPI.getByPatient(patientId)
      setAppointments(response.data)
    } catch (err) {
      console.error('Error loading appointments:', err)
    }
  }

  if (loading) return <div className="text-center mt-5">Loading...</div>
  if (!patient) return <div className="text-center mt-5">Please login first</div>

  return (
    <div className="container mt-5">
      <h2 className="mb-4">Dashboard</h2>
      
      <div className="row">
        {/* Patient Info */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                <FaUser className="me-2" />
                My Profile
              </h5>
              <p className="card-text">
                <strong>Name:</strong> {patient.firstName} {patient.lastName}
              </p>
              <p className="card-text">
                <strong>Email:</strong> {patient.email}
              </p>
              <p className="card-text">
                <strong>Phone:</strong> {patient.phone}
              </p>
              <p className="card-text">
                <strong>DOB:</strong> {patient.dob}
              </p>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">Quick Actions</h5>
              <Link to="/book-appointment" className="btn btn-primary mb-2">
                <FaCalendarCheck className="me-2" />
                Book Appointment
              </Link>
              <Link to="/doctors" className="btn btn-outline-primary mb-2">
                <FaStethoscope className="me-2" />
                View Doctors
              </Link>
              <Link to="/my-appointments" className="btn btn-outline-secondary">
                My Appointments
              </Link>
            </div>
          </div>
        </div>
        
        {/* Recent Appointments */}
        <div className="col-md-4 mb-4">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">
                <FaCalendarCheck className="me-2" />
                Recent Appointments
              </h5>
              {appointments.length === 0 ? (
                <p className="card-text text-muted">No appointments yet</p>
              ) : (
                <div className="list-group">
                  {appointments.slice(0, 3).map((appointment) => (
                    <div className="list-group-item" key={appointment.appointmentId}>
                      <p className="mb-1">
                        <strong>Date:</strong> {new Date(appointment.appointmentDate).toLocaleDateString()}
                      </p>
                      <p className="mb-1">
                        <strong>Status:</strong> {appointment.status}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard