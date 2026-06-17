import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { doctorAPI } from '../services/api'
import { FaStethoscope } from 'react-icons/fa'

function Doctors() {
  const [doctors, setDoctors] = useState([])
  const [specializations, setSpecializations] = useState([])
  const [selectedSpecialization, setSelectedSpecialization] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDoctors()
  }, [])

  const loadDoctors = async () => {
    try {
      const response = await doctorAPI.getAll()
      setDoctors(response.data)
      
      // Extract unique specializations
      const specs = [...new Set(response.data.map(d => d.specialization))]
      setSpecializations(specs)
    } catch (err) {
      console.error('Error loading doctors:', err)
    } finally {
      setLoading(false)
    }
  }

  const filterBySpecialization = async () => {
    if (!selectedSpecialization) {
      loadDoctors()
      return
    }
    
    try {
      const response = await doctorAPI.getBySpecialization(selectedSpecialization)
      setDoctors(response.data)
    } catch (err) {
      console.error('Error filtering doctors:', err)
    }
  }

  useEffect(() => {
    filterBySpecialization()
  }, [selectedSpecialization])

  if (loading) return <div className="text-center mt-5">Loading...</div>

  return (
    <div className="container mt-5">
      <h2 className="mb-4">
        <FaStethoscope className="me-2" />
        Find Doctors
      </h2>
      
      {/* Filter by Specialization */}
      <div className="mb-4">
        <label className="form-label">Filter by Specialization:</label>
        <select
          className="form-select"
          value={selectedSpecialization}
          onChange={(e) => setSelectedSpecialization(e.target.value)}
        >
          <option value="">All Specializations</option>
          {specializations.map((spec) => (
            <option key={spec} value={spec}>{spec}</option>
          ))}
        </select>
      </div>
      
      {/* Doctors List */}
      <div className="row">
        {doctors.length === 0 ? (
          <div className="col-12 text-center">
            <p>No doctors found</p>
          </div>
        ) : (
          doctors.map((doctor) => (
            <div className="col-md-4 mb-4" key={doctor.doctorId}>
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">
                    {doctor.firstName} {doctor.lastName}
                  </h5>
                  <p className="card-text">
                    <strong>Specialization:</strong> {doctor.specialization}
                  </p>
                  <p className="card-text">
                    <strong>Experience:</strong> {doctor.experienceYears} years
                  </p>
                  <p className="card-text">
                    <strong>Rating:</strong> {doctor.rating || 'N/A'}
                  </p>
                  <p className="card-text">
                    <strong>Email:</strong> {doctor.email}
                  </p>
                  <p className="card-text">
                    <strong>Phone:</strong> {doctor.phone}
                  </p>
                  <Link 
                    to="/book-appointment" 
                    className="btn btn-primary"
                    onClick={() => localStorage.setItem('selectedDoctor', JSON.stringify(doctor))}
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Doctors