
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
  startDate: new Date().toISOString().split("T")[0],
  instructions: "",
  notes: "",
};

function Prescriptions() {
  const patients: Patient[] = JSON.parse(
    localStorage.getItem("medihistory-patients") || "[]"
  );

  const [prescriptions, setPrescriptions] = useState<Prescription[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-prescriptions") || "[]")
  );

  const [formData, setFormData] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const savePrescriptions = (updated: Prescription[]) => {
    setPrescriptions(updated);
    localStorage.setItem(
      "medihistory-prescriptions",
      JSON.stringify(updated)
    );
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const patient = patients.find(
      (item) => item.id === formData.patientId
    );

    if (!patient) {
      alert("Please select a patient.");
      return;
    }

    const prescription: Prescription = {
      ...formData,
      id: editingId || crypto.randomUUID(),
      patientName: patient.fullName,
    };

    if (editingId) {
      savePrescriptions(
        prescriptions.map((item) =>
          item.id === editingId ? prescription : item
        )
      );
    } else {
      savePrescriptions([...prescriptions, prescription]);
    }

    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (prescription: Prescription) => {
    const { patientName, id, ...details } = prescription;
    setFormData(details);
    setEditingId(id);
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this prescription?")) {
      savePrescriptions(
        prescriptions.filter((item) => item.id !== id)
      );
    }
  };

  const handleCancel = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const filteredPrescriptions = prescriptions.filter((item) =>
    `${item.patientName} ${item.medicine} ${item.doctor}`
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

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
          <h1>Prescriptions</h1>
          <p>Create and manage patient prescriptions</p>
        </div>

        <button
          className="prescriptions-add"
          onClick={() => {
            setFormData(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Prescription
        </button>
      </header>

      <div className="prescriptions-summary">
        <div className="prescriptions-stat">
          <Pill size={24} />
          <div>
            <h2>{prescriptions.length}</h2>
            <p>Total Prescriptions</p>
          </div>
        </div>

        <div className="prescriptions-stat">
          <UserRound size={24} />
          <div>
            <h2>{new Set(prescriptions.map((item) => item.patientId)).size}</h2>
            <p>Patients With Prescriptions</p>
          </div>
        </div>
      </div>

      {showForm && (
        <section className="prescriptions-form-card">
          <div className="prescriptions-form-heading">
            <h2>{editingId ? "Edit Prescription" : "Add New Prescription"}</h2>
            <button type="button" onClick={handleCancel}>
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="prescriptions-form-grid">
              <label>
                Select Patient *
                <select
                  required
                  value={formData.patientId}
                  onChange={(e) =>
                    setFormData({ ...formData, patientId: e.target.value })
                  }
                >
                  <option value="">Choose patient</option>
                  {patients.map((patient) => (
                    <option key={patient.id} value={patient.id}>
                      {patient.fullName}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Doctor Name *
                <input
                  required
                  value={formData.doctor}
                  onChange={(e) =>
                    setFormData({ ...formData, doctor: e.target.value })
                  }
                  placeholder="Enter doctor name"
                />
              </label>

              <label>
                Medicine Name *
                <input
                  required
                  value={formData.medicine}
                  onChange={(e) =>
                    setFormData({ ...formData, medicine: e.target.value })
                  }
                  placeholder="Enter medicine name"
                />
              </label>

              <label>
                Dosage *
                <input
                  required
                  value={formData.dosage}
                  onChange={(e) =>
                    setFormData({ ...formData, dosage: e.target.value })
                  }
                  placeholder="e.g. 500 mg"
                />
              </label>

              <label>
                Frequency *
                <select
                  required
                  value={formData.frequency}
                  onChange={(e) =>
                    setFormData({ ...formData, frequency: e.target.value })
                  }
                >
                  <option>Once daily</option>
                  <option>Twice daily</option>
                  <option>Three times daily</option>
                  <option>As needed</option>
                  <option>Other</option>
                </select>
              </label>

              <label>
                Duration *
                <input
                  required
                  value={formData.duration}
                  onChange={(e) =>
                    setFormData({ ...formData, duration: e.target.value })
                  }
                  placeholder="e.g. 5 days"
                />
              </label>

              <label>
                Start Date *
                <input
                  type="date"
                  required
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                />
              </label>

              <label>
                Instructions
                <input
                  value={formData.instructions}
                  onChange={(e) =>
                    setFormData({ ...formData, instructions: e.target.value })
                  }
                  placeholder="e.g. Take after meals"
                />
              </label>

              <label className="prescriptions-full-width">
                Additional Notes
                <textarea
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                  placeholder="Enter additional notes"
                  rows={3}
                />
              </label>
            </div>

            <div className="prescriptions-form-actions">
              <button type="button" onClick={handleCancel}>
                Cancel
              </button>
              <button type="submit">
                <Save size={17} />
                {editingId ? "Update Prescription" : "Save Prescription"}
              </button>
            </div>
          </form>
        </section>
      )}

      <section className="prescriptions-list-card">
        <div className="prescriptions-list-heading">
          <div>
            <h2>Prescription Records</h2>
            <p>View and manage saved prescriptions</p>
          </div>

          <div className="prescriptions-search">
            <Search size={18} />
            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search patient, medicine or doctor..."
            />
          </div>
        </div>

        {filteredPrescriptions.length === 0 ? (
          <div className="prescriptions-empty">
            <Pill size={38} />
            <h3>No prescriptions found</h3>
            <p>Add a prescription or try a different search.</p>
          </div>
        ) : (
          <div className="prescriptions-table-wrapper">
            <table className="prescriptions-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Medicine</th>
                  <th>Dosage</th>
                  <th>Frequency</th>
                  <th>Duration</th>
                  <th>Doctor</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPrescriptions.map((item) => (
                  <tr key={item.id}>
                    <td>{item.patientName}</td>
                    <td>{item.medicine}</td>
                    <td>{item.dosage}</td>
                    <td>{item.frequency}</td>
                    <td>{item.duration}</td>
                    <td>{item.doctor}</td>
                    <td>
                      <div className="prescriptions-row-actions">
                        <button
                          type="button"
                          onClick={() => handleEdit(item)}
                          title="Edit"
                        >
                          <Pencil size={17} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(item.id)}
                          title="Delete"
                        >
                          <Trash2 size={17} />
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
