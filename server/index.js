const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const db = require('./db');
const { getStore, saveStore } = require('./storeManager');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: '*' }));
app.use(express.json());

// 1. Health check & status
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    clinic: 'Anuradha Dental Clinic, Sector 25 Panchkula',
    doctor: 'Dr. Anuradha Sharma (BDS)',
    postgresConnected: db.getIsConnected(),
    timestamp: new Date().toISOString()
  });
});

// 2. PATIENTS API
app.get('/api/patients', async (req, res) => {
  try {
    if (db.getIsConnected()) {
      const result = await db.query('SELECT * FROM patients ORDER BY created_at DESC');
      return res.json(result.rows);
    }
  } catch (err) {
    console.error('Postgres error, falling back to store:', err.message);
  }

  const store = getStore();
  res.json(store.patients);
});

app.get('/api/patients/:id', async (req, res) => {
  const store = getStore();
  const patient = store.patients.find(p => p.id === req.params.id);
  if (!patient) return res.status(404).json({ error: 'Patient not found' });
  res.json(patient);
});

// Update patient tooth record
app.patch('/api/patients/:id/teeth', async (req, res) => {
  const { toothId, status, treatmentName, notes } = req.body;
  const store = getStore();
  const patient = store.patients.find(p => p.id === req.params.id);

  if (!patient) return res.status(404).json({ error: 'Patient not found' });

  if (!patient.teeth) patient.teeth = {};
  patient.teeth[toothId] = {
    id: toothId,
    status,
    treatmentName,
    notes,
    lastChecked: new Date().toISOString()
  };

  saveStore(store);
  res.json({ success: true, patient });
});

// Update patient queue status
app.patch('/api/patients/:id/queue', (req, res) => {
  const { queueStatus, waitMinutes } = req.body;
  const store = getStore();
  const patient = store.patients.find(p => p.id === req.params.id);

  if (!patient) return res.status(404).json({ error: 'Patient not found' });

  patient.queueStatus = queueStatus;
  if (waitMinutes !== undefined) patient.estimatedWaitMinutes = waitMinutes;

  saveStore(store);
  res.json({ success: true, patient });
});

// 3. APPOINTMENTS API
app.get('/api/appointments', async (req, res) => {
  const store = getStore();
  res.json(store.appointments);
});

app.post('/api/appointments', async (req, res) => {
  const { patientName, patientPhone, date, time, service, notes } = req.body;

  if (!patientName || !patientPhone) {
    return res.status(400).json({ error: 'Name and phone are required' });
  }

  const store = getStore();
  const id = `APT-${Math.floor(100 + Math.random() * 900)}`;

  const newAppointment = {
    id,
    patientName,
    patientPhone,
    date: date || '2026-11-30',
    time: time || '11:00 AM',
    service: service || 'General Consultation',
    status: 'pending',
    fee: 1500,
    paid: false,
    notes: notes || '',
    createdAt: new Date().toISOString()
  };

  store.appointments.unshift(newAppointment);

  // Check if patient profile exists; if not, auto-create
  let existingPatient = store.patients.find(p => p.phone === patientPhone);
  if (!existingPatient) {
    const newPatient = {
      id: `P-${Math.floor(200 + Math.random() * 800)}`,
      name: patientName,
      phone: patientPhone,
      age: 28,
      gender: 'Unspecified',
      bloodGroup: 'Unknown',
      medicalHistory: [notes || 'New patient online registration'],
      allergies: [],
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      queueStatus: 'not-checked-in',
      teeth: {},
      habits: { morningBrushing: true, nightBrushing: false, flossing: false, streakDays: 1 }
    };
    store.patients.push(newPatient);
  }

  saveStore(store);
  res.status(201).json({ success: true, appointment: newAppointment });
});

app.patch('/api/appointments/:id/status', (req, res) => {
  const { status } = req.body;
  const store = getStore();
  const apt = store.appointments.find(a => a.id === req.params.id);

  if (!apt) return res.status(404).json({ error: 'Appointment not found' });

  apt.status = status;
  saveStore(store);
  res.json({ success: true, appointment: apt });
});

// 4. DOCTOR TASKS & WELLNESS API
app.get('/api/doctor/tasks', (req, res) => {
  const store = getStore();
  res.json(store.doctorTasks);
});

app.post('/api/doctor/tasks', (req, res) => {
  const { title, category, priority } = req.body;
  const store = getStore();

  const newTask = {
    id: `T-${Date.now()}`,
    title,
    category: category || 'health',
    priority: priority || 'medium',
    completed: false,
    dueTime: 'Today'
  };

  store.doctorTasks.unshift(newTask);
  saveStore(store);
  res.status(201).json(newTask);
});

app.patch('/api/doctor/tasks/:id/toggle', (req, res) => {
  const store = getStore();
  const task = store.doctorTasks.find(t => t.id === req.params.id);

  if (!task) return res.status(404).json({ error: 'Task not found' });

  task.completed = !task.completed;
  saveStore(store);
  res.json({ success: true, task });
});

app.get('/api/doctor/wellness', (req, res) => {
  const store = getStore();
  res.json(store.doctorWellness);
});

app.patch('/api/doctor/wellness', (req, res) => {
  const store = getStore();
  store.doctorWellness = { ...store.doctorWellness, ...req.body };
  saveStore(store);
  res.json({ success: true, wellness: store.doctorWellness });
});

// Start Express server
app.listen(PORT, () => {
  console.log(`=======================================================`);
  console.log(`🚀 Anuradha Dental Clinic Backend is running on port ${PORT}`);
  console.log(`📍 URL: http://localhost:${PORT}`);
  console.log(`🏥 Practice: Sector 25, Panchkula`);
  console.log(`👩‍⚕️ Surgeon: Dr. Anuradha Sharma (BDS)`);
  console.log(`=======================================================`);
});
