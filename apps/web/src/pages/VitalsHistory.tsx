
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Activity,
  UserRound,
} from "lucide-react";
import "./VitalsHistory.css";

interface Patient {
  id: string;
  fullName: string;
}

interface Vital {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  systolic: string;
  diastolic: string;
  heartRate: string;
  temperature: string;
  weight: string;
  height: string;
  oxygen: string;
  notes: string;
}

const emptyForm = {
  patientId: "",
  date: new Date().toISOString().slice(0, 10),
  systolic: "",
  diastolic: "",
  heartRate: "",
  temperature: "",
  weight: "",
  height: "",
  oxygen: "",
  notes: "",
};

function VitalsHistory() {
  const patients: Patient[] = JSON.parse(
    localStorage.getItem("medihistory-patients") || "[]"
  );

  const [vitals, setVitals] = useState<Vital[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-vitals") || "[]")
  );

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const saveVitals = (updated: Vital[]) => {
    setVitals(updated);
    localStorage.setItem("medihistory-vitals", JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const patient = patients.find((p) => p.id === form.patientId);

    if (!patient) {
      alert("Please select a patient.");
      return;
    }

    const record: Vital = {
      ...form,
      id: editingId || crypto.randomUUID(),
      patientName: patient.fullName,
    };

    if (editingId) {
      saveVitals(vitals.map((v) => (v.id === editingId ? record : v)));
    } else {
      saveVitals([...vitals, record]);
    }

    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const editVital = (vital: Vital) => {
    setForm({
      patientId: vital.patientId,
      date: vital.date,
      systolic: vital.systolic,
      diastolic: vital.diastolic,
      heartRate: vital.heartRate,
      temperature: vital.temperature,
      weight: vital.weight,
      height: vital.height,
      oxygen: vital.oxygen,
      notes: vital.notes,
    });
    setEditingId(vital.id);
    setShowForm(true);
  };

  const deleteVital = (id: string) => {
    if (window.confirm("Delete this vitals record?")) {
      saveVitals(vitals.filter((v) => v.id !== id));
    }
  };

  const filteredVitals = vitals
    .filter((v) =>
      `${v.patientName} ${v.date}`.toLowerCase().includes(search.toLowerCase())
    )
    .slice()
    .reverse();

  const updateField = (field: keyof typeof emptyForm, value: string) => {
    setForm((previous) => ({ ...previous, [field]: value }));
  };

  return (
    <div className="vitals-page">
      <header className="vitals-header">
        <button
          className="vitals-back"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={18} /> Dashboard
        </button>
        <div>
          <span className="vitals-eyebrow">PATIENT HEALTH MONITORING</span>
          <h1>Vitals & History</h1>
          <p>Record and manage patient health measurements.</p>
        </div>
        <button
          className="vitals-add"
          onClick={() => {
            setForm(emptyForm);
            setEditingId(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> Add Vitals
        </button>
      </header>

      <section className="vitals-stats">
        <div className="vitals-stat-card">
          <Activity />
          <div><span>Total Records</span><strong>{vitals.length}</strong></div>
        </div>
        <div className="vitals-stat-card">
          <UserRound />
          <div><span>Patients Recorded</span><strong>{new Set(vitals.map((v) => v.patientId)).size}</strong></div>
        </div>
      </section>

      {showForm && (
        <section className="vitals-form-card">
          <div className="vitals-form-heading">
            <div>
              <h2>{editingId ? "Edit Vitals Record" : "Add Vitals Record"}</h2>
              <p>Enter the available patient measurements.</p>
            </div>
            <button className="vitals-close" onClick={() => setShowForm(false)}>
              <X />
            </button>
          </div>

          {patients.length === 0 ? (
            <p>Please register a patient before adding vitals.</p>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="vitals-fields">
                <label>
                  Patient *
                  <select
                    required
                    value={form.patientId}
                    onChange={(e) => updateField("patientId", e.target.value)}
                  >
                    <option value="">Select patient</option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>{p.fullName}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Recorded Date *
                  <input
                    type="date"
                    required
                    max={new Date().toISOString().slice(0, 10)}
                    value={form.date}
                    onChange={(e) => updateField("date", e.target.value)}
                  />
                </label>

                <label>
                  Systolic BP (mmHg)
                  <input type="number" min="1" value={form.systolic} onChange={(e) => updateField("systolic", e.target.value)} placeholder="e.g. 120" />
                </label>

                <label>
                  Diastolic BP (mmHg)
                  <input type="number" min="1" value={form.diastolic} onChange={(e) => updateField("diastolic", e.target.value)} placeholder="e.g. 80" />
                </label>

                <label>
                  Heart Rate (BPM)
                  <input type="number" min="1" value={form.heartRate} onChange={(e) => updateField("heartRate", e.target.value)} placeholder="e.g. 72" />
                </label>

                <label>
                  Temperature (°C)
                  <input type="number" min="1" step="0.1" value={form.temperature} onChange={(e) => updateField("temperature", e.target.value)} placeholder="e.g. 36.8" />
                </label>

                <label>
                  Weight (kg)
                  <input type="number" min="0.1" step="0.1" value={form.weight} onChange={(e) => updateField("weight", e.target.value)} placeholder="e.g. 65" />
                </label>

                <label>
                  Height (cm)
                  <input type="number" min="0.1" step="0.1" value={form.height} onChange={(e) => updateField("height", e.target.value)} placeholder="e.g. 170" />
                </label>

                <label>
                  SpO₂ (%)
                  <input type="number" min="1" max="100" value={form.oxygen} onChange={(e) => updateField("oxygen", e.target.value)} placeholder="e.g. 98" />
                </label>
              </div>

              <label className="vitals-notes-label">
                Additional Notes
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => updateField("notes", e.target.value)}
                  placeholder="Enter observations or notes..."
                />
              </label>

              <div className="vitals-form-actions">
                <button type="button" className="vitals-cancel" onClick={() => { setShowForm(false); setEditingId(null); setForm(emptyForm); }}>
                  Cancel
                </button>
                <button type="submit" className="vitals-save">
                  <Save size={17} /> {editingId ? "Update Record" : "Save Record"}
                </button>
              </div>
            </form>
          )}
        </section>
      )}

      <section className="vitals-records-card">
        <div className="vitals-records-heading">
          <div>
            <h2>Vitals Records</h2>
            <p>Patient-wise health measurement history</p>
          </div>
          <div className="vitals-search">
            <Search size={17} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient or date..."
            />
          </div>
        </div>

        {filteredVitals.length === 0 ? (
          <div className="vitals-empty">
            <Activity size={35} />
            <h3>No vitals records found</h3>
            <p>Add a patient's first vitals record to get started.</p>
          </div>
        ) : (
          <div className="vitals-table-wrap">
            <table className="vitals-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Blood Pressure</th>
                  <th>Heart Rate</th>
                  <th>Temp.</th>
                  <th>Weight</th>
                  <th>Height</th>
                  <th>SpO₂</th>
                  <th>Notes</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVitals.map((vital) => (
                  <tr key={vital.id}>
                    <td>{vital.patientName}</td>
                    <td>{vital.date}</td>
                    <td>{vital.systolic && vital.diastolic ? `${vital.systolic}/${vital.diastolic}` : "—"}</td>
                    <td>{vital.heartRate ? `${vital.heartRate} BPM` : "—"}</td>
                    <td>{vital.temperature ? `${vital.temperature} °C` : "—"}</td>
                    <td>{vital.weight ? `${vital.weight} kg` : "—"}</td>
                    <td>{vital.height ? `${vital.height} cm` : "—"}</td>
                    <td>{vital.oxygen ? `${vital.oxygen}%` : "—"}</td>
                    <td>{vital.notes || "—"}</td>
                    <td>
                      <div className="vitals-actions">
                        <button title="Edit" onClick={() => editVital(vital)}><Pencil size={16} /></button>
                        <button title="Delete" onClick={() => deleteVital(vital.id)}><Trash2 size={16} /></button>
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

export default VitalsHistory;
