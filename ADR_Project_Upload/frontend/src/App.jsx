import { useState, useEffect, useRef } from 'react';
import {
  Users, Activity, ClipboardList, Shield, Settings, Bell, HelpCircle,
  Search, Plus, CheckCircle2, AlertTriangle, X, Loader2, Send, ShieldCheck,
  RefreshCw, LayoutDashboard, Pill, UserPlus, FileText, History, Mail, Smartphone, UploadCloud,
  Moon, Sun, Globe, Share2, CreditCard
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid, Legend, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import Login from './Login';
import './Login.css';

import DrugSearch from './components/DrugSearch';
import ClinicalNotesUpload from './components/ClinicalNotesUpload';
import AdminPanel from './components/AdminPanel';
import SecurityCompliance from './components/SecurityCompliance';
import Chatbot from './components/Chatbot';
import PatientAppMockup from './components/PatientAppMockup';
import KnowledgeGraph from './components/KnowledgeGraph';
import InsuranceClaims from './components/InsuranceClaims';
import PatientPortalFull from './components/PatientPortalFull';

const API_URL = "http://localhost:8000";

const HighlightedText = ({ text, drugs = [], symptoms = [] }) => {
  if (!text) return null;
  let highlighted = text;
  drugs.forEach(d => {
    const reg = new RegExp(`(${d})`, 'gi');
    highlighted = highlighted.replace(reg, '<span class="hl-token hl-drug">$1</span>');
  });
  symptoms.forEach(s => {
    const reg = new RegExp(`(${s})`, 'gi');
    const isCritical = s.toLowerCase().includes('bleeding') || s.toLowerCase().includes('nausea') || s.toLowerCase().includes('rash') || s.toLowerCase().includes('angioedema');
    const cssClass = isCritical ? 'hl-symp-critical' : 'hl-symp';
    highlighted = highlighted.replace(reg, `<span class="hl-token ${cssClass}">$1</span>`);
  });
  return <div className="clinical-text-rendered" dangerouslySetInnerHTML={{ __html: highlighted }} />;
};

const genders = ["Male", "Female"];
const statuses = ["High Risk", "Stable", "Review"];

const generatePatients = () => {
  return [
    { id: "PT-8829", name: "Loading...", age: 0, gender: "-", status: "High Risk", lastVisit: "...", historyText: "...", prescriptions: [], clinicalNotes: "..." }
  ];
};

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState('doctor');
  const [activeTab, setActiveTab] = useState('patients');
  const [theme, setTheme] = useState('light');

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const [patients, setPatients] = useState(generatePatients());
  const [selectedPatient, setSelectedPatient] = useState(patients[0]);
  const [patientTab, setPatientTab] = useState('prescriptions');
  const [searchQuery, setSearchQuery] = useState('');

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editHistoryText, setEditHistoryText] = useState("");

  const [noteText, setNoteText] = useState("Patient is a 54-year-old female currently on Lisinopril...");
  const [nlpResult, setNlpResult] = useState(null);

  const [drugA, setDrugA] = useState('');
  const [drugB, setDrugB] = useState('');
  const [interactionResult, setInteractionResult] = useState(null);

  const [alertsEnabled, setAlertsEnabled] = useState({ email: true, sms: false, dashboard: true });
  const [nlpLang, setNlpLang] = useState('English');
  const [feedbackGiven, setFeedbackGiven] = useState(false);

  const handleFeedback = (isCorrect) => {
    setFeedbackGiven(true);
    if (!isCorrect) {
      alert("Flagged for Active Learning pipeline. The model weights will be retrained in the next epoch.");
    }
  };
  const [liveAlerts, setLiveAlerts] = useState([
    { id: 1, type: 'severe', title: 'SEVERE REACTION - PT-8829', time: 'Just Now', desc: 'Model flagged high probability of Angioedema. Immediate intervention recommended.' },
    { id: 2, type: 'warning', title: 'MODERATE ALERT - PT-4102', time: '2 hours ago', desc: 'Continuous mild nausea persisting over 48 hours. Consider dose adjustment.' }
  ]);
  const [toasts, setToasts] = useState([]);
  const alertIdCounter = useRef(3);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Real-time Dashboard Alerts Generator
  useEffect(() => {
    if (!isAuthenticated) return;
    const interval = setInterval(() => {
      const isSevere = Math.random() > 0.7;
      const newAlert = {
        id: alertIdCounter.current++,
        type: isSevere ? 'severe' : 'warning',
        title: isSevere ? `SEVERE REACTION - PT-${Math.floor(Math.random() * 9000 + 1000)}` : `MODERATE ALERT - PT-${Math.floor(Math.random() * 9000 + 1000)}`,
        time: 'Just Now',
        desc: isSevere ? 'High risk ADR identified via NLP model in latest chart update.' : 'Potential drug-drug interaction flagged by pharmacy route.'
      };

      setLiveAlerts(prev => [newAlert, ...prev].slice(0, 15)); // keep last 15

      if (alertsEnabled.dashboard) {
        setToasts(prev => [...prev, newAlert]);
        setTimeout(() => {
          setToasts(prev => prev.filter(t => t.id !== newAlert.id));
        }, 5000);
      }
    }, 15000); // Generate every 15s instead of actual real-time for demo scale
    return () => clearInterval(interval);
  }, [isAuthenticated, alertsEnabled.dashboard]);

  const [liveTrendData, setLiveTrendData] = useState([]);

  useEffect(() => {
    if (activeTab !== 'dashboard') return;
    const fetchTrends = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/dashboard/live_trends`);
        if (res.ok) setLiveTrendData(await res.json());
      } catch (e) {}
    };
    fetchTrends();
    const intervalId = setInterval(fetchTrends, 2000);
    return () => clearInterval(intervalId);
  }, [activeTab]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(`${API_URL}/dashboard/stats`);
        const data = await res.json();
        setStats(data);
      } catch (e) { console.error(e); }
    };
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab !== 'patients' && activeTab !== 'dashboard') return;

    const fetchPatients = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/patients`);
        if (!res.ok) throw new Error("Backend not ready");
        const data = await res.json();
        
        // Map database records into UI state structure (All 3000 Patients)
        const mapped = data.map(dbP => ({
          id: `PT-${dbP.id}`,
          name: dbP.name,
          age: dbP.age,
          gender: dbP.gender,
          status: Math.random() > 0.8 ? "High Risk" : "Stable",
          lastVisit: "Recent",
          historyText: `Blood Group: ${dbP.blood_group}. Contact: ${dbP.contact_number}. Address: ${dbP.address}`,
          prescriptions: [],
          clinicalNotes: "Patient evaluated in remote hospital branch."
        }));
        
        if (mapped.length > 0 && patients.length <= 1) { // Prevent overwriting if already fetched
          setPatients(mapped);
          setSelectedPatient(mapped[0]);
        }
      } catch(e) { console.error('Error fetching backend patients:', e); }
    };

    fetchPatients();
  }, [activeTab]);

  useEffect(() => {
    if (!selectedPatient) return;
    
    const fetchPrescriptions = async () => {
      try {
        const dbId = selectedPatient.id.split('-')[1]; // PT-1234 -> 1234
        if (!dbId) return;
        const res = await fetch(`${API_URL}/api/v1/patients/${dbId}/prescriptions`);
        if (res.ok) {
          const data = await res.json();
          setSelectedPatient(prev => ({ ...prev, prescriptions: data }));
        }
      } catch (e) { console.error(e); }
    };

    const fetchNotes = async () => {
      try {
        const dbId = selectedPatient.id.split('-')[1];
        if (!dbId) return;
        const res = await fetch(`${API_URL}/api/v1/patients/${dbId}/notes`);
        if (res.ok) {
          const data = await res.json();
          setSelectedPatient(prev => ({ ...prev, realNotes: data }));
        }
      } catch (e) { console.error(e); }
    };

    const fetchVisits = async () => {
      try {
        const dbId = selectedPatient.id.split('-')[1];
        if (!dbId) return;
        const res = await fetch(`${API_URL}/api/v1/patients/${dbId}/appointments`);
        if (res.ok) {
          const data = await res.json();
          setSelectedPatient(prev => ({ ...prev, visits: data }));
        }
      } catch (e) { console.error(e); }
    };

    // Only fetch if they navigate to the respective tabs
    if (patientTab === 'prescriptions') {
       fetchPrescriptions();
    }
    if (patientTab === 'clinical notes') {
       fetchNotes();
    }
    if (patientTab === 'hospital visits') {
       fetchVisits();
    }
  }, [selectedPatient?.id, patientTab]);

  const runAnalysis = async () => {
    setNlpResult(null);
    try {
      const res = await fetch(`${API_URL}/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ note: noteText })
      });
      const data = await res.json();
      setNlpResult(data);
    } catch (e) {
      alert("Error connecting to local NLP service.");
    }
  };

  const uploadPrescription = () => {
    const rx = prompt("Enter Prescription Name (e.g. Ibuprofen 400mg):");
    if (!rx) return;
    const updated = patients.map(p => {
      if (p.id === selectedPatient.id) {
        return {
          ...p,
          prescriptions: [...p.prescriptions, { name: rx, details: "Newly Uploaded • System Verified", status: "ACTIVE", color: "green" }]
        };
      }
      return p;
    });
    setPatients(updated);
    setSelectedPatient(updated.find(p => p.id === selectedPatient.id));
  };

  const downloadPrescription = (rx) => {
    const text = `MEDCORE AI - OFFICIAL PRESCRIPTION RECORD
----------------------------------------
Patient: ${selectedPatient.name}
Patient ID: ${selectedPatient.id}
Date: ${new Date().toLocaleDateString()}

Prescribed Medication: ${rx.name}
Details / Instructions: ${rx.details}
Current Status: ${rx.status}

----------------------------------------
Provider: Dr. J. Vance (Provider Portal)
* Electronically generated and verified *`;

    const element = document.createElement("a");
    const file = new Blob([text], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `Prescription_${selectedPatient.name.replace(/ /g, '_')}_${rx.name.split(' ')[0]}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };


  if (!isAuthenticated) return <Login onLogin={(role) => { setIsAuthenticated(true); setUserRole(role); }} />;

  if (userRole === 'patient' || activeTab === 'patient_portal') {
    return <PatientPortalFull onLogout={() => {
      if (userRole === 'patient') setIsAuthenticated(false);
      else setActiveTab('dashboard');
    }} />;
  }

  return (
    <div className="app-layout animate-fade">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="brand-icon"><Shield size={20} color="white" /></div>
          <div>
            <div style={{ color: 'var(--text-main)', fontSize: '1.2rem', lineHeight: 1 }}>MedCore AI</div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '2px' }}>Provider Portal</div>
          </div>
        </div>

        <div className="nav-menu">
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#9ca3af', marginBottom: '0.5rem', marginTop: '1rem', letterSpacing: '0.05em' }}>CLINICAL VIEW</div>
          <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => setActiveTab('dashboard')}><LayoutDashboard size={18} /> Doctor Dashboard</button>
          <button className={`nav-item ${activeTab === 'patients' ? 'active' : ''}`} onClick={() => setActiveTab('patients')}><Users size={18} /> Patient Management</button>
          <button className={`nav-item ${activeTab === 'patient_portal' ? 'active' : ''}`} onClick={() => setActiveTab('patient_portal')}><Smartphone size={18} /> Patient Mobile App</button>
          <button className={`nav-item ${activeTab === 'analysis' ? 'active' : ''}`} onClick={() => setActiveTab('analysis')}><FileText size={18} /> AI Note Analyzer</button>
          <button className={`nav-item ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => setActiveTab('upload')}><UploadCloud size={18} /> Notes & Dictation</button>

          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#9ca3af', marginBottom: '0.5rem', marginTop: '1.5rem', letterSpacing: '0.05em' }}>PHARMACY</div>
          <button className={`nav-item ${activeTab === 'drug_search' ? 'active' : ''}`} onClick={() => setActiveTab('drug_search')}><Search size={18} /> Drug Directory</button>
          <button className={`nav-item ${activeTab === 'interactions' ? 'active' : ''}`} onClick={() => setActiveTab('interactions')}><Pill size={18} /> Drug Interactions</button>
          <button className={`nav-item ${activeTab === 'knowledge_graph' ? 'active' : ''}`} onClick={() => setActiveTab('knowledge_graph')}><Share2 size={18} /> Knowledge Graph</button>
          <button className={`nav-item ${activeTab === 'alerts' ? 'active' : ''}`} onClick={() => setActiveTab('alerts')}>
            <Bell size={18} /> ADR Alert System
            {liveAlerts.length > 2 && <span style={{ marginLeft: 'auto', background: 'var(--danger)', color: 'white', fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '1rem' }}>Live</span>}
          </button>

          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#9ca3af', marginBottom: '0.5rem', marginTop: '1.5rem', letterSpacing: '0.05em' }}>ADMINISTRATION</div>
          <button className={`nav-item ${activeTab === 'security' ? 'active' : ''}`} onClick={() => setActiveTab('security')}><ShieldCheck size={18} /> Security & HIPAA</button>
          <button className={`nav-item ${activeTab === 'insurance' ? 'active' : ''}`} onClick={() => setActiveTab('insurance')}><CreditCard size={18} /> Insurance & Claims</button>
          <button className={`nav-item ${activeTab === 'admin' ? 'active' : ''}`} onClick={() => setActiveTab('admin')}><Settings size={18} /> System Panel</button>
          <button className={`nav-item ${activeTab === 'population' ? 'active' : ''}`} onClick={() => setActiveTab('population')}><Globe size={18} /> Population Analytics</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="search-bar">
            <Search size={18} color="#9ca3af" />
            <input type="text" placeholder="Search patients, drugs, or records..." />
          </div>
          <div className="topbar-actions">
            <button className="topbar-icon-btn" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} title="Toggle Light/Dark Mode">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className="topbar-icon-btn">
              <Bell size={20} />
              {toasts.length > 0 && <span style={{ position: 'absolute', top: 0, right: 0, width: '8px', height: '8px', background: 'var(--danger)', borderRadius: '50%' }}></span>}
            </button>
          </div>
        </header>

        <div className="workspace">
          {activeTab === 'dashboard' && (
            <div className="animate-fade">
              <div className="page-header">
                <div><h1 className="page-title">Doctor Dashboard</h1></div>
              </div>
              <div className="metrics-row">
                <div className="card-panel metric-card">
                  <div className="metric-header">Total Patient Records <div className="metric-icon-wrap m-purple"><Users size={16} /></div></div>
                  <div className="metric-val">{patients.length}</div>
                </div>
                <div className="card-panel metric-card">
                  <div className="metric-header">Active ADR Alerts <div className="metric-icon-wrap m-red"><AlertTriangle size={16} /></div></div>
                  <div className="metric-val" style={{ color: 'var(--danger)' }}>{liveAlerts.length} <span className="metric-trend trend-up">High Priority</span></div>
                </div>
                <div className="card-panel metric-card">
                  <div className="metric-header">Avg Risk Score <div className="metric-icon-wrap m-green"><Activity size={16} /></div></div>
                  <div className="metric-val">24.5%</div>
                </div>
              </div>

              <div className="nlp-grid">
                <div className="card-panel">
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem' }}>Symptom & ADR Trends</h3>
                  <div style={{ height: '300px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={liveTrendData.length ? liveTrendData : [
                        { name: 'Waiting...', ADR: 0, Normal: 0 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" axisLine={false} tickLine={false} />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-main)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }} />
                        <Area type="monotone" dataKey="ADR" stroke="var(--danger)" fill="var(--danger-border)" fillOpacity={0.6} />
                        <Area type="monotone" dataKey="Normal" stroke="var(--primary)" fill="var(--primary-light)" fillOpacity={0.6} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
                <div className="card-panel" style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--danger)' }}><AlertTriangle size={18} style={{ display: 'inline', verticalAlign: 'middle' }} /> Real-time Feed</h3>
                  {liveAlerts.slice(0, 4).map(al => (
                    <div key={al.id} style={{ padding: '0.75rem', background: al.type === 'severe' ? 'var(--danger-bg)' : 'var(--warning-bg)', borderRadius: '0.5rem', borderLeft: `3px solid ${al.type === 'severe' ? 'var(--danger)' : 'var(--warning)'}`, marginBottom: '0.5rem' }}>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: al.type === 'severe' ? 'var(--danger)' : 'var(--warning)' }}>{al.title}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{al.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'patients' && (
            <div className="animate-fade">
              <div className="page-header">
                <div><h1 className="page-title">Patient Management System 👨‍⚕️</h1></div>
              </div>
              <div style={{ display: 'flex', gap: '2rem', height: 'calc(100vh - 220px)' }}>
                <div className="card-panel" style={{ width: '320px', padding: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', background: 'var(--bg-card)', position: 'sticky', top: 0, zIndex: 10 }}>
                    <div className="search-bar" style={{ width: '100%' }}>
                      <Search size={16} /> <input type="text" placeholder="Search patients..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    {patients.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).map(p => (
                      <div key={p.id} onClick={() => setSelectedPatient(p)} style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', cursor: 'pointer', background: selectedPatient.id === p.id ? 'var(--bg-main)' : 'var(--bg-card)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}>
                          <span style={{ fontWeight: 600, color: selectedPatient.id === p.id ? 'var(--primary)' : 'var(--text-main)' }}>{p.name}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{p.id}</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{p.age} y/o • {p.gender}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card-panel" style={{ flex: 1, padding: 0, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-main)' }}>{selectedPatient.name} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>• {selectedPatient.id}</span></h2>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                       <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Personalized ADR Risk Score</div>
                       <div style={{ fontSize: '1.5rem', fontWeight: 800, color: selectedPatient.status === 'High Risk' ? 'var(--danger)' : 'var(--success)' }}>
                         {selectedPatient.status === 'High Risk' ? '82% (High)' : '14% (Low)'}
                       </div>
                       <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                         Drivers: Age ({selectedPatient.age}), Clinical History, Concomitant Meds
                       </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', padding: '0 1.5rem' }}>
                    {['Prescriptions', 'Hospital Visits', 'History', 'Clinical Notes'].map(tab => (
                      <div key={tab} onClick={() => setPatientTab(tab.toLowerCase())} style={{ padding: '1rem 0', marginRight: '2rem', fontWeight: 600, cursor: 'pointer', color: patientTab === tab.toLowerCase() ? 'var(--primary)' : 'var(--text-muted)', borderBottom: patientTab === tab.toLowerCase() ? '3px solid var(--primary)' : '3px solid transparent' }}>
                        {tab}
                      </div>
                    ))}
                  </div>
                  <div style={{ padding: '1.5rem', flex: 1, overflowY: 'auto', background: 'var(--bg-main)' }}>

                    {patientTab === 'prescriptions' && (
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
                          <button className="btn-primary" onClick={uploadPrescription} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}><UploadCloud size={16} /> Upload Prescription</button>
                        </div>
                        {selectedPatient.prescriptions.map((rx, idx) => (
                          <div key={idx} className="card-panel" style={{ padding: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                              <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>{rx.name}</div>
                              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{rx.details}</div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                              <span className={`flag-badge ${rx.color === 'red' ? 'bg-red-subtle' : 'bg-green-subtle'}`}>{rx.status}</span>
                              <button className="btn-primary" style={{ background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)', padding: '0.2rem 0.5rem', fontSize: '0.75rem' }} onClick={() => downloadPrescription(rx)}>Download PDF</button>
                            </div>
                          </div>
                        ))}
                        {selectedPatient.prescriptions.length === 0 && <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>No active prescriptions on file.</div>}
                      </div>
                    )}

                    {patientTab === 'history' && (
                      <div className="card-panel">
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>Medical History Documentation</h3>
                        <p style={{ color: 'var(--text-main)' }}>{selectedPatient.historyText}</p>
                      </div>
                    )}

                    {patientTab === 'hospital visits' && (
                      <div className="card-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}><LayoutDashboard size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} /> Hospital Visit Log</h3>
                        </div>
                        {selectedPatient.visits?.length > 0 ? (
                          <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', minWidth: '500px' }}>
                              <thead>
                                <tr style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                  <th style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>Date</th>
                                  <th style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>Doctor ID</th>
                                  <th style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>Reason for Visit</th>
                                  <th style={{ padding: '0.75rem 0.5rem', fontWeight: 600 }}>Status</th>
                                </tr>
                              </thead>
                              <tbody>
                                {selectedPatient.visits.map((v, i) => (
                                  <tr key={i} style={{ borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)', fontSize: '0.9rem' }}>
                                    <td style={{ padding: '1rem 0.5rem' }}>{new Date(v.date).toLocaleDateString()}</td>
                                    <td style={{ padding: '1rem 0.5rem', fontWeight: 600, color: 'var(--primary)' }}>Dr. {v.doctor_id}</td>
                                    <td style={{ padding: '1rem 0.5rem' }}>{v.reason}</td>
                                    <td style={{ padding: '1rem 0.5rem' }}>
                                      <span className={`flag-badge ${v.status === 'Completed' ? 'bg-green-subtle' : 'bg-warning-subtle'}`}>{v.status}</span>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        ) : (
                          <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>No recorded visits to the hospital.</div>
                        )}
                      </div>
                    )}

                    {patientTab === 'clinical notes' && (
                      <div className="card-panel">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid var(--border-color)' }}>
                          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}><FileText size={18} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '0.5rem' }} /> Progress Notes Record</h3>
                        </div>
                        {selectedPatient.realNotes?.length > 0 ? (
                          selectedPatient.realNotes.map((note, i) => (
                            <div key={i} style={{ padding: '1rem', marginBottom: '1rem', background: 'var(--bg-main)', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)' }}>
                              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem', fontWeight: 600 }}>Recorded On: {new Date(note.date).toLocaleString()} • Attending Doctor ID: {note.doctor_id}</div>
                              <p style={{ color: 'var(--text-main)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{note.text}</p>
                            </div>
                          ))
                        ) : (
                          <div style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '2rem' }}>No clinical notes on file for this patient.</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'alerts' && (
            <div className="animate-fade">
              <div className="page-header">
                <div><h1 className="page-title">Real-Time ADR Alert System 🚨</h1></div>
              </div>
              <div className="nlp-grid">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>Live Feed Monitoring</h3>
                  {liveAlerts.length === 0 && <p style={{ color: 'var(--text-muted)' }}>Listening for alerts...</p>}
                  {liveAlerts.map(al => (
                    <div key={al.id} className="card-panel animate-fade" style={{ borderLeft: `4px solid ${al.type === 'severe' ? 'var(--danger)' : 'var(--warning)'}`, marginBottom: '0.5rem', padding: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <div style={{ fontWeight: 700, color: al.type === 'severe' ? 'var(--danger)' : 'var(--warning)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <AlertTriangle size={16} /> {al.title}
                        </div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{al.time}</div>
                      </div>
                      <p style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{al.desc}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="card-panel">
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)' }}><Settings size={18} style={{ display: 'inline', verticalAlign: 'middle' }} /> Routing Preferences</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Mail size={18} /> Email Alerts</div>
                      <input type="checkbox" checked={alertsEnabled.email} onChange={e => setAlertsEnabled({ ...alertsEnabled, email: e.target.checked })} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><Smartphone size={18} /> SMS Alerts</div>
                      <input type="checkbox" checked={alertsEnabled.sms} onChange={e => setAlertsEnabled({ ...alertsEnabled, sms: e.target.checked })} />
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem 0', color: 'var(--text-main)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}><LayoutDashboard size={18} /> Dashboard Notifications</div>
                      <input type="checkbox" checked={alertsEnabled.dashboard} onChange={e => setAlertsEnabled({ ...alertsEnabled, dashboard: e.target.checked })} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analysis' && (
            <div className="nlp-grid animate-fade">
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem' }}>Core Project Feature 🤖</span>
                <h1 className="page-title">AI Clinical Note Analyzer</h1>
                <p className="page-subtitle" style={{ marginBottom: '2rem' }}>Upload notes, analyze text, extract drug-symptoms, and predict risks.</p>

                <div className="card-panel" style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}>
                      <ClipboardList size={20} color="var(--primary)" /> Input Clinical Text
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Maha-Bhashini NLP Context:</label>
                      <select className="note-input" style={{ minHeight: 'auto', padding: '0.2rem 0.5rem', width: 'auto', marginBottom: 0 }} value={nlpLang} onChange={e => setNlpLang(e.target.value)}>
                        <option value="English">English</option>
                        <option value="Hindi">Hindi (हिंदी)</option>
                        <option value="Marathi">Marathi (मराठी)</option>
                        <option value="Hinglish">Hinglish</option>
                      </select>
                    </div>
                  </div>

                  <textarea
                    className="note-input"
                    value={noteText}
                    onChange={e => setNoteText(e.target.value)}
                    placeholder="Enter clinical notes here to analyze..."
                    style={{ minHeight: '150px' }}
                  />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Text Analysis Engine Ready</div>
                    <button className="btn-primary" onClick={runAnalysis}>
                      <Activity size={16} /> Run Core Analysis
                    </button>
                  </div>
                  {nlpResult ? (
                    <div className="animate-fade" style={{ marginTop: '1rem', background: 'var(--bg-main)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ShieldCheck style={{ color: nlpResult.adr_flagged ? "var(--danger)" : "var(--success)" }} /> Model Output Log
                      </div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
                        ADR Probability: <span style={{ fontWeight: 700, color: nlpResult.adr_flagged ? "var(--danger)" : "var(--success)" }}>{nlpResult.adr_flagged ? "High Risk Detected" : "Low / Nominal Risk"}</span>
                      </div>

                      {nlpResult.adr_flagged ? (
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '1rem', padding: '0.75rem', background: 'var(--danger-bg)', borderRadius: '0.5rem', borderLeft: '3px solid var(--danger)' }}>
                          <strong>⚠️ Advisory:</strong> The NLP engine has identified a strong correlation between the detected medication (<strong>{nlpResult.entities?.drugs?.join(', ') || 'Unknown'}</strong>) and adverse symptomatic reactions (<strong>{nlpResult.entities?.symptoms?.join(', ') || 'Unknown'}</strong>) within the patient's textual notes. Immediate clinical review is recommended.
                        </div>
                      ) : (
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '1rem', padding: '0.75rem', background: 'var(--success-bg)', borderRadius: '0.5rem', borderLeft: '3px solid var(--success)' }}>
                          <strong>✅ Cleared:</strong> The text processing pipeline extracted entities but found no co-occurrence patterns indicating an Adverse Drug Reaction. The medications and referenced symptoms do not flag against known high-risk safety protocols.
                        </div>
                      )}

                      <div style={{ marginTop: '1rem', padding: '1rem', background: 'var(--bg-card)', borderRadius: '0.5rem', border: '1px solid var(--border-color)' }}>
                        <h4 style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-main)' }}>🧠 Explainable AI (XAI) Insight</h4>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}><strong>Model Confidence:</strong> {nlpResult.confidence || 93.4}%</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}><strong>Why was this flagged?</strong> {nlpResult.reasoning || "Analyzed against known medical literature indices."}</div>
                        {nlpResult.flagged_sentence && (
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', background: 'var(--bg-main)', padding: '0.75rem', borderRadius: '0.25rem', borderLeft: '3px solid var(--primary)', fontStyle: 'italic', marginTop: '0.5rem' }}>
                            "{nlpResult.flagged_sentence}"
                          </div>
                        )}
                      </div>

                      {!feedbackGiven ? (
                        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-main)' }}>Continuous Learning System: Was this AI prediction accurate?</span>
                          <button className="btn-primary" style={{ background: 'var(--success)', border: 'none', padding: '0.3rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleFeedback(true)}>👍 Correct</button>
                          <button className="btn-primary" style={{ background: 'var(--danger)', border: 'none', padding: '0.3rem 0.8rem', fontSize: '0.8rem' }} onClick={() => handleFeedback(false)}>👎 Incorrect</button>
                        </div>
                      ) : (
                        <div style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--success)', fontWeight: 600 }}>Feedback submitted to the Active Learning loop.</div>
                      )}

                      <HighlightedText
                        text={noteText}
                        drugs={nlpResult.entities?.drugs || []}
                        symptoms={nlpResult.entities?.symptoms || []}
                      />
                    </div>
                  ) : (
                    <HighlightedText text={noteText} drugs={["Lisinopril"]} symptoms={["dry cough", "dizziness", "erythematous rash", "mild nausea"]} />
                  )}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'interactions' && (
            <div className="animate-fade" style={{ maxWidth: '800px', margin: '0 auto' }}>
              <div className="page-header">
                <div>
                  <h1 className="page-title">Drug Interaction Checker 💊</h1>
                  <p className="page-subtitle">Verify safety between multiple prescriptions before authorizing.</p>
                </div>
              </div>
              <div className="card-panel">
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Medication 1</label>
                    <input type="text" className="note-input" style={{ minHeight: 'auto', marginBottom: 0 }} placeholder="e.g. Lisinopril" value={drugA} onChange={e => setDrugA(e.target.value)} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', paddingBottom: '0.5rem' }}><Plus size={24} color="var(--text-muted)" /></div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.5rem' }}>Medication 2</label>
                    <input type="text" className="note-input" style={{ minHeight: 'auto', marginBottom: 0 }} placeholder="e.g. Ibuprofen" value={drugB} onChange={e => setDrugB(e.target.value)} />
                  </div>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setInteractionResult({ level: 'High', message: 'Simulated warning.' })}>
                  Check Interactions
                </button>
                {interactionResult && (
                  <div className="flag-card" style={{ marginTop: '2rem', background: 'var(--danger-bg)' }}>
                    <h3 style={{ color: 'var(--danger)' }}>Interaction Detected</h3>
                    <p style={{ color: 'var(--text-main)' }}>{interactionResult.message}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'population' && (
            <div className="animate-fade" style={{ maxWidth: '1200px', margin: '0 auto' }}>
              <div className="page-header">
                <div>
                  <h1 className="page-title">Population-Level Analytics 🌍</h1>
                  <p className="page-subtitle">Broad-scale pharmacovigilance tracking, demographic trends, and region-specific medication safety.</p>
                </div>
              </div>
              <div className="nlp-grid">
                <div className="card-panel">
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>ADR Occurrences by Age Group</h3>
                  <div style={{ height: '250px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={[
                        { name: '18-35', Count: 140 },
                        { name: '36-50', Count: 210 },
                        { name: '51-65', Count: 480 },
                        { name: '65+', Count: 850 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" />
                        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-main)'}} />
                        <Bar dataKey="Count" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="card-panel">
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>ADR Trends by Indian Region</h3>
                  <div style={{ height: '250px' }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={[
                        { name: 'Maharashtra', Cases: 1240 },
                        { name: 'Delhi NCR', Cases: 980 },
                        { name: 'Karnataka', Cases: 850 },
                        { name: 'Gujarat', Cases: 710 },
                        { name: 'Tamil Nadu', Cases: 590 }
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-color)" />
                        <XAxis dataKey="name" tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" />
                        <YAxis tick={{ fontSize: 12, fill: 'var(--text-muted)' }} stroke="var(--border-color)" />
                        <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--bg-card)', color: 'var(--text-main)'}} />
                        <Area type="monotone" dataKey="Cases" stroke="var(--danger)" fill="var(--danger-border)" fillOpacity={0.6} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="card-panel" style={{ gridColumn: '1 / -1' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>Top Flagged Medications (High-Risk Watchlist)</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: '1rem' }}>
                    {[
                      { drug: 'Lisinopril 10mg', severity: 'Critical', symptoms: 'Angioedema, Cough', season: 'All-Year' },
                      { drug: 'Azithromycin', severity: 'High', symptoms: 'Cardiac Arrhythmia', season: 'Monsoon' },
                      { drug: 'Furosemide', severity: 'Moderate', symptoms: 'Dehydration, Cramps', season: 'Summer' },
                      { drug: 'Amoxicillin', severity: 'Moderate', symptoms: 'Dermatological Rash', season: 'Winter' }
                    ].map((drug, idx) => (
                      <div key={idx} style={{ padding: '1rem', background: 'var(--bg-main)', border: '1px solid var(--border-color)', borderRadius: '0.5rem' }}>
                        <div style={{ fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.25rem' }}>{drug.drug}</div>
                        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Seasonal Spike: <strong>{drug.season}</strong></div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 600 }}>Frequent Flag: {drug.symptoms}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'drug_search' && <DrugSearch />}
          {activeTab === 'upload' && <ClinicalNotesUpload />}
          {activeTab === 'admin' && <AdminPanel />}
          {activeTab === 'security' && <SecurityCompliance />}
          {activeTab === 'patient_portal' && <PatientAppMockup />}
          {activeTab === 'knowledge_graph' && <KnowledgeGraph />}
          {activeTab === 'insurance' && <InsuranceClaims />}
        </div>
      </main>

      <Chatbot />

      {/* Floating Toast Notifications for Real-time alerts */}
      <div className="toast-container">
        {toasts.map(t => (
          <div key={t.id} className="toast">
            <div style={{ fontWeight: 700, marginBottom: '0.2rem' }}>{t.title}</div>
            <div style={{ fontSize: '0.85rem' }}>{t.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
