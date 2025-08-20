import React, { useState } from 'react';
import './App.css';
import PieChart from './PieChart.js';

// Sample data with REAL projects for all departments
const departmentsData = [
  {
    name: "Corporate Advisory",
    projects: [
      { name: "Strategic Planning Initiative", owner: "Alice Johnson", startDate: "2025-08-01", status: "Ongoing" },
      { name: "Risk Assessment Project", owner: "Bob Smith", startDate: "2025-08-05", status: "In Progress" },
      { name: "Compliance Review", owner: "Carol Brown", startDate: "2025-08-10", status: "Completed" }
    ]
  },
  {
    name: "Corporate Commercial Practice",
    projects: [
      { name: "Commercial Agreement Draft", owner: "David Wilson", startDate: "2025-07-25", status: "Ongoing" },
      { name: "Contract Negotiation", owner: "Eva Davis", startDate: "2025-08-15", status: "In Progress" },
      { name: "Vendor Agreement Review", owner: "Frank Miller", startDate: "2025-08-18", status: "Planning" }
    ]
  },
  {
    name: "Corporate Governance",
    projects: [
      { name: "Board Meeting Prep", owner: "Grace Lee", startDate: "2025-08-08", status: "Ongoing" },
      { name: "Policy Documentation", owner: "Henry Clark", startDate: "2025-08-12", status: "Completed" },
      { name: "Governance Framework", owner: "Iris Taylor", startDate: "2025-08-20", status: "Planning" }
    ]
  },
  {
    name: "Employment Law",
    projects: [
      { name: "Employment Contract Review", owner: "Jack Anderson", startDate: "2025-08-03", status: "Ongoing" },
      { name: "HR Policy Update", owner: "Kate Martinez", startDate: "2025-08-14", status: "In Progress" }
    ]
  },
  {
    name: "GWD",
    projects: [
      { name: "Global Workforce Development", owner: "Liam Garcia", startDate: "2025-08-07", status: "In Progress" },
      { name: "Training Program Design", owner: "Maya Rodriguez", startDate: "2025-08-16", status: "Ongoing" }
    ]
  },
  {
    name: "IPR",
    projects: [
      { name: "Patent Application Filing", owner: "Nathan Kim", startDate: "2025-08-09", status: "Completed" },
      { name: "Trademark Registration", owner: "Olivia Chen", startDate: "2025-08-19", status: "Planning" },
      { name: "IP Strategy Review", owner: "Paul Wright", startDate: "2025-08-11", status: "Ongoing" }
    ]
  },
  {
    name: "Litigation",
    projects: [
      { name: "Court Case Preparation", owner: "Quinn Foster", startDate: "2025-07-30", status: "Ongoing" },
      { name: "Legal Document Review", owner: "Rachel Green", startDate: "2025-08-17", status: "In Progress" },
      { name: "Settlement Negotiation", owner: "Sam Thompson", startDate: "2025-08-13", status: "Completed" }
    ]
  },
  {
    name: "M&A",
    projects: [
      { name: "Merger Due Diligence", owner: "Tina Lopez", startDate: "2025-08-02", status: "Ongoing" },
      { name: "Acquisition Analysis", owner: "Uma Patel", startDate: "2025-08-06", status: "In Progress" },
      { name: "Integration Planning", owner: "Victor Hall", startDate: "2025-08-21", status: "Planning" },
      { name: "Valuation Report", owner: "Wendy Clark", startDate: "2025-08-15", status: "Completed" }
    ]
  }
];

// Calculate total projects
const totalProjects = departmentsData.reduce((total, dept) => total + dept.projects.length, 0);

function App() {
  const [showDepartments, setShowDepartments] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  // Handle clicking the widget
  const handleWidgetClick = () => {
    console.log("Widget clicked!");
    setShowDepartments(!showDepartments);
    setSelectedDepartment(null);
  };

  // Handle clicking a department
  const handleDepartmentClick = (dept) => {
    console.log("Department clicked:", dept.name);
    setSelectedDepartment(dept);
    setShowDepartments(false);
  };

  // Handle back button
  const handleBack = () => {
    console.log("Back button clicked!");
    setSelectedDepartment(null);
    setShowDepartments(false);
  };

  // Show project details if a department is selected
  // Removed the separate selectedDepartment page. All project details now show in the modal popup.

  // Main dashboard view - EXACTLY like TRIAXIS
  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <button className="menu-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
          <div className="logo">
            <span className="logo-text">TRIAXIS</span>
          </div>
        </div>
        <div className="header-right">
          <button className="live-session-btn">Live Session</button>
          <div className="user-info">
            <span className="user-name">Tulja Gogte</span>
            <span className="user-email">tulja.gogte@legal.com</span>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className="sidebar">
        <nav className="nav-menu">
          <div className="nav-item active">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            Home
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              <line x1="16" y1="2" x2="16" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="8" y1="2" x2="8" y2="6" stroke="currentColor" strokeWidth="2"/>
              <line x1="3" y1="10" x2="21" y2="10" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Dashboard
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5z" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M2 17l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
            Billing
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <polyline points="12,6 12,12 16,14" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Time
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Non Billable Time
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2"/>
              <path d="M21 12c-1 0-3-1-3-3s2-3 3-3 3 1 3 3-2 3-3 3" stroke="currentColor" strokeWidth="2"/>
              <path d="M3 12c1 0 3-1 3-3s-2-3-3-3-3 1-3 3 2 3 3 3" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Tasks
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M9 9h6v6H9z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Admin Panel
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Setup
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" stroke="currentColor" strokeWidth="2"/>
              <circle cx="12" cy="7" r="4" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Preferences
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" strokeWidth="2"/>
              <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="2"/>
              <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="2"/>
              <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Reports
          </div>
          <div className="nav-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <line x1="12" y1="1" x2="12" y2="23" stroke="currentColor" strokeWidth="2"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="currentColor" strokeWidth="2"/>
            </svg>
            Expenses
          </div>
        </nav>
      </div>

      {/* Main Layout Container */}
      <div className="main-layout">
        {/* Main Content */}
        <main className="main-content">
          <div className="welcome-header">
            <h1>Welcome Tulja Gogte to TRIAXIS</h1>
          </div>

          {/* Dashboard Grid */}
          <div className="dashboard-content">
            {/* Row 1 - Active Projects and Revenue */}
            <div className="widgets-row">
              {/* Active Projects Widget - KEEP WORKING AS IS */}
              <div className="widget-wrapper">
                <div 
                  className="active-projects-widget"
                  onClick={handleWidgetClick}
                >
                  <div className="widget-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="white"/>
                    </svg>
                  </div>
                  <div className="widget-content">
                    <div className="widget-header">Active Projects</div>
                    <div className="widget-number">{totalProjects}</div>
                    <div className="widget-text">Added Projects this month</div>
                  </div>
                </div>

              {/* Departments Modal Popup */}
            {showDepartments && (
              <div
                className="modal-backdrop"
                onClick={() => {
                  setShowDepartments(false);
                  setSelectedDepartment(null);
                }}
              >
                <div
                  className="modal-content"
                  onClick={e => e.stopPropagation()}
                >
                  {selectedDepartment === null ? (
                    // Step 1: Department List
                    <>
                      <h3>Select Department</h3>
                      <div className="modal-list">
                        {departmentsData.map((dept, idx) => (
                          <div
                            key={idx}
                            className="modal-item"
                            onClick={() => setSelectedDepartment(dept)}
                          >
                            <span>{dept.name}</span>
                            <span className="proj-count">
                              {dept.projects.length} Projects
                            </span>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    // Step 2: Project Table for selectedDepartment
                    <>
                      <button
                        className="modal-close"
                        onClick={() => setSelectedDepartment(null)}
                      >
                        ← Back
                      </button>
                      <h3>{selectedDepartment.name} Projects</h3>
                      {selectedDepartment.projects.length === 0 ? (
                        <p>No projects found.</p>
                      ) : (
                        <table className="projects-table">
                          <thead>
                            <tr>
                              <th>Project Name</th>
                              <th>Owner</th>
                              <th>Start Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {selectedDepartment.projects.map((p, i) => (
                              <tr key={i}>
                                <td>{p.name}</td>
                                <td>{p.owner}</td>
                                <td>{p.startDate}</td>
                                <td>{p.status}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </>
                  )}
                  <button
                    className="modal-close"
                    onClick={() => {
                      setShowDepartments(false);
                      setSelectedDepartment(null);
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}

              </div>

              {/* Revenue Widget */}
              <div className="revenue-widget">
                <div className="widget-icon revenue-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="white" strokeWidth="2"/>
                  </svg>
                </div>
                <div className="widget-content">
                  <div className="widget-header">Revenue</div>
                  <div className="widget-number">0</div>
                  <div className="widget-text">Revenue this month</div>
                </div>
              </div>
            </div>

            {/* Row 2 - Revenue Chart */}
            <div className="revenue-chart-section">
              <h2>Revenue</h2>
              <div className="no-data-chart">
                <div className="no-data-icon">
                  <svg width="80" height="80" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="#3498db" strokeWidth="2"/>
                    <path d="M12 6v6l4 2" stroke="#3498db" strokeWidth="2"/>
                  </svg>
                </div>
                <h3>No Data found</h3>
                <p>No data found</p>
              </div>
            </div>

            {/* Row 3 - Projects and Expenses */}
            <div className="charts-row">
              {/* Projects Pie Chart */}
              <div className="projects-section">
                <h2>Projects</h2>
               <h2>Projects</h2>
                    <PieChart
                      data={[120, 80, 50, 299]}         // your segment values
                      labels={['Dept A','Dept B','Dept C','Dept D']}
                    />
              </div>

              {/* Expenses Chart */}
              <div className="expenses-section">
                <h2>Expenses</h2>
                <div className="bar-chart-container">
                  <div className="bar-chart">
                    <div className="chart-y-axis">
                      <span>16,000,000</span>
                      <span>14,000,000</span>
                      <span>12,000,000</span>
                      <span>10,000,000</span>
                      <span>8,000,000</span>
                      <span>6,000,000</span>
                      <span>4,000,000</span>
                      <span>2,000,000</span>
                    </div>
                    <div className="chart-bars">
                      <div className="bar-group">
                        <div className="bar bar-1" style={{height: '60%'}}></div>
                        <div className="bar bar-2" style={{height: '40%'}}></div>
                      </div>
                      <div className="bar-group">
                        <div className="bar bar-3" style={{height: '80%'}}></div>
                        <div className="bar bar-4" style={{height: '85%'}}></div>
                      </div>
                      <div className="bar-group">
                        <div className="bar bar-5" style={{height: '45%'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Calendar Sidebar */}
        <aside className="calendar-sidebar">
          <div className="calendar-section">
            <div className="calendar-header">
              <h2>Calendar</h2>
              <button className="today-btn">today</button>
              <div className="calendar-nav">
                <button>‹</button>
                <button>›</button>
              </div>
            </div>
            <div className="calendar">
              <div className="calendar-title">August 2025</div>
              <div className="calendar-grid">
                <div className="calendar-day header">Sun</div>
                <div className="calendar-day header">Mon</div>
                <div className="calendar-day header">Tue</div>
                <div className="calendar-day header">Wed</div>
                <div className="calendar-day header">Thu</div>
                <div className="calendar-day header">Fri</div>
                <div className="calendar-day header">Sat</div>
                
                <div className="calendar-day other-month">27</div>
                <div className="calendar-day other-month">28</div>
                <div className="calendar-day other-month">29</div>
                <div className="calendar-day other-month">30</div>
                <div className="calendar-day other-month">31</div>
                <div className="calendar-day">1</div>
                <div className="calendar-day">2</div>
                
                <div className="calendar-day">3</div>
                <div className="calendar-day">4</div>
                <div className="calendar-day">5</div>
                <div className="calendar-day">6</div>
                <div className="calendar-day">7</div>
                <div className="calendar-day">8</div>
                <div className="calendar-day">9</div>
                
                <div className="calendar-day">10</div>
                <div className="calendar-day">11</div>
                <div className="calendar-day">12</div>
                <div className="calendar-day">13</div>
                <div className="calendar-day">14</div>
                <div className="calendar-day">15</div>
                <div className="calendar-day">16</div>
                
                <div className="calendar-day">17</div>
                <div className="calendar-day">18</div>
                <div className="calendar-day">19</div>
                <div className="calendar-day current-day">20</div>
                <div className="calendar-day">21</div>
                <div className="calendar-day">22</div>
                <div className="calendar-day">23</div>
              </div>
              <div className="calendar-activity">
                <div className="activity-header">Activity</div>
                <div className="activity-content">No Activities Found</div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default App;
