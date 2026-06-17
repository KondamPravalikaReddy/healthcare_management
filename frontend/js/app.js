const API_URL = 'http://localhost:8080';

let allDoctors = [];
let allPatients = [];
let appointments = [];

async function loadDoctors() {
    const doctorsList = document.getElementById('doctors-list');
    if (!doctorsList) return;

    doctorsList.innerHTML = '<div class="loading">Loading doctors...</div>';

    try {
        const res = await fetch(`${API_URL}/api/doctors`, {
            method: 'GET',
            mode: 'cors'
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        allDoctors = Array.isArray(data.doctors) ? data.doctors : [];
        renderDoctors(allDoctors);
    } catch (err) {
        doctorsList.innerHTML = `<div class="error">Error: ${err.message}</div>`;
        console.error('loadDoctors', err);
    }
}

function renderDoctors(list) {
    const doctorsList = document.getElementById('doctors-list');
    doctorsList.innerHTML = '';

    if (!list.length) {
        doctorsList.innerHTML = '<p>No doctors found</p>';
        return;
    }

    list.forEach(doctor => doctorsList.appendChild(createDoctorCard(doctor)));
}

function createDoctorCard(doctor) {
    const card = document.createElement('div');
    card.className = 'doctor-card';
    card.innerHTML = `
        <h3>${doctor.firstName || ''} ${doctor.lastName || ''}</h3>
        <p><strong>Specialization:</strong> ${doctor.specialization || ''}</p>
        <p><strong>Phone:</strong> ${doctor.phone || ''}</p>
        <p><strong>Email:</strong> ${doctor.email || ''}</p>
        <p><strong>Experience:</strong> ${doctor.experienceYears || 0} years</p>
        <p><strong>Rating:</strong> ⭐ ${doctor.rating || 0}</p>
        <p><strong>Schedule:</strong> ${doctor.schedule || ''}</p>
        <span class="badge">Available</span>
        <button class="btn" style="margin-top: 10px;" onclick="bookAppointment(${doctor.doctorId})">Book Appointment</button>
    `;
    return card;
}

function searchDoctors() {
    const term = document.getElementById('search-input').value.trim().toLowerCase();
    const filtered = allDoctors.filter(d =>
        `${d.firstName || ''} ${d.lastName || ''}`.toLowerCase().includes(term) ||
        (d.specialization || '').toLowerCase().includes(term)
    );
    renderDoctors(filtered);
}

// async function bookAppointment(doctorId) {
//     const patientId = prompt('Enter patient ID');
//     if (!patientId) return;

//     const appointmentDate = prompt('Enter appointment date-time (YYYY-MM-DD HH:MM:SS)');
//     if (!appointmentDate) return;

//     try {
//         const res = await fetch(`${API_URL}/api/appointments`, {
//             method: 'POST',
//             mode: 'cors',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 patientId: Number(patientId),
//                 doctorId: Number(doctorId),
//                 appointmentDate
//             })
//         });

//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         const data = await res.json();
//         alert(data.message || 'Appointment booked successfully');
//     } catch (err) {
//         alert(`Booking failed: ${err.message}`);
//         console.error('bookAppointment', err);
//     }
// }

// async function bookAppointment(doctorId) {
//     const patientId = prompt('Enter patient ID');
//     if (!patientId) return;

//     const appointmentDate = prompt('Enter appointment date-time');
//     if (!appointmentDate) return;

//     console.log({
//         patientId,
//         doctorId,
//         appointmentDate
//     });

//     try {
//         const res = await fetch('http://localhost:8080/api/appointments', {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 patientId: parseInt(patientId),
//                 doctorId: parseInt(doctorId),
//                 appointmentDate
//             })
//         });

//         console.log("status:", res.status);

//         const text = await res.text();
//         console.log("response:", text);

//         alert("Success: " + text);

//     } catch (err) {
//         console.error(err);
//         alert("ERROR: " + err.message);
//     }
// }

async function bookAppointment(doctorId) {
    const patientId = prompt('Enter Patient ID');
    if (!patientId) return;

    const appointmentDate = prompt('Enter Appointment Date');
    if (!appointmentDate) return;

    appointments.push({
        patientId,
        doctorId,
        appointmentDate,
        status: 'Accepted'
    });

    localStorage.setItem(
        'appointments',
        JSON.stringify(appointments)
    );

    alert('Appointment booked successfully');
}
function addPatient() {
    const patient = {
        patientId: Date.now(),
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };

    allPatients.push(patient);
    renderPatients(allPatients);

    document.getElementById('patient-form').reset();

    alert('Patient added successfully (demo mode)');
}
async function loadPatients() {
    const patientsList = document.getElementById('patients-list');
    if (!patientsList) return;

    patientsList.innerHTML = '<div class="loading">Loading patients...</div>';

    try {
        const res = await fetch(`${API_URL}/api/patients`, {
            method: 'GET',
            mode: 'cors'
        });

        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        allPatients = Array.isArray(data.patients) ? data.patients : [];
        renderPatients(allPatients);
    } catch (err) {
        patientsList.innerHTML = `<div class="error">Error: ${err.message}</div>`;
        console.error('loadPatients', err);
    }
}

function renderPatients(list) {
    const patientsList = document.getElementById('patients-list');
    patientsList.innerHTML = '';

    if (!list.length) {
        patientsList.innerHTML = '<p>No patients found</p>';
        return;
    }

    list.forEach(patient => patientsList.appendChild(createPatientCard(patient)));
}

function createPatientCard(patient) {
    const card = document.createElement('div');
    card.className = 'patient-card';
    card.innerHTML = `
        <h3>${patient.firstName || ''} ${patient.lastName || ''}</h3>
        <p><strong>DOB:</strong> ${patient.dob || ''}</p>
        <p><strong>Gender:</strong> ${patient.gender || ''}</p>
        <p><strong>Phone:</strong> ${patient.phone || ''}</p>
        <p><strong>Email:</strong> ${patient.email || ''}</p>
        <button class="btn" style="margin-top: 10px;" onclick="viewPatientDetails(${patient.patientId})">View Details</button>
    `;
    return card;
}

function viewPatientDetails(patientId) {
    alert(`Patient ID: ${patientId}`);
}

function addPatient() {
    const patient = {
        patientId: Date.now(),
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        dob: document.getElementById('dob').value,
        gender: document.getElementById('gender').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value
    };

    allPatients.push(patient);

    renderPatients(allPatients);

    document.getElementById('patient-form').reset();

    alert('Patient added successfully');
}