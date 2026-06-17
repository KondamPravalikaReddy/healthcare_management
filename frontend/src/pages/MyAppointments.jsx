import React, { useState, useEffect } from 'react'
import { appointmentAPI } from '../services/api'
import { FaCalendarCheck } from 'react-icons/fa'

function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAppointments()
  }, [])

  const loadAppointments = async () => {
    try {
      const patient = JSON.parse(localStorage.getItem('patient'))
      if (!patient) return
      
      const response = await appointmentAPI.getByPatient(patient.patientId)
      setAppointments(response.data)
    } catch (err) {
      console.error('Error loading appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return <div className="text-center mt-5">Loading...</div>

  return (
    <div className="container mt-5">
      <h2 className="mb-4">
        <FaCalendarCheck className="me-2" />
        My Appointments
      </h2>
      
      {appointments.length === 0 ? (
        <div className="alert alert-info">
          You have no appointments yet. Book an appointment to get started.
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-striped">
            <thead className="table-dark">
              <tr>
                <th>Appointment ID</th>
                <th>Doctor</th>
                <th>Date & Time</th>
                <th>Status</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {appointments.map((appointment) => (
                <tr key={appointment.appointmentId}>
                  <td>{appointment.appointmentId}</td>
                  <td>
                    {appointment.doctor?.firstName} {appointment.doctor?.lastName}
                  </td>
                  <td>
                    {new Date(appointment.appointmentDate).toLocaleDateString()}
                    <br />
                    {new Date(appointment.appointmentDate).toLocaleTimeString()}
                  </td>
                  <td>
                    <span className={`badge ${
                      appointment.status === 'CONFIRMED' ? 'bg-success' :
                      appointment.status === 'CANCELLED' ? 'bg-danger' :
                      'bg-warning'
                    }`}>
                      {appointment.status}
                    </span>
                  </td>
                  <td>{appointment.notes || 'N/A'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default MyAppointments