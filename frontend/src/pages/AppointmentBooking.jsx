import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { doctorAPI, appointmentAPI } from '../services/api'
import { FaCalendarCheck } from 'react-icons/fa'

function AppointmentBooking() {
  const navigate = useNavigate()
  const [doctors, setDoctors] = useState([])
  const [selectedDoctor, setSelectedDoctor] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [appointmentTime, setAppointmentTime] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // Check if doctor is pre-selected
    const storedDoctor = localStorage.getItem('selectedDoctor')
    if (storedDoctor) {
      const doctor = JSON.parse(storedDoctor)
      setSelectedDoctor(doctor.doctorId)
      localStorage.removeItem('selectedDoctor')
    }
    
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.getAll()
      setDoctors(response.data)
    } catch (err) {
      console.error('Error loading doctors:', err)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const patient = JSON.parse(localStorage.getItem('patient'))
      if (!patient) {
        setError('Please login first')
        navigate('/login')
        return
      }

      const appointmentData = {
        patientId: patient.patientId,
        doctorId: parseInt(selectedDoctor),
        appointmentDate: `${appointmentDate}T${appointmentTime}`,
        status: 'PENDING',
        notes: notes
      }

      await appointmentAPI.book(appointmentData)
      navigate('/my-appointments')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-5">
      <h2 className="mb-4">
        <FaCalendarCheck className="me-2" />
        Book Appointment
      </h2>
      
      <div className="card">
        <div className="card-body">
          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Select Doctor</label>
              <select
                className="form-select"
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                required
              >
                <option value="">Choose a doctor</option>
                {doctors.map((doctor) => (
                  <option key={doctor.doctorId} value={doctor.doctorId}>
                    {doctor.firstName} {doctor.lastName} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>
            
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  required
                />
              </div>
              
              <div className="col-md-6 mb-3">
                <label className="form-label">Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                  required
                />
              </div>
            </div>
            
            <div className="mb-3">
              <label className="form-label">Notes (Optional)</label>
              <textarea
                className="form-control"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Booking...' : 'Book Appointment'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default AppointmentBooking