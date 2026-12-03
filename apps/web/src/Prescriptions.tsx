
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Pill,
  UserRound,
} from "lucide-react";
import "./Prescriptions.css";

interface Patient {
  id: string;
  fullName: string;
}

interface Prescription {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  medicine: string;
  dosage: string;
  frequency: string;
  duration: string;
  startDate: string;
  instructions: string;
  notes: string;
}

const emptyForm = {
  patientId: "",
  doctor: "",
  medicine: "",
  dosage: "",
  frequency: "Once daily",
  duration: "",
  startDate: new Date().toISOString().slice(0, 10),
  instructions: "After food",
  notes: "",
};

function Prescriptions() {
  const patients: Patient[] = JSON.parse(
    localStorage.getItem("medihistory-patients") || "[]"
  );

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-prescriptions") || "[]")
  );

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const savePrescriptions = (updated: Prescription[]) => {
    setPrescriptions(updated);
    localStorage.setItem(
      "medihistory-prescriptions",
      JSON.stringify(updated)
    );
  };

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const patient = patients.find((p) => p.id === form.patientId);

    if (!patient) {
      alert("Please select a patient.");
      return;
    }

    const record: Prescription = {
      ...form,
      id: editingId || crypto.randomUUID(),
      patientName: patient.fullName,
    };

    if (editingId) {
      savePrescriptions(
        prescriptions.map((p) => (p.id === editingId ? record : p))
      );
    } else {
      savePrescriptions([...prescriptions, record]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const editPrescription = (prescription: Prescription) => {
    setForm({
      patientId: prescription.patientId,
      doctor: prescription.doctor,
      medicine: prescription.medicine,
      dosage: prescription.dosage,
      frequency: prescription.frequency,
      duration: prescription.duration,
      startDate: prescription.startDate,
      instructions: prescription.instructions,
      notes: prescription.notes,
    });

    setEditingId(prescription.id);
    setShowForm(true);
  };

  const deletePrescription = (id: string) => {
    if (window.confirm("Are you sure you want to delete this prescription?")) {
      savePrescriptions(prescriptions.filter((p) => p.id !== id));
    }
  };

  const filteredPrescriptions = prescriptions
    .filter((p) =>
      `${p.patientName} ${p.medicine} ${p.doctor}`
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .slice()
    .reverse();

  return (
    <div className="prescriptions-page">
      <header className="prescriptions-header">
        <button
          className="prescriptions-back"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={18} /> Dashboard
        </button>

        <div>
          <span className="prescriptions-eyebrow">MEDICATION MANAGEMENT</span>
          <h1>Prescriptions</h1>
          <p>Create and manage patient prescription records.</p>
        </div>

        <button
          className="prescriptions-add"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Prescription
        </button>
      </header>

      <section className="prescriptions-stats">
        <div className="prescriptions-stat-card">
          <Pill />
          <div>
            <span>Total Prescriptions</span>
            <strong>{prescriptions.length}</strong>
          </div>
        </div>

        <div className="prescriptions-stat-card">
          <UserRound />
          <div>
            <span>Patients with Prescriptions</span>
            <strong>
              {new Set(prescriptions.map((p) => p.patientId)).size}
            </strong>
          </div>
        </div>
      </section>

      {showForm && (
        <section className="prescriptions-form-card">
          <div className="prescriptions-form-heading">
            <div>
              <h2>{editingId ? "Edit Prescription" : "Add Prescription"}</h2>
              <p>Enter the prescription details below.</p>
            </div>

            <button
              className="prescriptions-close"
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
            <p>Please register a patient before adding a prescription.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="prescriptions-fields">
                <label>
                  Patient *
                  <select
                    required
                    value={form.patientId}
                    onChange={(e) => updateField("patientId", e.target.value)}
                  >
                    <option value="">Select patient</option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Doctor Name *
                  <input
                    required
                    value={form.doctor}
                    onChange={(e) => updateField("doctor", e.target.value)}
                    placeholder="Enter doctor name"
                  />
                </label>

                <label>
                  Medicine Name *
                  <input
                    required
                    value={form.medicine}
                    onChange={(e) => updateField("medicine", e.target.value)}
                    placeholder="Enter medicine name"
                  />
                </label>

                <label>
                  Dosage *
                  <input
                    required
                    value={form.dosage}
                    onChange={(e) => updateField("dosage", e.target.value)}
                    placeholder="e.g. 500 mg"
                  />
                </label>

                <label>
                  Frequency *
                  <select
                    required
                    value={form.frequency}
                    onChange={(e) => updateField("frequency", e.target.value)}
                  >
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>Four times daily</option>
                    <option>As needed</option>
                    <option>As directed by doctor</option>
                  </select>
                </label>

                <label>
                  Duration *
                  <input
                    required
                    value={form.duration}
                    onChange={(e) => updateField("duration", e.target.value)}
                    placeholder="e.g. 5 days"
                  />
                </label>

                <label>
                  Start Date *
                  <input
                    type="date"
                    required
                    max={new Date().toISOString().slice(0, 10)}
                    value={form.startDate}
                    onChange={(e) => updateField("startDate", e.target.value)}
                  />
                </label>

                <label>
                  Instructions
                  <select
                    value={form.instructions}
                    onChange={(e) =>
                      updateField("instructions", e.target.value)
                    }
                  >
                    <option>Before food</option>
                    <option>After food</option>
                    <option>With food</option>
                    <option>At bedtime</option>
                    <option>As directed by doctor</option>
                  </select>
                </label>
              </div>

              <label className="prescriptions-notes-label">
                Additional Notes
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Enter additional instructions..."
                />
              </label>

              <div className="prescriptions-form-actions">
                <button
                  type="button"
                  className="prescriptions-cancel"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setForm(emptyForm);
                  }}
                >
                  Cancel
                </button>

                <button type="submit" className="prescriptions-save">
                  <Save size={17} />
                  {editingId ? "Update Prescription" : "Save Prescription"}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      <section className="prescriptions-records-card">
        <div className="prescriptions-records-heading">
          <div>
            <h2>Prescription Records</h2>
            <p>All saved patient prescriptions</p>
          </div>

          <div className="prescriptions-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient, medicine or doctor..."
            />
          </div>
        </div>

        {filteredPrescriptions.length === 0 ? (
          <div className="prescriptions-empty">
            <Pill size={35} />
            <h3>No prescriptions found</h3>
            <p>Add a prescription to get started.</p>
          </div>
        ) : (
          <div className="prescriptions-table-wrap">
            <table className="prescriptions-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Frequency</th>
                  <th>Duration</th>
                  <th>Start Date</th>
                  <th>Doctor</th>
                  <th>Instructions</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredPrescriptions.map((p) => (
                  <tr key={p.id}>
                    <td>{p.patientName}</td>
                    <td>{p.medicine}</td>
                    <td>{p.dosage}</td>
                    <td>{p.frequency}</td>
                    <td>{p.duration}</td>
                    <td>{p.startDate}</td>
                    <td>{p.doctor}</td>
                    <td>{p.instructions}</td>
                    <td>{p.notes || "—"}</td>
                    <td>
                      <div className="prescriptions-actions">
                        <button
                          title="Edit"
                          onClick={() => editPrescription(p)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          title="Delete"
                          onClick={() => deletePrescription(p.id)}
                        >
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

export default Prescriptions;
