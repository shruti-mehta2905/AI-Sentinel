import { useState } from 'react'
import './App.css'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'
function App() {
  const threatData = [
  { day: 'Mon', threats: 12 },
  { day: 'Tue', threats: 19 },
  { day: 'Wed', threats: 8 },
  { day: 'Thu', threats: 24 },
  { day: 'Fri', threats: 15 },
  { day: 'Sat', threats: 10 },
  { day: 'Sun', threats: 18 },
]
const severityData = [
  { name: 'High', value: 8, color: '#ff5263' },
  { name: 'Medium', value: 12, color: '#ffc857' },
  { name: 'Low', value: 18, color: '#00f5a0' },
]
  const [activeTab, setActiveTab] = useState('Overview')
  return (
    <div className="dashboard">

      <header className="navbar">
        <h2>🛡 AI SENTINEL</h2>
        <span className="status">
          ● SYSTEM ONLINE
        </span>
      </header>

      
<div className="app-layout">

  <aside className="sidebar">
    <h3>MENU</h3>

    
<div
  className={`nav-item ${activeTab === 'Overview' ? 'active' : ''}`}
  onClick={() => setActiveTab('Overview')}
>
  ◈ Overview
</div>

<div
  className={`nav-item ${activeTab === 'Threat Detection' ? 'active' : ''}`}
  onClick={() => setActiveTab('Threat Detection')}
>
  ◉ Threat Detection
</div>

<div
  className={`nav-item ${activeTab === 'Network Monitor' ? 'active' : ''}`}
  onClick={() => setActiveTab('Network Monitor')}
>
  ⌘ Network Monitor
</div>

<div
  className={`nav-item ${activeTab === 'Reports' ? 'active' : ''}`}
  onClick={() => setActiveTab('Reports')}
>
  ▤ Reports
</div>

<div
  className={`nav-item ${activeTab === 'Settings' ? 'active' : ''}`}
  onClick={() => setActiveTab('Settings')}
>
  ⚙ Settings
</div>

  </aside>

  <main className="main-content">
{activeTab !== 'Overview' && (
  <div className="page-heading">
    <h1>{activeTab}</h1>
    <p className="subtitle">
      AI Sentinel Security Management System
    </p>
  </div>
)}

       {activeTab === 'Overview' && (
  <>
    <h1>Security Operations Center</h1>
    <p className="subtitle">
      Real-time Threat Monitoring Dashboard
    </p>

    <section className="stats">
      <div className="card">
        <p>Total Threats</p>
        <h2>128</h2>
        <span>Demo detected events</span>
      </div>

      <div className="card">
        <p>Active Threats</p>
        <h2 className="red">08</h2>
        <span>Demo alerts requiring attention</span>
      </div>

      <div className="card">
        <p>Systems Protected</p>
        <h2 className="green">24</h2>
        <span>Sample monitored systems</span>
      </div>
    </section>

    <section className="monitor">
      <h2>Threat Monitoring</h2>
      <div className="radar">
        <div className="radar-circle">
          <div className="radar-circle inner">
            <div className="radar-dot"></div>
          </div>
        </div>
      </div>
      <p className="radar-status">
        Demo monitoring visualization
      </p>
    </section>
    <section className="monitor">
  <h2>Weekly Threat Activity</h2>

  <div style={{ width: '100%', height: 300 }}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={threatData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#233747" />
        <XAxis dataKey="day" stroke="#8495a8" />
        <YAxis stroke="#8495a8" />
        <Tooltip
          contentStyle={{
            background: '#111d2b',
            border: '1px solid #233747',
            color: '#ffffff'
          }}
        />
        <Bar dataKey="threats" fill="#00f5a0" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
</section>
<section className="monitor">
  <h2>Threat Severity Distribution</h2>

  <div style={{ width: '100%', height: 300 }}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={severityData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {severityData.map((entry, index) => (
            <Cell key={index} fill={entry.color} />
          ))}
        </Pie>

        <Tooltip
          contentStyle={{
            background: '#111d2b',
            border: '1px solid #233747',
            color: '#ffffff'
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  </div>
</section>
<section className="stats analytics-summary">

  <div className="card">
    <p>High Severity</p>
    <h2 className="red">08</h2>
    <span>Critical demo alerts</span>
  </div>

  <div className="card">
    <p>Medium Severity</p>
    <h2 style={{ color: '#ffc857' }}>12</h2>
    <span>Moderate demo alerts</span>
  </div>

  <div className="card">
    <p>Low Severity</p>
    <h2 className="green">18</h2>
    <span>Low priority demo alerts</span>
  </div>

</section>
  </>
)}

{activeTab === 'Threat Detection' && (
  <section className="activity">
    <h2>Threat Detection Center</h2>

    <div className="activity-item">
      <span className="threat-dot red-bg"></span>
      <div>
        <h3>Suspicious Login Attempt</h3>
        <p>Demo alert: Multiple failed login attempts</p>
      </div>
      <span className="severity high">HIGH</span>
    </div>

    <div className="activity-item">
      <span className="threat-dot yellow-bg"></span>
      <div>
        <h3>Unusual Network Activity</h3>
        <p>Demo alert: Unusual traffic pattern</p>
      </div>
      <span className="severity medium">MEDIUM</span>
    </div>

    <div className="activity-item">
      <span className="threat-dot green-bg"></span>
      <div>
        <h3>Firewall Status</h3>
        <p>Demo status: Services operational</p>
      </div>
      <span className="severity low">LOW</span>
    </div>
  </section>
)}
  {activeTab === 'Network Monitor' && (
  <section className="stats">
    <div className="card">
      <p>Network Status</p>
      <h2 className="green">ONLINE</h2>
      <span>Demo network status</span>
    </div>

    <div className="card">
      <p>Connected Devices</p>
      <h2>24</h2>
      <span>Sample device count</span>
    </div>

    <div className="card">
      <p>Network Health</p>
      <h2 className="green">STABLE</h2>
      <span>Sample health indicator</span>
    </div>
  </section>
)}     
        {activeTab === 'Reports' && (
  <section className="activity">
    <h2>Security Reports</h2>

    <div className="activity-item">
      <div>
        <h3>Weekly Security Report</h3>
        <p>Summary of demo security events</p>
      </div>
      <span className="severity high">8 ALERTS</span>
    </div>

    <div className="activity-item">
      <div>
        <h3>Network Activity Report</h3>
        <p>Sample network monitoring summary</p>
      </div>
      <span className="severity medium">24 DEVICES</span>
    </div>

    <div className="activity-item">
      <div>
        <h3>System Health Report</h3>
        <p>Sample system status overview</p>
      </div>
      <span className="severity low">STABLE</span>
    </div>
  </section>
)}
{activeTab === 'Settings' && (
  <section className="activity">
    <h2>System Settings</h2>

    <div className="activity-item">
      <div>
        <h3>System Status</h3>
        <p>AI Sentinel dashboard is running</p>
      </div>
      <span className="severity low">ONLINE</span>
    </div>

    <div className="activity-item">
      <div>
        <h3>Notifications</h3>
        <p>Demo notification settings</p>
      </div>
      <span className="severity low">ENABLED</span>
    </div>

    <div className="activity-item">
      <div>
        <h3>Dashboard Version</h3>
        <p>AI Sentinel v1.0</p>
      </div>
      <span className="severity medium">BETA</span>
    </div>
  </section>
)}   
      </main>
    </div>
    </div>
  )
}

export default App
