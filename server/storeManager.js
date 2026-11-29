const fs = require('fs');
const path = require('path');

const STORE_PATH = path.join(__dirname, 'store.json');

// Default initial state
const defaultStore = {
  patients: [
    {
      id: "P-101",
      name: "Rohan Kapoor",
      age: 29,
      gender: "Male",
      phone: "+91 98201 44521",
      email: "rohan.kapoor@example.com",
      bloodGroup: "O+",
      medicalHistory: ["Mild Asthma", "No prior surgeries"],
      allergies: ["Penicillin"],
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      queueStatus: "with-doctor",
      queueNumber: 1,
      estimatedWaitMinutes: 0,
      teeth: {},
      habits: { morningBrushing: true, nightBrushing: true, flossing: false, streakDays: 14 },
      comfortPreferences: {
        fearLevel: "medium",
        triggers: ["Drill vibration", "Needle sensation"],
        preferredMusic: "Soft Acoustic / Instrumental",
        prefersExplanationFirst: true,
        requestCalmingBreaks: true
      }
    },
    {
      id: "P-102",
      name: "Ananya Iyer",
      age: 24,
      gender: "Female",
      phone: "+91 98450 12890",
      email: "ananya.iyer@example.com",
      bloodGroup: "B+",
      medicalHistory: ["None"],
      allergies: ["Latex"],
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
      queueStatus: "waiting",
      queueNumber: 2,
      estimatedWaitMinutes: 12,
      teeth: {},
      habits: { morningBrushing: true, nightBrushing: true, flossing: true, streakDays: 28 },
      comfortPreferences: {
        fearLevel: "low",
        triggers: [],
        preferredMusic: "Nature Sounds",
        prefersExplanationFirst: false,
        requestCalmingBreaks: false
      }
    }
  ],
  appointments: [
    {
      id: "APT-201",
      patientId: "P-101",
      patientName: "Rohan Kapoor",
      patientPhone: "+91 98201 44521",
      date: "2026-11-29",
      time: "10:30 AM",
      service: "Single-Sitting Root Canal (Tooth 26)",
      status: "confirmed",
      fee: 4500,
      paid: false,
      notes: "Patient prefers numbing gel applied 3 mins prior."
    },
    {
      id: "APT-202",
      patientId: "P-102",
      patientName: "Ananya Iyer",
      patientPhone: "+91 98450 12890",
      date: "2026-11-29",
      time: "11:15 AM",
      service: "Ultrasonic Scaling & Polishing",
      status: "confirmed",
      fee: 1500,
      paid: true,
      paymentMode: "UPI"
    }
  ],
  doctorTasks: [
    {
      id: "T-1",
      title: "Morning 15-min Spine & Shoulder Ergonomic Stretch",
      category: "health",
      priority: "high",
      completed: true,
      dueTime: "07:30 AM"
    },
    {
      id: "T-2",
      title: "Read IDA Journal: Biomimetic Ceramic Veneers",
      category: "cme-research",
      priority: "medium",
      completed: false,
      dueTime: "01:30 PM (Lunch)"
    },
    {
      id: "T-3",
      title: "Approve Denture & Crown Lab Work Dispatches for Tomorrow",
      category: "clinic-ops",
      priority: "high",
      completed: false,
      dueTime: "03:00 PM"
    },
    {
      id: "T-4",
      title: "Review Clinic UPI Monthly Receipts & GST Return Prep",
      category: "finance",
      priority: "medium",
      completed: false,
      dueTime: "06:30 PM"
    },
    {
      id: "T-5",
      title: "Family Evening Dinner & Disconnect from Clinic WhatsApp",
      category: "family",
      priority: "high",
      completed: false,
      dueTime: "07:30 PM"
    }
  ],
  doctorWellness: {
    energyLevel: 8,
    waterIntakeLiters: 2.2,
    casesToday: 6,
    stressScore: 3,
    journalNote: "Great posture today during crown prep. Keep taking micro-breaks.",
    focusGoal: "Mindful clinical excellence + strict 7:30 PM family time."
  }
};

// Initialize file if not exists
if (!fs.existsSync(STORE_PATH)) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(defaultStore, null, 2));
}

function getStore() {
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return defaultStore;
  }
}

function saveStore(data) {
  try {
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Failed to write store.json:', err);
  }
}

module.exports = { getStore, saveStore };
