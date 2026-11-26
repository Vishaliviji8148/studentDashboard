import React, { useMemo, useState } from "react";
import "./App.css";

const initialStudents = [
  {
    id: 1,
    name: "Priya Sharma",
    registerNo: "2026CS001",
    department: "Computer Science",
    year: "III Year",
    email: "priya@gmail.com",
    attendance: 95,
    status: "Active",
    color: "#8b5cf6",
  },
  {
    id: 2,
    name: "Arun Kumar",
    registerNo: "2026CS002",
    department: "Information Technology",
    year: "II Year",
    email: "arun@gmail.com",
    attendance: 88,
    status: "Active",
    color: "#0ea5e9",
  },
  {
    id: 3,
    name: "Divya Raj",
    registerNo: "2026CS003",
    department: "Computer Science",
    year: "III Year",
    email: "divya@gmail.com",
    attendance: 92,
    status: "Active",
    color: "#ec4899",
  },
  {
    id: 4,
    name: "Rahul Kumar",
    registerNo: "2026CS004",
    department: "Electronics",
    year: "I Year",
    email: "rahul@gmail.com",
    attendance: 76,
    status: "Active",
    color: "#f59e0b",
  },
  {
    id: 5,
    name: "Sneha Patel",
    registerNo: "2026CS005",
    department: "Information Technology",
    year: "II Year",
    email: "sneha@gmail.com",
    attendance: 98,
    status: "Active",
    color: "#10b981",
  },
  {
    id: 6,
    name: "Vikram Singh",
    registerNo: "2026CS006",
    department: "Mechanical",
    year: "III Year",
    email: "vikram@gmail.com",
    attendance: 65,
    status: "Inactive",
    color: "#6366f1",
  },
];

const navigation = [
  { name: "Dashboard", icon: "▦" },
  { name: "Students", icon: "♙" },
  { name: "Attendance", icon: "◷" },
  { name: "Courses", icon: "▤" },
  { name: "Reports", icon: "▥" },
  { name: "Settings", icon: "⚙" },
];

function App() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("smartcampus_students");
      return saved ? JSON.parse(saved) : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);

  const [form, setForm] = useState({
    name: "",
    registerNo: "",
    department: "Computer Science",
    year: "I Year",
    email: "",
  });

  const saveStudents = (updated) => {
    setStudents(updated);
    localStorage.setItem("smartcampus_students", JSON.stringify(updated));
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.registerNo.toLowerCase().includes(search.toLowerCase()) ||
        student.department.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || student.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter]);

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  const averageAttendance = students.length
    ? Math.round(
        students.reduce((sum, student) => sum + student.attendance, 0) /
          students.length
      )
    : 0;

  const addStudent = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.registerNo.trim() || !form.email.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    const exists = students.some(
      (student) =>
        student.registerNo.toLowerCase() === form.registerNo.toLowerCase()
    );

    if (exists) {
      alert("This registration number already exists.");
      return;
    }

    const newStudent = {
      ...form,
      id: Date.now(),
      attendance: 100,
      status: "Active",
      color: "#8b5cf6",
    };

    saveStudents([...students, newStudent]);

    setForm({
      name: "",
      registerNo: "",
      department: "Computer Science",
      year: "I Year",
      email: "",
    });

    setShowForm(false);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      saveStudents(students.filter((student) => student.id !== id));
      setSelectedStudent(null);
    }
  };

  const changePage = (page) => {
    setActivePage(page);
    setSearch("");
    setFilter("All");
  };

  const getInitials = (name) =>
    name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">S</div>
          <div>
            <h2>SmartCampus</h2>
            <span>MANAGEMENT SYSTEM</span>
          </div>
        </div>

        <div className="sidebar-label">MAIN MENU</div>

        <nav className="navigation">
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => changePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
              {activePage === item.name && (
                <span className="nav-indicator"></span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <h3>Need Help?</h3>
            <p>Contact our support team for assistance.</p>
            <button onClick={() => alert("Contact: support@smartcampus.com")}>
              Get Support →
            </button>
          </div>

          <div className="sidebar-profile">
            <div className="admin-avatar">AD</div>
            <div>
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>Pages</span>
            <span>/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-right">
            <span className="today-label">✦ Academic Year 2026–27</span>
            <button
              className="notification-button"
              onClick={() => alert("You are all caught up!")}
              aria-label="Notifications"
            >
              ♧<i></i>
            </button>
            <div className="top-avatar">AD</div>
          </div>
        </header>

        <section className="page-content">
          <div className="welcome-section">
            <div>
              <p className="eyebrow">OVERVIEW</p>
              <h1>{activePage}</h1>
              <p className="welcome-description">
                Welcome back, Administrator! Here's what's happening today.
              </p>
            </div>

            <div className="welcome-actions">
              <button
                className="secondary-button"
                onClick={() => window.print()}
              >
                ↓ Export
              </button>
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                + Add Student
              </button>
            </div>
          </div>

          <div className="hero-banner">
            <div className="hero-text">
              <span className="hero-tag">SMART CAMPUS PORTAL</span>
              <h2>Education Management, Simplified.</h2>
              <p>
                Manage your students, track attendance and monitor academic
                performance — all in one place.
              </p>
              <button
                onClick={() => changePage("Students")}
                className="hero-button"
              >
                Explore Students →
              </button>
            </div>

            <div className="hero-decoration">
              <div className="hero-circle circle-one"></div>
              <div className="hero-circle circle-two"></div>
              <div className="hero-symbol">S</div>
              <div className="floating-card">
                <span>✦</span>
                <div>
                  <strong>{students.length} Students</strong>
                  <small>Registered students</small>
                </div>
              </div>
            </div>
          </div>

          <div className="section-heading">
            <div>
              <h2>Dashboard Overview</h2>
              <p>Here's a summary of your institution.</p>
            </div>
            <span className="live-badge">● Live Overview</span>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon purple">♙</div>
                <span className="stat-trend">↗ Total</span>
              </div>
              <p>Total Students</p>
              <h2>{students.length}</h2>
              <div className="stat-bottom">Registered in the system</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon green">✓</div>
                <span className="stat-trend">↗ Active</span>
              </div>
              <p>Active Students</p>
              <h2>{activeCount}</h2>
              <div className="stat-bottom">Currently active students</div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon orange">◷</div>
                <span className="stat-trend">Average</span>
              </div>
              <p>Average Attendance</p>
              <h2>{averageAttendance}%</h2>
              <div className="progress-track">
                <div
                  className="progress-fill orange-fill"
                  style={{ width: `${averageAttendance}%` }}
                ></div>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <div className="stat-icon blue">▤</div>
                <span className="stat-trend">Departments</span>
              </div>
              <p>Departments</p>
              <h2>
                {new Set(students.map((student) => student.department)).size}
              </h2>
              <div className="stat-bottom">Academic departments</div>
            </div>
          </div>

          <div className="content-grid">
            <section className="panel student-panel">
              <div className="panel-header">
                <div>
                  <h2>
                    {activePage === "Attendance"
                      ? "Attendance Records"
                      : activePage === "Students"
                        ? "Student Management"
                        : activePage === "Reports"
                          ? "Student Report"
                          : activePage === "Courses"
                            ? "Department Overview"
                            : "Recent Students"}
                  </h2>
                  <p>View and manage student information.</p>
                </div>

                <button
                  className="text-button"
                  onClick={() => changePage("Students")}
                >
                  View All →
                </button>
              </div>

              <div className="table-controls">
                <div className="search-box">
                  <span>⌕</span>
                  <input
                    type="search"
                    placeholder="Search students..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>

                <select
                  value={filter}
                  onChange={(event) => setFilter(event.target.value)}
                  aria-label="Filter students"
                >
                  <option value="All">All Students</option>
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT NAME</th>
                      <th>REGISTER NO.</th>
                      <th>DEPARTMENT</th>
                      <th>ATTENDANCE</th>
                      <th>STATUS</th>
                      <th>ACTION</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filteredStudents.length > 0 ? (
                      filteredStudents.map((student) => (
                        <tr key={student.id}>
                          <td>
                            <div className="student-name-cell">
                              <div
                                className="student-avatar"
                                style={{ background: student.color }}
                              >
                                {getInitials(student.name)}
                              </div>
                              <div>
                                <strong>{student.name}</strong>
                                <small>{student.email}</small>
                              </div>
                            </div>
                          </td>

                          <td>{student.registerNo}</td>
                          <td>{student.department}</td>

                          <td>
                            <div className="attendance-cell">
                              <strong>{student.attendance}%</strong>
                              <div className="mini-progress">
                                <span
                                  style={{
                                    width: `${student.attendance}%`,
                                  }}
                                ></span>
                              </div>
                            </div>
                          </td>

                          <td>
                            <span
                              className={`status-badge ${
                                student.status === "Active"
                                  ? "status-active"
                                  : "status-inactive"
                              }`}
                            >
                              ● {student.status}
                            </span>
                          </td>

                          <td>
                            <button
                              className="action-button"
                              onClick={() => setSelectedStudent(student)}
                              aria-label={`View ${student.name}`}
                            >
                              ⋯
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="empty-state">
                          No students found. Try another search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                Showing {filteredStudents.length} of {students.length} students
              </div>
            </section>

            <aside className="panel attendance-panel">
              <div className="panel-header">
                <div>
                  <h2>Attendance Summary</h2>
                  <p>Overall student attendance</p>
                </div>
              </div>

              <div className="attendance-chart">
                <div
                  className="donut-chart"
                  style={{
                    background: `conic-gradient(#8b5cf6 ${averageAttendance}%, #edf0f7 0)`,
                  }}
                >
                  <div className="donut-inner">
                    <strong>{averageAttendance}%</strong>
                    <span>Average</span>
                  </div>
                </div>
              </div>

              <div className="chart-legend">
                <div>
                  <span className="legend-dot purple-dot"></span>
                  <span>Present</span>
                  <strong>{averageAttendance}%</strong>
                </div>
                <div>
                  <span className="legend-dot grey-dot"></span>
                  <span>Remaining</span>
                  <strong>{100 - averageAttendance}%</strong>
                </div>
              </div>

              <div className="attendance-note">
                <span>✦</span>
                Attendance is calculated using the student records currently
                available in the system.
              </div>
            </aside>
          </div>

          <footer className="footer">
            <span>© 2026 SmartCampus Management System</span>
            <span>Designed for modern education ✦</span>
          </footer>
        </section>
      </main>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div
            className="modal-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>Add New Student</h2>
                <p>Enter the student's information below.</p>
              </div>
              <button
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={addStudent}>
              <label>Student Name</label>
              <input
                required
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Enter full name"
              />

              <label>Registration Number</label>
              <input
                required
                value={form.registerNo}
                onChange={(event) =>
                  setForm({ ...form, registerNo: event.target.value })
                }
                placeholder="Example: 2026CS007"
              />

              <label>Email Address</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={(event) =>
                  setForm({ ...form, email: event.target.value })
                }
                placeholder="student@email.com"
              />

              <label>Department</label>
              <select
                value={form.department}
                onChange={(event) =>
                  setForm({ ...form, department: event.target.value })
                }
              >
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Electronics</option>
                <option>Mechanical</option>
                <option>Civil Engineering</option>
              </select>

              <label>Academic Year</label>
              <select
                value={form.year}
                onChange={(event) =>
                  setForm({ ...form, year: event.target.value })
                }
              >
                <option>I Year</option>
                <option>II Year</option>
                <option>III Year</option>
                <option>IV Year</option>
              </select>

              <button type="submit" className="primary-button submit-button">
                Save Student
              </button>
            </form>
          </div>
        </div>
      )}

      {selectedStudent && (
        <div className="modal-overlay" onClick={() => setSelectedStudent(null)}>
          <div
            className="modal-card detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-button detail-close"
              onClick={() => setSelectedStudent(null)}
            >
              ×
            </button>

            <div
              className="detail-avatar"
              style={{ background: selectedStudent.color }}
            >
              {getInitials(selectedStudent.name)}
            </div>

            <h2>{selectedStudent.name}</h2>
            <p className="detail-subtitle">Student Profile</p>

            <div className="detail-list">
              <div>
                <span>Registration Number</span>
                <strong>{selectedStudent.registerNo}</strong>
              </div>
              <div>
                <span>Email</span>
                <strong>{selectedStudent.email}</strong>
              </div>
              <div>
                <span>Department</span>
                <strong>{selectedStudent.department}</strong>
              </div>
              <div>
                <span>Academic Year</span>
                <strong>{selectedStudent.year}</strong>
              </div>
              <div>
                <span>Attendance</span>
                <strong>{selectedStudent.attendance}%</strong>
              </div>
              <div>
                <span>Status</span>
                <strong>{selectedStudent.status}</strong>
              </div>
            </div>

            <button
              className="delete-button"
              onClick={() => deleteStudent(selectedStudent.id)}
            >
              Delete Student
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;