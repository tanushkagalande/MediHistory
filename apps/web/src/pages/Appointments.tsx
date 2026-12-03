
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  CalendarDays,
  Clock,
  UserRound,
  Pencil,
  Trash2,
  X,
  Save,
} from "lucide-react";
import "./Appointments.css";

interface Patient {
  id: string;
  fullName: string;
  phone: string;
}

interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  date: string;
  time: string;
  type: string;
  status: string;
  notes: string;
}

function Appointments() {
  const [patients] = useState<Patient[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-patients") || "[]")
  );

  const [appointments, setAppointments] = useState<Appointment[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-appointments") || "[]")
  );

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm = {
    patientId: "",
    doctor: "",
    date: "",
    time: "",
    type: "General Consultation",
    status: "Scheduled",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  const saveAppointments = (updated: Appointment[]) => {
    localStorage.setItem("medihistory-appointments", JSON.stringify(updated));
    setAppointments(updated);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const selectedPatient = patients.find(
      (patient) => patient.id === form.patientId
    );

    if (!selectedPatient) {
      alert("Please select a patient.");
      return;
    }

    const appointment: Appointment = {
      ...form,
      id: editingId || crypto.randomUUID(),
      patientName: selectedPatient.fullName,
    };

    const updated = editingId
      ? appointments.map((item) =>
          item.id === editingId ? appointment : item
        )
      : [...appointments, appointment];

    saveAppointments(updated);
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    alert(editingId ? "Appointment updated!" : "Appointment added!");
  };

  const handleEdit = (appointment: Appointment) => {
    setForm({
      patientId: appointment.patientId,
      doctor: appointment.doctor,
      date: appointment.date,
      time: appointment.time,
      type: appointment.type,
      status: appointment.status,
      notes: appointment.notes,
    });
    setEditingId(appointment.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Delete this appointment?")) return;
    saveAppointments(appointments.filter((item) => item.id !== id));
  };

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.patientName.toLowerCase().includes(search.toLowerCase()) ||
      appointment.doctor.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || appointment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const updateStatus = (id: string, status: string) => {
    saveAppointments(
      appointments.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  return (
    <div className="appointments-page">
      <header className="appointments-header">
        <div>
          <button
            className="appointment-back"
            onClick={() => (window.location.href = "/")}
          >
            <ArrowLeft size={17} /> Dashboard
          </button>
          <h1>Appointments</h1>
          <p>Schedule and manage patient appointments</p>
        </div>

        <button
          className="add-appointment-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> New Appointment
        </button>
      </header>

      <div className="appointment-stats">
        <div className="appointment-stat-card">
          <CalendarDays />
          <div>
            <span>Total Appointments</span>
            <h2>{appointments.length}</h2>
          </div>
        </div>

        <div className="appointment-stat-card">
          <Clock />
          <div>
            <span>Scheduled</span>
            <h2>{appointments.filter((a) => a.status === "Scheduled").length}</h2>
          </div>
        </div>

        <div className="appointment-stat-card">
          <UserRound />
          <div>
            <span>Completed</span>
            <h2>{appointments.filter((a) => a.status === "Completed").length}</h2>
          </div>
        </div>
      </div>

      {showForm && (
        <div className="appointment-form-card">
          <div className="appointment-form-heading">
            <h2>{editingId ? "Edit Appointment" : "New Appointment"}</h2>
            <button
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setForm(emptyForm);
              }}
            >
              <X />
            </button>
          </div>

          {patients.length === 0 ? (
            <p>Please register a patient before booking an appointment.</p>
          ) : (
            <form onSubmit={handleSubmit} className="appointment-form">
              <div>
                <label>Select Patient *</label>
                <select
                  required
                  value={form.patientId}
                  onChange={(e) =>
                    setForm({ ...form, patientId: e.target.value })
                  }
                >
                  <option value="">Choose patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label>Doctor Name *</label>
                <input
                  required
                  value={form.doctor}
                  onChange={(e) =>
                    setForm({ ...form, doctor: e.target.value })
                  }
                  placeholder="Enter doctor name"
                />
              </div>

              <div>
                <label>Appointment Date *</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split("T")[0]}
                  value={form.date}
                  onChange={(e) =>
                    setForm({ ...form, date: e.target.value })
                  }
                />
              </div>

              <div>
                <label>Appointment Time *</label>
                <input
                  type="time"
                  required
                  value={form.time}
                  onChange={(e) =>
                    setForm({ ...form, time: e.target.value })
                  }
                />
              </div>

              <div>
                <label>Appointment Type</label>
                <select
                  value={form.type}
                  onChange={(e) =>
                    setForm({ ...form, type: e.target.value })
                  }
                >
                  <option>General Consultation</option>
                  <option>Follow-up</option>
                  <option>Emergency</option>
                  <option>Dental</option>
                  <option>Routine Checkup</option>
                </select>
              </div>

              <div>
                <label>Status</label>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm({ ...form, status: e.target.value })
                  }
                >
                  <option>Scheduled</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </div>

              <div className="appointment-notes">
                <label>Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                  placeholder="Additional information..."
                />
              </div>

              <div className="appointment-form-actions">
                <button
                  type="button"
                  className="appointment-cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="appointment-save-btn">
                  <Save size={17} /> Save Appointment
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      <section className="appointment-list-card">
        <div className="appointment-list-heading">
          <div>
            <h2>All Appointments</h2>
            <p>View and manage scheduled visits</p>
          </div>

          <div className="appointment-filters">
            <div className="appointment-search">
              <Search size={17} />
              <input
                placeholder="Search patient or doctor..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option>All</option>
              <option>Scheduled</option>
              <option>Completed</option>
              <option>Cancelled</option>
            </select>
          </div>
        </div>

        {filteredAppointments.length === 0 ? (
          <div className="appointment-empty">
            <CalendarDays size={40} />
            <h3>No appointments found</h3>
            <p>Create a new appointment to get started.</p>
          </div>
        ) : (
          <div className="appointment-table-wrapper">
            <table className="appointment-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date & Time</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAppointments.map((appointment) => (
                  <tr key={appointment.id}>
                    <td>{appointment.patientName}</td>
                    <td>{appointment.doctor}</td>
                    <td>
                      {appointment.date}
                      <br />
                      {appointment.time}
                    </td>
                    <td>{appointment.type}</td>
                    <td>
                      <select
                        className={`appointment-status-select ${appointment.status.toLowerCase()}`}
                        value={appointment.status}
                        onChange={(e) =>
                          updateStatus(appointment.id, e.target.value)
                        }
                      >
                        <option>Scheduled</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                    <td>
                      <div className="appointment-actions">
                        <button onClick={() => handleEdit(appointment)}>
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(appointment.id)}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Appointments;
