
import { useState } from "react";
import {
  ArrowLeft,
  UserRound,
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Droplet,
  Pencil,
  Trash2,
  Save,
  X,
} from "lucide-react";
import "./PatientProfile.css";

interface Patient {
  id: string;
  fullName: string;
  dob: string;
  gender: string;
  bloodGroup: string;
  phone: string;
  email: string;
  address: string;
  emergencyContact: string;
  medicalConditions: string;
  allergies: string;
  registeredAt: string;
}

function PatientProfile() {
  const params = new URLSearchParams(window.location.search);
  const patientId = params.get("id");

  const [patients, setPatients] = useState<Patient[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-patients") || "[]")
  );

  const [isEditing, setIsEditing] = useState(false);

  const patient = patients.find((item) => item.id === patientId);

  const [formData, setFormData] = useState<Patient | null>(
    patient ? { ...patient } : null
  );

  if (!patient || !formData) {
    return (
      <div className="profile-page">
        <button onClick={() => (window.location.href = "/patients")}>
          <ArrowLeft size={18} /> Back to Patients
        </button>
        <h2>Patient not found</h2>
      </div>
    );
  }

  const calculateAge = (dob: string) => {
    if (!dob) return "Not provided";
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const month = today.getMonth() - birthDate.getMonth();

    if (
      month < 0 ||
      (month === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }
    return `${age} years`;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSave = () => {
    const updatedPatients = patients.map((item) =>
      item.id === patientId ? formData : item
    );

    localStorage.setItem(
      "medihistory-patients",
      JSON.stringify(updatedPatients)
    );

    setPatients(updatedPatients);
    setIsEditing(false);
    alert("Patient details updated successfully!");
  };

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this patient?"
    );

    if (!confirmed) return;

    const updatedPatients = patients.filter(
      (item) => item.id !== patientId
    );

    localStorage.setItem(
      "medihistory-patients",
      JSON.stringify(updatedPatients)
    );

    window.location.href = "/patients";
  };

  return (
    <div className="profile-page">
      <header className="profile-header">
        <button
          className="back-button"
          onClick={() => (window.location.href = "/patients")}
        >
          <ArrowLeft size={18} /> Back to Patients
        </button>

        <div className="profile-actions">
          {isEditing ? (
            <>
              <button
                className="cancel-button"
                onClick={() => {
                  setFormData({ ...patient });
                  setIsEditing(false);
                }}
              >
                <X size={17} /> Cancel
              </button>
              <button className="save-button" onClick={handleSave}>
                <Save size={17} /> Save Changes
              </button>
            </>
          ) : (
            <>
              <button
                className="edit-button"
                onClick={() => setIsEditing(true)}
              >
                <Pencil size={17} /> Edit Patient
              </button>
              <button className="delete-button" onClick={handleDelete}>
                <Trash2 size={17} /> Delete
              </button>
            </>
          )}
        </div>
      </header>

      <section className="profile-title">
        <div className="profile-avatar">
          {patient.fullName
            .split(" ")
            .map((part) => part[0])
            .join("")
            .slice(0, 2)
            .toUpperCase()}
        </div>

        <div>
          <p className="profile-eyebrow">PATIENT PROFILE</p>
          <h1>{patient.fullName}</h1>
          <p>Patient ID: {patient.id.slice(0, 8)}</p>
        </div>
      </section>

      <section className="profile-grid">
        <div className="profile-card">
          <h2>Personal Information</h2>

          <div className="profile-fields">
            <div className="profile-field">
              <label>Full Name</label>
              {isEditing ? (
                <input name="fullName" value={formData.fullName} onChange={handleChange} />
              ) : (
                <p><UserRound size={17} /> {patient.fullName}</p>
              )}
            </div>

            <div className="profile-field">
              <label>Date of Birth</label>
              {isEditing ? (
                <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
              ) : (
                <p><CalendarDays size={17} /> {patient.dob || "Not provided"} ({calculateAge(patient.dob)})</p>
              )}
            </div>

            <div className="profile-field">
              <label>Gender</label>
              {isEditing ? (
                <select name="gender" value={formData.gender} onChange={handleChange}>
                  <option value="">Select gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              ) : (
                <p>{patient.gender || "Not provided"}</p>
              )}
            </div>

            <div className="profile-field">
              <label>Blood Group</label>
              {isEditing ? (
                <select name="bloodGroup" value={formData.bloodGroup} onChange={handleChange}>
                  <option value="">Select blood group</option>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((group) => (
                    <option key={group}>{group}</option>
                  ))}
                </select>
              ) : (
                <p><Droplet size={17} /> {patient.bloodGroup || "Not provided"}</p>
              )}
            </div>

            <div className="profile-field">
              <label>Phone Number</label>
              {isEditing ? (
                <input name="phone" value={formData.phone} onChange={handleChange} />
              ) : (
                <p><Phone size={17} /> {patient.phone || "Not provided"}</p>
              )}
            </div>

            <div className="profile-field">
              <label>Email Address</label>
              {isEditing ? (
                <input name="email" type="email" value={formData.email} onChange={handleChange} />
              ) : (
                <p><Mail size={17} /> {patient.email || "Not provided"}</p>
              )}
            </div>

            <div className="profile-field full-width">
              <label>Address</label>
              {isEditing ? (
                <textarea name="address" value={formData.address} onChange={handleChange} />
              ) : (
                <p><MapPin size={17} /> {patient.address || "Not provided"}</p>
              )}
            </div>
          </div>
        </div>

        <div className="profile-card">
          <h2>Medical Information</h2>

          <div className="profile-field">
            <label>Emergency Contact</label>
            {isEditing ? (
              <input name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} />
            ) : (
              <p><Phone size={17} /> {patient.emergencyContact || "Not provided"}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Existing Medical Conditions</label>
            {isEditing ? (
              <textarea name="medicalConditions" value={formData.medicalConditions} onChange={handleChange} />
            ) : (
              <p>{patient.medicalConditions || "None provided"}</p>
            )}
          </div>

          <div className="profile-field">
            <label>Allergies</label>
            {isEditing ? (
              <textarea name="allergies" value={formData.allergies} onChange={handleChange} />
            ) : (
              <p>{patient.allergies || "None provided"}</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PatientProfile;
