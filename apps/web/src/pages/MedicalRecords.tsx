
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  FileText,
  Pencil,
  Trash2,
  X,
  Save,
  CalendarDays,
  UserRound,
} from "lucide-react";
import "./MedicalRecords.css";

interface Patient {
  id: string;
  fullName: string;
}

interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  visitDate: string;
  diagnosis: string;
  symptoms: string;
  treatment: string;
  notes: string;
}

function MedicalRecords() {
  const [patients] = useState<Patient[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-patients") || "[]")
  );

  const [records, setRecords] = useState<MedicalRecord[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-medical-records") || "[]")
  );

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const emptyForm = {
    patientId: "",
    doctor: "",
    visitDate: "",
    diagnosis: "",
    symptoms: "",
    treatment: "",
    notes: "",
  };

  const [form, setForm] = useState(emptyForm);

  const saveRecords = (updated: MedicalRecord[]) => {
    localStorage.setItem(
      "medihistory-medical-records",
      JSON.stringify(updated)
    );
    setRecords(updated);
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

    const newRecord: MedicalRecord = {
      ...form,
      id: editingId || crypto.randomUUID(),
      patientName: selectedPatient.fullName,
    };

    const updated = editingId
      ? records.map((record) =>
          record.id === editingId ? newRecord : record
        )
      : [...records, newRecord];

    saveRecords(updated);
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
    alert(editingId ? "Medical record updated!" : "Medical record added!");
  };

  const handleEdit = (record: MedicalRecord) => {
    setForm({
      patientId: record.patientId,
      doctor: record.doctor,
      visitDate: record.visitDate,
      diagnosis: record.diagnosis,
      symptoms: record.symptoms,
      treatment: record.treatment,
      notes: record.notes,
    });
    setEditingId(record.id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (!window.confirm("Are you sure you want to delete this medical record?")) {
      return;
    }
    saveRecords(records.filter((record) => record.id !== id));
  };

  const filteredRecords = records.filter((record) =>
    `${record.patientName} ${record.doctor} ${record.diagnosis}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="medical-records-page">
      <header className="medical-records-header">
        <div>
          <button
            className="medical-back-btn"
            onClick={() => (window.location.href = "/")}
          >
            <ArrowLeft size={17} /> Dashboard
          </button>
          <h1>Medical Records</h1>
          <p>Maintain and manage patient medical history</p>
        </div>

        <button
          className="medical-add-btn"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Medical Record
        </button>
      </header>

      <div className="medical-summary">
        <div className="medical-summary-card">
          <FileText />
          <div>
            <span>Total Medical Records</span>
            <h2>{records.length}</h2>
          </div>
        </div>

        <div className="medical-summary-card">
          <UserRound />
          <div>
            <span>Registered Patients</span>
            <h2>{patients.length}</h2>
          </div>
        </div>

        <div className="medical-summary-card">
          <CalendarDays />
          <div>
            <span>Records This Month</span>
            <h2>
              {records.filter((record) => {
                const date = new Date(record.visitDate + "T00:00:00");
                const today = new Date();
                return (
                  date.getMonth() === today.getMonth() &&
                  date.getFullYear() === today.getFullYear()
                );
              }).length}
            </h2>
          </div>
        </div>
      </div>

      {showForm && (
        <section className="medical-form-card">
          <div className="medical-form-heading">
            <h2>{editingId ? "Edit Medical Record" : "Add Medical Record"}</h2>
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
            <p>Please register a patient before adding a medical record.</p>
          ) : (
            <form className="medical-form" onSubmit={handleSubmit}>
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
                <label>Visit Date *</label>
                <input
                  type="date"
                  required
                  value={form.visitDate}
                  onChange={(e) =>
                    setForm({ ...form, visitDate: e.target.value })
                  }
                />
              </div>

              <div>
                <label>Diagnosis *</label>
                <input
                  required
                  value={form.diagnosis}
                  onChange={(e) =>
                    setForm({ ...form, diagnosis: e.target.value })
                  }
                  placeholder="Enter diagnosis"
                />
              </div>

              <div className="medical-full-width">
                <label>Symptoms</label>
                <textarea
                  value={form.symptoms}
                  onChange={(e) =>
                    setForm({ ...form, symptoms: e.target.value })
                  }
                  placeholder="Describe patient symptoms..."
                />
              </div>

              <div className="medical-full-width">
                <label>Treatment / Prescription Summary</label>
                <textarea
                  value={form.treatment}
                  onChange={(e) =>
                    setForm({ ...form, treatment: e.target.value })
                  }
                  placeholder="Describe treatment..."
                />
              </div>

              <div className="medical-full-width">
                <label>Additional Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                  placeholder="Additional observations..."
                />
              </div>

              <div className="medical-form-actions">
                <button
                  type="button"
                  className="medical-cancel-btn"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>
                <button type="submit" className="medical-save-btn">
                  <Save size={17} /> Save Record
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      <section className="medical-records-list">
        <div className="medical-list-heading">
          <div>
            <h2>Patient Medical History</h2>
            <p>All recorded patient visits and diagnoses</p>
          </div>

          <div className="medical-search">
            <Search size={17} />
            <input
              placeholder="Search patient, doctor or diagnosis..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredRecords.length === 0 ? (
          <div className="medical-empty">
            <FileText size={42} />
            <h3>No medical records found</h3>
            <p>Add a medical record to start building patient history.</p>
          </div>
        ) : (
          <div className="medical-table-wrapper">
            <table className="medical-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Visit Date</th>
                  <th>Diagnosis</th>
                  <th>Treatment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRecords.map((record) => (
                  <tr key={record.id}>
                    <td>{record.patientName}</td>
                    <td>{record.doctor}</td>
                    <td>{record.visitDate}</td>
                    <td>{record.diagnosis}</td>
                    <td>{record.treatment || "Not provided"}</td>
                    <td>
                      <div className="medical-actions">
                        <button onClick={() => handleEdit(record)}>
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => handleDelete(record.id)}>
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

export default MedicalRecords;
