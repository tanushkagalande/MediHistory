
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Users,
  CalendarDays,
  FileText,
  Pill,
  Download,
  Search,
} from "lucide-react";
import "./Reports.css";

interface Patient {
  id: string;
  fullName: string;
  phone?: string;
  registeredAt?: string;
}

interface Appointment {
  id: string;
  patientName: string;
  doctor: string;
  date: string;
  time: string;
  status: string;
}

interface MedicalRecord {
  id: string;
  patientName: string;
  doctor: string;
  visitDate: string;
  diagnosis: string;
}

interface Prescription {
  id: string;
  patientName: string;
  doctor: string;
  medicine: string;
  startDate: string;
}

function Reports() {
  const patients: Patient[] = JSON.parse(
    localStorage.getItem("medihistory-patients") || "[]"
  );

  const appointments: Appointment[] = JSON.parse(
    localStorage.getItem("medihistory-appointments") || "[]"
  );

  const records: MedicalRecord[] = JSON.parse(
    localStorage.getItem("medihistory-medical-records") || "[]"
  );

  const prescriptions: Prescription[] = JSON.parse(
    localStorage.getItem("medihistory-prescriptions") || "[]"
  );

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const isInRange = (date: string) => {
    if (!date) return !startDate && !endDate;
    return (
      (!startDate || date >= startDate) &&
      (!endDate || date <= endDate)
    );
  };

  const filteredAppointments = useMemo(
    () => appointments.filter((item) => isInRange(item.date)),
    [appointments, startDate, endDate]
  );

  const filteredRecords = useMemo(
    () => records.filter((item) => isInRange(item.visitDate)),
    [records, startDate, endDate]
  );

  const filteredPrescriptions = useMemo(
    () => prescriptions.filter((item) => isInRange(item.startDate)),
    [prescriptions, startDate, endDate]
  );

  const filteredPatients = patients.filter((item) =>
    item.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const downloadCSV = () => {
    const rows = [
      ["MediHistory Report"],
      ["Generated On", new Date().toLocaleString()],
      [],
      ["Summary"],
      ["Category", "Total"],
      ["Patients", patients.length],
      ["Appointments", filteredAppointments.length],
      ["Medical Records", filteredRecords.length],
      ["Prescriptions", filteredPrescriptions.length],
      [],
      ["Appointment Details"],
      ["Patient", "Doctor", "Date", "Time", "Status"],
      ...filteredAppointments.map((item) => [
        item.patientName,
        item.doctor,
        item.date,
        item.time,
        item.status,
      ]),
      [],
      ["Medical Records"],
      ["Patient", "Doctor", "Visit Date", "Diagnosis"],
      ...filteredRecords.map((item) => [
        item.patientName,
        item.doctor,
        item.visitDate,
        item.diagnosis,
      ]),
      [],
      ["Prescription Details"],
      ["Patient", "Doctor", "Medicine", "Start Date"],
      ...filteredPrescriptions.map((item) => [
        item.patientName,
        item.doctor,
        item.medicine,
        item.startDate,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) => {
            const safeValue = String(value ?? "").replace(/"/g, '""');
            return `"${safeValue}"`;
          })
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "MediHistory-Report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <header className="reports-header">
        <button
          className="reports-back"
          onClick={() => (window.location.href = "/")}
        >
          <ArrowLeft size={18} /> Dashboard
        </button>

        <div>
          <h1>Reports & Analytics</h1>
          <p>Overview of your MediHistory records</p>
        </div>

        <button className="reports-export" onClick={downloadCSV}>
          <Download size={18} /> Export CSV
        </button>
      </header>

      <section className="reports-stats">
        <div className="reports-stat-card">
          <Users />
          <div>
            <h2>{patients.length}</h2>
            <p>Total Patients</p>
          </div>
        </div>

        <div className="reports-stat-card">
          <CalendarDays />
          <div>
            <h2>{filteredAppointments.length}</h2>
            <p>Appointments in Range</p>
          </div>
        </div>

        <div className="reports-stat-card">
          <FileText />
          <div>
            <h2>{filteredRecords.length}</h2>
            <p>Medical Records in Range</p>
          </div>
        </div>

        <div className="reports-stat-card">
          <Pill />
          <div>
            <h2>{filteredPrescriptions.length}</h2>
            <p>Prescriptions in Range</p>
          </div>
        </div>
      </section>

      <section className="reports-panel">
        <h2>Filter Reports</h2>

        <div className="reports-filters">
          <label>
            Start Date
            <input
              type="date"
              value={startDate}
              max={endDate || undefined}
              onChange={(e) => setStartDate(e.target.value)}
            />
          </label>

          <label>
            End Date
            <input
              type="date"
              value={endDate}
              min={startDate || undefined}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </label>

          <button
            onClick={() => {
              setStartDate("");
              setEndDate("");
              setSearchTerm("");
            }}
          >
            Clear Filters
          </button>
        </div>
      </section>

      <section className="reports-panel">
        <h2>Patient Directory Summary</h2>

        <div className="reports-search">
          <Search size={18} />
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search patients by name..."
          />
        </div>

        {filteredPatients.length === 0 ? (
          <p className="reports-empty">No patients found.</p>
        ) : (
          <div className="reports-table-wrapper">
            <table className="reports-table">
              <thead>
                <tr>
                  <th>Patient Name</th>
                  <th>Phone</th>
                  <th>Registration Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient.id}>
                    <td>{patient.fullName}</td>
                    <td>{patient.phone || "Not provided"}</td>
                    <td>
                      {patient.registeredAt
                        ? new Date(patient.registeredAt).toLocaleDateString()
                        : "Not available"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="reports-panel">
        <h2>Appointment Status Summary</h2>
        <div className="reports-status-list">
          {["Scheduled", "Completed", "Cancelled"].map((status) => (
            <div className="reports-status-row" key={status}>
              <span>{status}</span>
              <strong>
                {
                  filteredAppointments.filter(
                    (item) =>
                      item.status.toLowerCase() === status.toLowerCase()
                  ).length
                }
              </strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Reports;
