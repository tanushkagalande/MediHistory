import "./App.css";
import PatientRegistration from "./pages/PatientRegistration";
import PatientDirectory from "./pages/PatientDirectory";
import PatientProfile from "./pages/PatientProfile";
import Appointments from "./pages/Appointments";
import MedicalRecords from "./pages/MedicalRecords";
import VitalsHistory from "./pages/VitalsHistory";
import Prescriptions from "./pages/Prescriptions";
import Reports from "./pages/Reports";
import {
  Activity,
  Bell,
  CalendarDays,
  ChevronDown,
  ClipboardList,
  FileText,
  HeartPulse,
  LayoutDashboard,
  LogOut,
  Pill,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Stethoscope,
  TrendingUp,
  Users,
  UserRound,
  Clock3,
} from "lucide-react";


function App() {
  const patients = JSON.parse(
  localStorage.getItem("medihistory-patients") || "[]"
);
    if (window.location.pathname === "/register") {
    return <PatientRegistration />;
  }
  if (window.location.pathname === "/patients") {
  return <PatientDirectory />;
}
if (window.location.pathname === "/profile") {
  return <PatientProfile />;
}
if (window.location.pathname === "/appointments") {
  return <Appointments />;
}
if (window.location.pathname === "/medical-records") {
  return <MedicalRecords />;
}
if (window.location.pathname === "/vitals-history") {
  return <VitalsHistory />;
}
if (window.location.pathname === "/prescriptions") {
  return <Prescriptions />;
}

if (window.location.pathname === "/reports") {
  return <Reports />;
}
  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <HeartPulse size={27} />
          </div>
          <div>
            <h2>MediHistory</h2>
            <span>Healthcare Management</span>
          </div>
        </div>

        <div className="sidebar-section">
          <p className="menu-label">MAIN MENU</p>

          <nav className="sidebar-nav">
            <a className="nav-item active">
              <LayoutDashboard size={19} />
              Dashboard
            </a>

            <a
  className="nav-item"
  href="/patients"
>
  <Users size={19} />
  Patients
</a>

            
              <a className="nav-item" href="/appointments">
  <CalendarDays size={19} />
  Appointments
</a>

            <a className="nav-item" href="/medical-records">
  <FileText size={19} />
  Medical Records
</a>
            <a className="nav-item" href="/vitals-history">
  <Activity size={19} />
  Vitals & History
</a>

            <a className="nav-item" href="/prescriptions">
  <Pill size={19} />
  Prescriptions
</a>

            <a className="nav-item" href="/reports">
  <FileText size={19} />
  Reports
</a>
          </nav>
        </div>

        <div className="sidebar-section">
          <p className="menu-label">PREFERENCES</p>

          <nav className="sidebar-nav">
            <a className="nav-item">
              <Settings size={19} />
              Settings
            </a>
          </nav>
        </div>

        <div className="sidebar-bottom">
          <div className="security-card">
            <ShieldCheck size={22} />
            <div>
              <strong>Secure Records</strong>
              <span>Your data stays protected</span>
            </div>
          </div>

          <a className="nav-item logout">
            <LogOut size={19} />
            Logout
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        {/* Header */}
        <header className="topbar">
          <div className="welcome-text">
            <h2>Dashboard</h2>
            <p>Welcome back, Doctor! Here's your overview.</p>
          </div>

          <div className="header-actions">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search patients..."
              />
            </div>

            <button className="notification-button">
              <Bell size={20} />
              <span></span>
            </button>

            <div className="profile">
              <div className="profile-avatar">
                <Stethoscope size={21} />
              </div>
              <div className="profile-info">
                <strong>Dr. Doctor</strong>
                <span>Medical Professional</span>
              </div>
              <ChevronDown size={17} />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <section className="dashboard-content">

          <div className="page-heading">
            <div>
              <h1>Overview</h1>
              <p>Here's what's happening at your clinic today.</p>
            </div>
<button
  className="primary-button"
  onClick={() => (window.location.href = "/register")}
>
            
              <Plus size={18} />
              Register Patient
            </button>
          </div>

          {/* Statistics */}
          <div className="stats-grid">

            <div className="stat-card">
              <div className="stat-top">
                <span>Total Patients</span>
                <div className="stat-icon purple">
                  <Users size={22} />
                </div>
              </div>
              <h2>{patients.length}</h2>
              
              <p><TrendingUp size={15} /> Patient records overview</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Today's Appointments</span>
                <div className="stat-icon blue">
                  <CalendarDays size={22} />
                </div>
              </div>
              <h2>24</h2>
              <p><Clock3 size={15} /> Scheduled for today</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Medical Records</span>
                <div className="stat-icon pink">
                  <FileText size={22} />
                </div>
              </div>
              <h2>3,562</h2>
              <p><ClipboardList size={15} /> Total records stored</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Active Doctors</span>
                <div className="stat-icon green">
                  <UserRound size={22} />
                </div>
              </div>
              <h2>12</h2>
              <p><ShieldCheck size={15} /> Clinic professionals</p>
            </div>

          </div>

          {/* Main Dashboard Grid */}
          <div className="dashboard-grid">

            <div className="content-card appointments-card">
              <div className="card-heading">
                <div>
                  <h3>Recent Patients</h3>
                  <p>Recently registered patient records</p>
                </div>
                <button className="text-button">View all</button>
              </div>

              
{patients.length === 0 ? (
  <div className="empty-state">
    <div className="empty-icon">
      <Users size={30} />
    </div>
    <h3>No patient records yet</h3>
    <p>
      Registered patients will appear here.
      Start by adding your first patient.
    </p>
    <button
      className="secondary-button"
      onClick={() => (window.location.href = "/register")}
    >
      <Plus size={17} />
      Add Patient
    </button>
  </div>
) : (
  <div className="patient-list">
    {patients.slice(-5).reverse().map((patient: any) => (
      <div className="patient-row" key={patient.id}>
        <div className="patient-avatar">
          <UserRound size={20} />
        </div>
        <div className="patient-details">
          <strong>{patient.fullName}</strong>
          <span>{patient.phone}</span>
        </div>
        <span className="patient-blood">
          {patient.bloodGroup || "Unknown"}
        </span>
      </div>
    ))}
  </div>
)}
            </div>

                

            <div className="content-card quick-actions">
              <div className="card-heading">
                <div>
                  <h3>Quick Actions</h3>
                  <p>Common activities</p>
                </div>
              </div>

              <button className="action-item">
                <div className="action-icon purple">
                  <UserRound size={20} />
                </div>
                <span>
                  <strong>Register Patient</strong>
                  <small>Create a new patient profile</small>
                </span>
                <Plus size={18} />
              </button>

              <button className="action-item">
                <div className="action-icon blue">
                  <ClipboardList size={20} />
                </div>
                <span>
                  <strong>Add Medical Visit</strong>
                  <small>Record a patient consultation</small>
                </span>
                <Plus size={18} />
              </button>

              <button className="action-item">
                <div className="action-icon pink">
                  <Activity size={20} />
                </div>
                <span>
                  <strong>Record Vitals</strong>
                  <small>Update health measurements</small>
                </span>
                <Plus size={18} />
              </button>

              <button className="action-item">
                <div className="action-icon green">
                  <FileText size={20} />
                </div>
                <span>
                  <strong>Upload Report</strong>
                  <small>Store medical documents</small>
                </span>
                <Plus size={18} />
              </button>
            </div>

          </div>

          <footer className="dashboard-footer">
            <span>© 2026 MediHistory</span>
            <span>Secure Digital Healthcare Platform</span>
          </footer>

        </section>
      </main>
    </div>
  );
}

export default App;
