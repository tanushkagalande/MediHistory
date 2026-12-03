
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Search,
  Users,
  UserRound,
  Phone,
  Droplet,
  CalendarDays,
  Plus,
} from "lucide-react";
import "./PatientDirectory.css";

interface Patient {
  id: string;
  fullName: string;
  dob?: string;
  gender?: string;
  bloodGroup?: string;
  phone?: string;
  email?: string;
}

function PatientDirectory() {
  const [patients] = useState<Patient[]>(() =>
    JSON.parse(localStorage.getItem("medihistory-patients") || "[]")
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [bloodFilter, setBloodFilter] = useState("All");

  const filteredPatients = useMemo(() => {
    return patients.filter((patient) => {
      const search = searchTerm.toLowerCase();

      const matchesSearch =
        (patient.fullName || "").toLowerCase().includes(search) ||
        (patient.phone || "").includes(search);

      const matchesBlood =
        bloodFilter === "All" || patient.bloodGroup === bloodFilter;

      return matchesSearch && matchesBlood;
    });
  }, [patients, searchTerm, bloodFilter]);

  const getAge = (dob?: string) => {
    if (!dob) return "N/A";

    const birthDate = new Date(dob);
    if (Number.isNaN(birthDate.getTime())) return "N/A";

    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();

    if (
      today.getMonth() < birthDate.getMonth() ||
      (today.getMonth() === birthDate.getMonth() &&
        today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age >= 0 ? `${age} years` : "N/A";
  };

  const getInitials = (name: string) =>
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0].toUpperCase())
      .join("");

  return (
    <div className="directory-page">
      <header className="directory-header">
        <button
          className="directory-back"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={18} />
          Dashboard
        </button>

        <div className="directory-title">
          <div>
            <h1>Patient Directory</h1>
            <p>Manage and view all registered patients</p>
          </div>

          <button
            className="directory-add"
            onClick={() => (window.location.href = "/register")}
          >
            <Plus size={18} />
            Register Patient
          </button>
        </div>
      </header>

      <section className="directory-stats">
        <div className="directory-stat">
          <div className="directory-stat-icon">
            <Users size={22} />
          </div>
          <div>
            <span>Total Patients</span>
            <h2>{patients.length}</h2>
          </div>
        </div>
      </section>

      <section className="directory-content">
        <div className="directory-toolbar">
          <div>
            <h2>All Patients</h2>
            <p>{filteredPatients.length} patient records found</p>
          </div>

          <div className="directory-filters">
            <div className="directory-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search name or phone..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>

            <select
              value={bloodFilter}
              onChange={(event) => setBloodFilter(event.target.value)}
            >
              <option value="All">All Blood Groups</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(
                (group) => (
                  <option key={group} value={group}>
                    {group}
                  </option>
                )
              )}
            </select>
          </div>
        </div>

        {filteredPatients.length === 0 ? (
          <div className="directory-empty">
            <Users size={42} />
            <h3>
              {patients.length === 0
                ? "No patients registered yet"
                : "No matching patients found"}
            </h3>
            <p>
              {patients.length === 0
                ? "Register your first patient to see their profile here."
                : "Try changing your search or blood group filter."}
            </p>

            {patients.length === 0 && (
              <button
                className="directory-add"
                onClick={() => (window.location.href = "/register")}
              >
                <Plus size={18} />
                Register Patient
              </button>
            )}
          </div>
        ) : (
          <div className="patient-cards-grid">
            {filteredPatients.map((patient) => (
              <article
  className="directory-patient-card"
  key={patient.id}
  onClick={() => (window.location.href = `/profile?id=${patient.id}`)}
  style={{ cursor: "pointer" }}
>
                <div className="patient-card-top">
                  <div className="directory-avatar">
                    {getInitials(patient.fullName || "Patient")}
                  </div>
                  <span className="patient-status">Registered</span>
                </div>

                <div className="directory-patient-info">
                  <h3>{patient.fullName}</h3>
                  <span className="patient-id">
                    ID: {patient.id.slice(0, 8)}
                  </span>
                </div>

                <div className="patient-card-details">
                  <div>
                    <CalendarDays size={16} />
                    <span>{getAge(patient.dob)}</span>
                  </div>
                  <div>
                    <UserRound size={16} />
                    <span>{patient.gender || "Not specified"}</span>
                  </div>
                  <div>
                    <Phone size={16} />
                    <span>{patient.phone || "No phone number"}</span>
                  </div>
                  <div>
                    <Droplet size={16} />
                    <span>
                      Blood Group: {patient.bloodGroup || "Unknown"}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default PatientDirectory;
