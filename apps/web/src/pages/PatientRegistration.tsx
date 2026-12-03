
import { useState } from "react";
import { ArrowLeft, UserPlus, Save } from "lucide-react";
import "./PatientRegistration.css";

function PatientRegistration() {
  const [formData, setFormData] = useState({
    fullName: "",
    dob: "",
    gender: "",
    bloodGroup: "",
    phone: "",
    email: "",
    address: "",
    emergencyContact: "",
    medicalConditions: "",
    allergies: "",
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const existingPatients = JSON.parse(
      localStorage.getItem("medihistory-patients") || "[]"
    );

    const newPatient = {
      ...formData,
      id: crypto.randomUUID(),
      registeredAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "medihistory-patients",
      JSON.stringify([...existingPatients, newPatient])
    );

    alert("Patient registered successfully!");

    window.location.href = "/";
  };

  return (
    <div className="registration-page">

      <header className="registration-header">
        <button
          className="back-button"
          type="button"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="registration-brand">
          <UserPlus size={23} />
          <span>MediHistory</span>
        </div>
      </header>

      <main className="registration-container">

        <div className="registration-title">
          <div className="registration-title-icon">
            <UserPlus size={25} />
          </div>

          <div>
            <h1>Register New Patient</h1>
            <p>Create a new patient profile and medical identity.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          <section className="form-section">
            <h2>Personal Information</h2>
            <p>Enter the patient's basic personal details.</p>

            <div className="form-grid">

              <div className="form-group">
                <label>Full Name *</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="Enter patient's full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  max={new Date().toISOString().split("T")[0]}
                  required
                />
              </div>

              <div className="form-group">
                <label>Gender *</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div className="form-group">
                <label>Blood Group</label>
                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                >
                  <option value="">Select blood group</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="Unknown">Unknown</option>
                </select>
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                  required
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="patient@example.com"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label>Residential Address</label>
                <textarea
                  name="address"
                  placeholder="Enter complete address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="form-group">
                <label>Emergency Contact Number</label>
                <input
                  type="tel"
                  name="emergencyContact"
                  placeholder="Emergency contact number"
                  value={formData.emergencyContact}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  maxLength={10}
                />
              </div>

            </div>
          </section>

          <section className="form-section">
            <h2>Medical Information</h2>
            <p>Record relevant existing health information.</p>

            <div className="form-grid">

              <div className="form-group full-width">
                <label>Existing Medical Conditions</label>
                <textarea
                  name="medicalConditions"
                  placeholder="Example: Diabetes, hypertension, asthma..."
                  value={formData.medicalConditions}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

              <div className="form-group full-width">
                <label>Known Allergies</label>
                <textarea
                  name="allergies"
                  placeholder="Enter known medicine, food or other allergies. Write None if not known."
                  value={formData.allergies}
                  onChange={handleChange}
                  rows={3}
                />
              </div>

            </div>
          </section>

          <div className="form-footer">
            <button
              type="button"
              className="cancel-button"
              onClick={() => (window.location.href = "/")}
            >
              Cancel
            </button>

            <button type="submit" className="save-button">
              <Save size={18} />
              Register Patient
            </button>
          </div>

        </form>

      </main>
    </div>
  );
}

export default PatientRegistration;
