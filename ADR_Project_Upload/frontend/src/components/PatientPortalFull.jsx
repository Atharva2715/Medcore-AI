import { useState, useRef, useEffect } from 'react';
import { 
  LayoutDashboard, FileText, Pill, Activity, User, Bell, Settings, 
  Heart, Download, Search, CheckCircle2, AlertCircle, ChevronRight,
  Plus, UploadCloud, MessageSquare, Bot, AlertTriangle, ShieldCheck,
  Moon, Sun, X, FileImage, Watch, BookOpen, Smartphone, FileArchive, ActivitySquare, ShieldAlert
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import Chatbot from './Chatbot';

export default function PatientPortalFull({ onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('light');
  const [bookingModal, setBookingModal] = useState(false);
  const [toast, setToast] = useState(null);

  // Booking states
  const [doctors, setDoctors] = useState([
    { id: 1, full_name: 'Dr. Sarah Mitchell (Cardiology)' },
    { id: 2, full_name: 'Dr. Thorne (Endocrinology)' }
  ]);
  const [selectedDoc, setSelectedDoc] = useState('Dr. Sarah Mitchell (Cardiology)');
  const [bookingDate, setBookingDate] = useState('');
  const [bookingReason, setBookingReason] = useState('');

  useEffect(() => {
    // Fetch real doctors from Backend db session
    fetch('http://localhost:8000/api/v1/users')
      .then(res => res.json())
      .then(data => {
        if (!data || !Array.isArray(data)) return;
        const docs = data.filter(u => u.role === 'Doctor' || (u.name && u.name.includes('Dr')));
        if (docs.length > 0) {
          const normalizedDocs = docs.map(d => ({ ...d, full_name: d.name || d.full_name }));
          setDoctors(normalizedDocs);
          setSelectedDoc(normalizedDocs[0].full_name);
        }
      })
      .catch(e => console.log('Mocking doctors...', e));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const messages = [
        "💧 Reminder: Time to log your afternoon water intake.",
        "💊 Upcoming: Metformin is due in 45 minutes.",
        "🩺 Note: Dr. Sarah Mitchell reviewed your latest blood panel."
      ];
      setToast(messages[Math.floor(Math.random() * messages.length)]);
      setTimeout(() => setToast(null), 6000);
    }, 20000);
    return () => clearInterval(timer);
  }, []);
  
  return (
    <div className={`patient-portal-wrapper ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`} style={{ display: 'flex', minHeight: '100vh', background: '#f5f7f9', fontFamily: '"Inter", sans-serif', color: '#1e293b', transition: 'all 0.3s ease' }}>
      
      <style>{`
        .patient-portal-wrapper * {
          transition: background-color 0.3s ease, border-color 0.3s ease;
        }
        .dark-theme {
          background: #0f172a !important;
          color: #f8fafc !important;
        }
        .dark-theme aside, .dark-theme header {
          background: #1e293b !important;
          border-color: #334155 !important;
        }
        .dark-theme [style*="background: white"],
        .dark-theme [style*="background: #ffffff"],
        .dark-theme [style*="background: rgb(255, 255, 255)"] {
          background: #1e293b !important;
          border-color: #334155 !important;
          color: #e2e8f0 !important;
        }
        .dark-theme [style*="background: #f8fafc"],
        .dark-theme [style*="background: #f5f7f9"],
        .dark-theme [style*="background: rgb(248, 250, 252)"],
        .dark-theme [style*="background: rgb(245, 247, 249)"] {
          background: #0f172a !important;
          border-color: #334155 !important;
        }
        .dark-theme [style*="color: #1e293b"],
        .dark-theme [style*="color: rgb(30, 41, 59)"] { color: #f8fafc !important; }
        
        .dark-theme [style*="color: #64748b"],
        .dark-theme [style*="color: rgb(100, 116, 139)"],
        .dark-theme [style*="color: #475569"],
        .dark-theme [style*="color: rgb(71, 85, 105)"] { color: #94a3b8 !important; }
        
        .dark-theme [style*="color: #0f766e"],
        .dark-theme [style*="color: rgb(15, 118, 110)"] { color: #2dd4bf !important; }
        .dark-theme [style*="background: #0f766e"] { background: #0d9488 !important; }
        
        .dark-theme [style*="background: #e2e8f0"],
        .dark-theme [style*="background: #f1f5f9"],
        .dark-theme [style*="background: rgb(226, 232, 240)"] { background: #334155 !important; color: #cbd5e1 !important; }

        .dark-theme input, .dark-theme textarea, .dark-theme select {
          background: #0f172a !important;
          color: white !important;
          border-color: #334155 !important;
        }

        .dark-theme .recharts-cartesian-grid-horizontal line,
        .dark-theme .recharts-cartesian-grid-vertical line {
          stroke: #334155 !important;
        }
        .dark-theme .recharts-text {
          fill: #94a3b8 !important;
        }
      `}</style>
      
      {/* Sidebar */}
      <aside style={{ width: '260px', background: '#ffffff', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', position: 'fixed', height: '100vh', zIndex: 50 }}>
        <div style={{ padding: '2rem 1.5rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f766e', margin: 0, lineHeight: 1.2 }}>MedCore<br/>Patient Portal</h2>
        </div>

        <nav style={{ flex: 1, padding: '0 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <NavBtn icon={<LayoutDashboard size={20} />} label="Dashboard" active={activeTab === 'dashboard'} onClick={() => setActiveTab('dashboard')} theme={theme} />
          <NavBtn icon={<FileArchive size={20} />} label="Document Vault" active={activeTab === 'reports'} onClick={() => setActiveTab('reports')} theme={theme} />
          <NavBtn icon={<Pill size={20} />} label="Medications" active={activeTab === 'medications'} onClick={() => setActiveTab('medications')} theme={theme} />
          <NavBtn icon={<Activity size={20} />} label="Wellness Check" active={activeTab === 'wellness'} onClick={() => setActiveTab('wellness')} theme={theme} />
          <NavBtn icon={<Watch size={20} />} label="Wearables" active={activeTab === 'wearables'} onClick={() => setActiveTab('wearables')} theme={theme} />
          <NavBtn icon={<BookOpen size={20} />} label="Drug Explorer" active={activeTab === 'drug_explorer'} onClick={() => setActiveTab('drug_explorer')} theme={theme} />
          <NavBtn icon={<User size={20} />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} theme={theme} />
        </nav>

        <div style={{ padding: '1.5rem', borderTop: '1px solid #e2e8f0' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#0f766e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>A</div>
            <div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f766e' }}>Aarav Sharma</div>
              <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Patient ID: #8821</div>
            </div>
          </div>
          <button onClick={() => setBookingModal(true)} style={{ width: '100%', marginTop: '1.5rem', background: '#0f766e', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
            Book Appointment
          </button>
          <button onClick={onLogout} style={{ width: '100%', marginTop: '0.5rem', background: 'transparent', color: '#ef4444', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, marginLeft: '260px', display: 'flex', flexDirection: 'column' }}>
        
        {/* Toast Alert */}
        {toast && (
          <div style={{ position: 'fixed', top: '24px', left: '50%', transform: 'translateX(-50%)', background: '#1e293b', color: 'white', padding: '1rem 2rem', borderRadius: '2rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.2)', zIndex: 9999, fontWeight: 600, animation: 'fadeIn 0.3s ease', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={18} color="#38bdf8" /> {toast}
          </div>
        )}
        
        {/* Topbar */}
        <header style={{ height: '70px', background: 'white', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 2rem', position: 'sticky', top: 0, zIndex: 40 }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e', margin: 0 }}>
            {activeTab === 'dashboard' && 'Dashboard'}
            {activeTab === 'reports' && 'Document Vault'}
            {activeTab === 'medications' && 'Medications'}
            {activeTab === 'wellness' && 'Wellness Check & ADR Form'}
            {activeTab === 'profile' && 'Personal Health Profile'}
            {activeTab === 'wearables' && 'Wearable Integration'}
            {activeTab === 'drug_explorer' && 'Drug Information Explorer'}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#64748b' }}>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', display: 'flex' }}>
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <Bell size={20} cursor="pointer" />
            <Settings size={20} cursor="pointer" onClick={() => setActiveTab('settings')} />
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#0f766e', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>A</div>
          </div>
        </header>

        {/* Scrollable Area */}
        <div style={{ padding: '2rem', flex: 1, overflowY: 'auto', background: '#f8fafc' }}>
          {activeTab === 'dashboard' && <DashboardView theme={theme} />}
          {activeTab === 'reports' && <ReportsView />}
          {activeTab === 'medications' && <MedicationsView />}
          {activeTab === 'wellness' && <WellnessView />}
          {activeTab === 'wearables' && <WearablesView />}
          {activeTab === 'drug_explorer' && <DrugExplorerView />}
          {activeTab === 'profile' && <ProfileView />}
          {activeTab === 'settings' && <SettingsView theme={theme} />}
        </div>

      </main>

      {/* AI Copilot Component directly integrated */}
      <Chatbot inPatientContext={true} />

      {bookingModal && (
        <PortalModal title="Book Telehealth Appointment" onClose={() => setBookingModal(false)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#64748b', marginBottom: '0.5rem' }}>PROVIDER OR CLINIC</label>
              <select value={selectedDoc} onChange={e=>setSelectedDoc(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }}>
                {doctors.map((d, i) => (
                  <option key={i} value={d.full_name || d.username}>{d.full_name || d.username}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#64748b', marginBottom: '0.5rem' }}>SELECT DATE & TIME</label>
              <input type="datetime-local" value={bookingDate} onChange={e=>setBookingDate(e.target.value)} style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#64748b', marginBottom: '0.5rem' }}>REASON FOR VISIT</label>
              <textarea value={bookingReason} onChange={e=>setBookingReason(e.target.value)} placeholder="Briefly describe your symptoms or need for visit..." style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', height: '80px', outline: 'none', resize: 'none' }}></textarea>
            </div>
            <button disabled={!bookingDate || !bookingReason} onClick={() => { 
                const text = `MEDCORE AI - TELEHEALTH BOOKING CONFIRMATION\nDate Generated: ${new Date().toLocaleDateString()}\nPatient: Aarav Sharma (ID: #8821)\n\n--- APPOINTMENT DETAILS ---\nProvider: ${selectedDoc}\nDate & Time: ${bookingDate.replace('T', ' ')}\nReason for Visit: ${bookingReason}\n\nStatus: CONFIRMED\nJoin the secure telehealth link 5 minutes prior to appointment via this portal.`;
                const element = document.createElement("a");
                const file = new Blob([text], { type: 'text/plain' });
                element.href = URL.createObjectURL(file);
                element.download = `Booking_Receipt_${selectedDoc.split(' ')[0]}.txt`;
                document.body.appendChild(element);
                element.click();
                document.body.removeChild(element);
                alert('✅ Telehealth Appointment Successfully Booked!\nYour physical confirmation receipt has been downloaded locally.'); 
                setBookingModal(false); 
                setBookingDate('');
                setBookingReason('');
              }} style={{ width: '100%', marginTop: '1rem', background: (!bookingDate || !bookingReason) ? '#cbd5e1' : '#0f766e', color: 'white', border: 'none', padding: '1rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer', fontSize: '1rem' }}>
              Confirm Booking
            </button>
          </div>
        </PortalModal>
      )}
    </div>
  );
}

const NavBtn = ({ icon, label, active, onClick, theme }) => (
  <button onClick={onClick} style={{ background: active ? (theme === 'dark' ? '#334155' : '#f0fdfa') : 'transparent', color: active ? (theme === 'dark' ? '#2dd4bf' : '#0f766e') : '#64748b', border: 'none', padding: '0.85rem 1rem', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', transition: 'all 0.2s', width: '100%', textAlign: 'left', fontWeight: active ? 700 : 500 }}>
    {icon}
    <span style={{ fontSize: '0.95rem' }}>{label}</span>
  </button>
);

function DashboardView({ theme }) {
  const [chartData, setChartData] = useState([
    { name: 'MON', val1: 40, val2: 20 },
    { name: 'TUE', val1: 60, val2: 30 },
    { name: 'WED', val1: 80, val2: 40, active: true },
    { name: 'THU', val1: 50, val2: 25 },
    { name: 'FRI', val1: 70, val2: 35 },
    { name: 'SAT', val1: 55, val2: 28 },
    { name: 'SUN', val1: 45, val2: 22 },
  ]);

  const [realTimeVitals, setRealTimeVitals] = useState({ hr: 72, bp1: 118, bp2: 76, o2: 99 });

  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate live shifting data for the "Live Monitor" effect
      setChartData(prev => prev.map(d => ({
        ...d,
        val1: Math.max(20, Math.min(100, Math.floor(d.val1 + (Math.random() * 6 - 3)))),
        val2: Math.max(10, Math.min(50, Math.floor(d.val2 + (Math.random() * 4 - 2))))
      })));

      setRealTimeVitals(prev => ({
        hr: Math.round(72 + (Math.random() * 4 - 2)),
        bp1: Math.round(118 + (Math.random() * 2 - 1)),
        bp2: Math.round(76 + (Math.random() * 2 - 1)),
        o2: Math.min(100, Math.round(99 + (Math.random() * 2 - 1)))
      }));
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const handleSetReminder = () => {
    const start = new Date();
    start.setDate(start.getDate() + 1);
    start.setHours(8, 0, 0, 0);
    const end = new Date(start);
    end.setHours(9, 0, 0, 0);

    const formatDate = (date) => {
        return date.toISOString().replace(/-|:|\.\d+/g, '');
    };

    const icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nDTSTART:${formatDate(start)}\nDTEND:${formatDate(end)}\nSUMMARY:Fasting Blood Test\nDESCRIPTION:Do not eat or drink after 10 PM tonight.\nEND:VEVENT\nEND:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'blood_test_reminder.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("Calendar invite downloaded! Please open it to save to your calendar app.");
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      
      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', letterSpacing: '0.05em', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Good Morning, Aarav</div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#1e293b', margin: 0, maxWidth: '600px', lineHeight: 1.1 }}>
          Your health is <span style={{ color: '#0f766e', fontStyle: 'italic' }}>stabilizing beautifully.</span>
        </h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ background: '#e0f2fe', padding: '1.25rem', borderRadius: '1rem', display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '200px' }}>
            <div style={{ background: '#0284c7', color: 'white', padding: '0.5rem', borderRadius: '50%' }}><ShieldCheck size={24} /></div>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0284c7', textTransform: 'uppercase' }}>Health Score</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0369a1' }}>94/100</div>
            </div>
          </div>
        </div>
      </div>

      <p style={{ color: '#64748b', fontSize: '1.1rem', marginBottom: '2rem', maxWidth: '700px' }}>We've updated your vitals based on yesterday's remote monitoring session. Everything looks optimal.</p>

      {/* Vitals Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ background: '#ffe4e6', color: '#e11d48', padding: '0.5rem', borderRadius: '50%' }}><Heart size={20} fill="currentColor" /></div>
            <span style={{ background: '#f1f5f9', fontSize: '0.7rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: '1rem', color: '#64748b' }}>Last 2h</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>Heart Rate <span style={{ color: '#ef4444', animation: 'pulse 1s infinite' }}>● Live</span></div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', transition: 'all 0.3s' }}>{realTimeVitals.hr} <span style={{ fontSize: '1rem', fontWeight: 500, color: '#94a3b8' }}>bpm</span></div>
          <div style={{ height: '4px', background: '#ffe4e6', borderRadius: '2px', marginTop: '1rem' }}><div style={{ width: `${(realTimeVitals.hr/120)*100}%`, transition: 'all 0.5s', height: '100%', background: '#e11d48', borderRadius: '2px' }}></div></div>
        </div>

        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ background: '#e0f2fe', color: '#0284c7', padding: '0.5rem', borderRadius: '50%' }}><Activity size={20} /></div>
            <span style={{ background: '#f1f5f9', fontSize: '0.7rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: '1rem', color: '#64748b' }}>Stable</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>Blood Pressure</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', transition: 'all 0.3s' }}>{realTimeVitals.bp1}/{realTimeVitals.bp2} <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#94a3b8' }}>mmHg</span></div>
          <div style={{ height: '4px', background: '#e0f2fe', borderRadius: '2px', marginTop: '1rem' }}><div style={{ width: '60%', height: '100%', background: '#0284c7', borderRadius: '2px' }}></div></div>
        </div>

        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ background: '#f3e8ff', color: '#9333ea', padding: '0.5rem', borderRadius: '50%' }}><Activity size={20} /></div>
            <span style={{ background: '#f1f5f9', fontSize: '0.7rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: '1rem', color: '#64748b' }}>Optimal</span>
          </div>
          <div style={{ fontSize: '0.9rem', color: '#64748b', fontWeight: 500 }}>Oxygen Sat.</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', transition: 'all 0.3s' }}>{realTimeVitals.o2} <span style={{ fontSize: '1rem', fontWeight: 500, color: '#94a3b8' }}>%</span></div>
          <div style={{ height: '4px', background: '#f3e8ff', borderRadius: '2px', marginTop: '1rem' }}><div style={{ width: `${realTimeVitals.o2}%`, transition: 'all 0.5s', height: '100%', background: '#9333ea', borderRadius: '2px' }}></div></div>
        </div>

        <div style={{ background: '#e2e8f0', padding: '1.5rem', borderRadius: '1rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#475569', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}><AlertCircle size={14} /> UPCOMING</div>
          <div style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.5rem' }}>Fasting Blood Test Tomorrow</div>
          <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1rem' }}>Do not eat or drink after 10 PM tonight.</div>
          <button onClick={handleSetReminder} style={{ background: 'transparent', border: 'none', borderBottom: '1px solid #0f766e', color: '#0f766e', fontWeight: 700, padding: 0, alignSelf: 'flex-start', fontSize: '0.8rem', cursor: 'pointer' }}>SET REMINDER</button>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        
        {/* Wellness Progression Chart */}
        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>Wellness Progression</h3>
              <p style={{ fontSize: '0.9rem', color: '#64748b', margin: 0 }}>Monthly overview of your holistic health goals.</p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', fontWeight: 600, color: '#64748b' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0f766e' }}></div> Physical</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><div style={{ width: 8, height: 8, borderRadius: '50%', background: '#cbd5e1' }}></div> Sleep</div>
            </div>
          </div>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} barGap={0} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} dy={10} />
                <Bar dataKey="val1" stackId="a" radius={[0,0,4,4]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.active ? '#0f766e' : '#cbd5e1'} opacity={entry.active ? 1 : 0.6} />
                  ))}
                </Bar>
                <Bar dataKey="val2" stackId="a" radius={[4,4,0,0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.active ? '#14b8a6' : '#e2e8f0'} opacity={entry.active ? 1 : 0.6} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right side lower widgets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div style={{ background: '#0f766e', borderRadius: '1rem', padding: '1.5rem', color: 'white' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.05em', marginBottom: '0.5rem', opacity: 0.8 }}>WELLNESS TIP</div>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, margin: '0 0 1rem 0', color: 'white' }}>Stay hydrated to improve medication absorption.</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => alert("Hydration helps kidneys clear drug metabolites!")} style={{ background: 'transparent', border: 'none', color: 'white', display: 'flex', alignItems: 'center', gap: '0.5rem', padding: 0, fontWeight: 600, cursor: 'pointer' }}>Learn why <ChevronRight size={16} /></button>
              <div style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={20} color="white" /></div>
            </div>
          </div>

          <div style={{ background: 'white', borderRadius: '1rem', padding: '1.5rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', flex: 1 }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 1rem 0' }}>Upcoming Appointments</h3>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ background: '#f1f5f9', padding: '0.5rem 1rem', borderRadius: '0.5rem', textAlign: 'center' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>OCT</div>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f766e' }}>12</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b' }}>Dr. Sarah Mitchell</div>
                <div style={{ fontSize: '0.8rem', color: '#64748b' }}>Cardiology Follow-up</div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <span>10:30 AM</span> • <span>Main Wing</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

function MedicationsView() {
  const [allTaken, setAllTaken] = useState(false);
  const [refillRequested, setRefillRequested] = useState(false);
  const [openModal, setOpenModal] = useState(null);

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto', position: 'relative' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '2rem' }}>Medications</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Morning Routine</h2>
            <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>{allTaken ? "Awesome! You have taken all your morning pills!" : "You have 3 medications to take before 10:00 AM."}</p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button disabled={allTaken} onClick={() => { setAllTaken(true); alert("Medications logged as True at " + new Date().toLocaleTimeString()); }} style={{ background: allTaken ? '#cbd5e1' : '#0f766e', color: 'white', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
                {allTaken ? "Marked as Taken" : "Mark all as taken"}
              </button>
              <button onClick={() => setOpenModal('schedule')} style={{ background: '#e2e8f0', color: '#475569', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, border: 'none', cursor: 'pointer' }}>View Schedule</button>
            </div>
          </div>
          <Pill size={120} color={allTaken ? "#10b981" : "#e2e8f0"} style={{ opacity: 0.5, transition: 'all 0.5s' }} />
        </div>

        <div style={{ background: '#e0f2fe', padding: '2rem', borderRadius: '1rem', border: '1px solid #bae6fd', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0284c7', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}><AlertCircle size={14} /> Refill Status</div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0c4a6e', margin: '0 0 0.5rem 0' }}>Lisinopril is low</h3>
          <p style={{ color: '#0369a1', fontSize: '0.85rem', margin: '0 0 1.5rem 0' }}>{refillRequested ? "Your request has been sent to Dr. Thorne!" : "Only 4 days remaining. We recommend requesting a refill now."}</p>
          <button disabled={refillRequested} onClick={() => setRefillRequested(true)} style={{ background: refillRequested ? '#38bdf8' : '#0369a1', color: 'white', border: 'none', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>
            {refillRequested ? "Refill Requested" : "Request Refill"}
          </button>
        </div>
      </div>

      <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', marginBottom: '1.5rem' }}>Current Prescriptions</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }}>
        
        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ width: '48px', height: '48px', background: '#e0f2fe', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7' }}><Pill size={24} /></div>
            <span style={{ background: '#dbeafe', color: '#1d4ed8', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 700, height: 'fit-content' }}>HYPERTENSION</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>Lisinopril</h3>
          <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>10mg Oral Tablet</div>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem' }}>
               <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700, marginBottom: '0.25rem' }}>FREQUENCY</div>
               <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1e293b' }}>Once daily</div>
            </div>
            <div style={{ flex: 1, background: '#fff1f2', padding: '1rem', borderRadius: '0.5rem' }}>
               <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700, marginBottom: '0.25rem' }}>REMAINING</div>
               <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#e11d48' }}>4 Days</div>
            </div>
          </div>
          <button onClick={() => setOpenModal('lisinopril')} style={{ width: '100%', background: 'transparent', border: '1px solid #0f766e', color: '#0f766e', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>Refill Details</button>
        </div>

        <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <div style={{ width: '48px', height: '48px', background: '#e2e8f0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#475569' }}><Activity size={24} /></div>
            <span style={{ background: '#e0e7ff', color: '#4338ca', padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: 700, height: 'fit-content' }}>DIABETES</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.25rem 0' }}>Metformin</h3>
          <div style={{ fontSize: '0.9rem', color: '#64748b', marginBottom: '1.5rem' }}>500mg Extended Release</div>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ flex: 1, background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem' }}>
               <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700, marginBottom: '0.25rem' }}>FREQUENCY</div>
               <div style={{ fontSize: '0.95rem', fontWeight: 600, color: '#1e293b' }}>Twice daily</div>
            </div>
            <div style={{ flex: 1, background: '#f8fafc', padding: '1rem', borderRadius: '0.5rem' }}>
               <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700, marginBottom: '0.25rem' }}>REMAINING</div>
               <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#1e293b' }}>24 Days</div>
            </div>
          </div>
          <button onClick={() => setOpenModal('metformin')} style={{ width: '100%', background: 'transparent', border: '1px solid #0f766e', color: '#0f766e', padding: '0.75rem', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>View Details</button>
        </div>

      </div>

      {openModal && (
        <PortalModal title={openModal === 'schedule' ? 'Morning Routine Schedule' : openModal === 'lisinopril' ? 'Lisinopril 10mg Details' : 'Metformin 500mg Details'} onClose={() => setOpenModal(null)}>
          {openModal === 'schedule' && (
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #e2e8f0' }}><b>08:00 AM</b> <span>Lisinopril 10mg (Take with food)</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #e2e8f0' }}><b>08:00 AM</b> <span>Metformin 500mg</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}><b>09:30 AM</b> <span>Vitamin D3 2000 IU</span></div>
            </div>
          )}
          {openModal === 'lisinopril' && (
            <div style={{ lineHeight: 1.6 }}>
              <p><b>Indication:</b> Hypertension management.</p>
              <p><b>Side Effects Monitored:</b> Dry cough, dizziness.</p>
              <p><b>Prescriber:</b> Dr. Sarah Mitchell (Cardiology).</p>
              <div style={{ background: '#fef2f2', padding: '1rem', borderRadius: '0.5rem', color: '#991b1b', marginTop: '1rem' }}><b>Next Action:</b> Refill required in 4 days. Contact pharmacy.</div>
            </div>
          )}
          {openModal === 'metformin' && (
            <div style={{ lineHeight: 1.6 }}>
              <p><b>Indication:</b> Type 2 Diabetes Glycemic Control.</p>
              <p><b>Instructions:</b> Take twice daily with meals.</p>
              <p><b>Prescriber:</b> Dr. Thorne.</p>
              <div style={{ background: '#f0fdf4', padding: '1rem', borderRadius: '0.5rem', color: '#166534', marginTop: '1rem' }}><b>Status:</b> Adequate supply remaining (24 days).</div>
            </div>
          )}
        </PortalModal>
      )}

    </div>
  );
}

function ReportsView() {
  const [openDoc, setOpenDoc] = useState(null);
  const [vaultTab, setVaultTab] = useState('reports');

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ flex: 2, background: '#f8fafc', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Document Vault</h2>
          <p style={{ color: '#64748b', fontSize: '0.95rem', margin: '0 0 1.5rem 0' }}>Store and manage all your healthcare documents securely.</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div style={{ flex: 1, background: 'white', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', padding: '0 1rem', border: '1px solid #cbd5e1' }}>
              <Search size={20} color="#94a3b8" />
              <input type="text" placeholder="Search documents..." style={{ border: 'none', background: 'transparent', outline: 'none', padding: '0.75rem', width: '100%', fontSize: '0.9rem' }} />
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={() => setVaultTab('reports')} style={{ background: vaultTab === 'reports' ? '#0f766e' : 'white', color: vaultTab === 'reports' ? 'white' : '#64748b', padding: '0.5rem 1.25rem', borderRadius: '2rem', border: vaultTab === 'reports' ? 'none' : '1px solid #e2e8f0', fontWeight: 600, fontSize: '0.85rem' }}>Medical Reports</button>
        <button onClick={() => setVaultTab('prescriptions')} style={{ background: vaultTab === 'prescriptions' ? '#0f766e' : 'white', color: vaultTab === 'prescriptions' ? 'white' : '#64748b', padding: '0.5rem 1.25rem', borderRadius: '2rem', border: vaultTab === 'prescriptions' ? 'none' : '1px solid #e2e8f0', fontWeight: 600, fontSize: '0.85rem' }}>Prescriptions</button>
        <button onClick={() => setVaultTab('insurance')} style={{ background: vaultTab === 'insurance' ? '#0f766e' : 'white', color: vaultTab === 'insurance' ? 'white' : '#64748b', padding: '0.5rem 1.25rem', borderRadius: '2rem', border: vaultTab === 'insurance' ? 'none' : '1px solid #e2e8f0', fontWeight: 600, fontSize: '0.85rem' }}>Insurance Docs</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        {vaultTab === 'reports' && (
          <>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <div style={{ width: '40px', height: '40px', background: '#e0f2fe', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#0284c7', marginBottom: '1rem' }}><Activity size={20} /></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Blood Panel Result</h3>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Oct 24, 2023 - Dr. Chen</div>
              <button onClick={() => setOpenDoc('blood')} style={{ width: '100%', background: '#e2e8f0', color: '#475569', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>View</button>
            </div>
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
              <div style={{ width: '40px', height: '40px', background: '#f3e8ff', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9333ea', marginBottom: '1rem' }}><FileText size={20} /></div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Cardiology Notes</h3>
              <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Sep 05, 2023 - Dr. Thorne</div>
              <button onClick={() => setOpenDoc('cardio')} style={{ width: '100%', background: '#e2e8f0', color: '#475569', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>View</button>
            </div>
          </>
        )}
        {vaultTab === 'prescriptions' && (
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
             <div style={{ width: '40px', height: '40px', background: '#dcfce7', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#15803d', marginBottom: '1rem' }}><Pill size={20} /></div>
             <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Lisinopril 10mg Rx</h3>
             <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Active - Refills: 2</div>
             <button onClick={() => {
                const text = `MEDCORE AI - PRESCRIPTION RECORD\nPatient: Aarav Sharma\nDate: 08-15-2023\nPrescription: Lisinopril 10mg Oral Tablet\nSig: 1 Tablet Daily\nRefills: 2\nProvider: Dr. Sarah Mitchell\n[Digital Signature Confirmed]`;
                const blob = new Blob([text], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = 'Lisinopril_10mg_Rx.txt';
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
             }} style={{ width: '100%', background: '#e2e8f0', color: '#475569', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>Download Tx</button>
          </div>
        )}
        {vaultTab === 'insurance' && (
          <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
             <div style={{ width: '40px', height: '40px', background: '#fef9c3', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#a16207', marginBottom: '1rem' }}><ShieldCheck size={20} /></div>
             <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b', margin: '0 0 0.5rem 0' }}>Bupa Care Policy</h3>
             <div style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Coverage till Dec 2024</div>
             <button onClick={() => {
                const text = `MEDCORE AI - INSURANCE POLICY DETAILS\nPolicy Holder: Aarav Sharma\nProvider: BUPA Care Health\nPolicy Number: #BUP-9092-23\nStatus: ACTIVE\nValid Until: Dec 31, 2024\nCopay: $25\nCoverage: Comprehensive Medical & Pharmacy`;
                const blob = new Blob([text], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = 'BUPA_Care_Policy.txt';
                document.body.appendChild(a); a.click(); document.body.removeChild(a);
             }} style={{ width: '100%', background: '#e2e8f0', color: '#475569', padding: '0.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer' }}>Download Summary</button>
          </div>
        )}
      </div>

      {openDoc && (
        <PortalModal title={openDoc === 'blood' ? 'Comprehensive Blood Panel Results' : 'Cardiology Consultation Notes'} onClose={() => setOpenDoc(null)}>
          {openDoc === 'blood' && (
             <div>
               <p style={{ textAlign: 'right', fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Oct 24, 2023 - Dr. Sarah Chen</p>
               <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                 <tbody>
                   <tr style={{ borderBottom: '1px solid #e2e8f0' }}><td style={{ padding: '0.75rem' }}>HbA1c</td><td style={{ padding: '0.75rem', fontWeight: 700 }}>6.2%</td><td style={{ padding: '0.75rem', color: '#64748b' }}>4.0 - 5.6%</td></tr>
                   <tr style={{ borderBottom: '1px solid #e2e8f0' }}><td style={{ padding: '0.75rem' }}>Cholesterol (Total)</td><td style={{ padding: '0.75rem', fontWeight: 700 }}>185 mg/dL</td><td style={{ padding: '0.75rem', color: '#64748b' }}><br/>{"< 200 mg/dL"}</td></tr>
                   <tr><td style={{ padding: '0.75rem' }}>LDL</td><td style={{ padding: '0.75rem', fontWeight: 700 }}>98 mg/dL</td><td style={{ padding: '0.75rem', color: '#64748b' }}>{"< 100 mg/dL"}</td></tr>
                 </tbody>
               </table>
               <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem' }}><b>Physician Note:</b> "A1c is slightly elevated but improving from last quarter. Keep up the Metformin adherence."</div>
             </div>
          )}
          {openDoc === 'cardio' && (
             <div style={{ lineHeight: 1.6, fontSize: '0.95rem' }}>
               <p style={{ textAlign: 'right', fontSize: '0.85rem', color: '#64748b', marginBottom: '1rem' }}>Sep 05, 2023 - Dr. Thorne</p>
               <p><b>Subjective:</b> Patient presents for 6-month hypertension follow-up. Reports feeling well, no chest pain or shortness of breath. Occasional dizziness when standing quickly.</p>
               <p><b>Objective:</b> BP reading 118/76 in clinic. HR 72, normal sinus rhythm.</p>
               <p><b>Assessment:</b> Essential hypertension, currently well-controlled on Lisinopril 10mg.</p>
               <p><b>Plan:</b> Continue current dosage. Advised patient to hydrate adequately to mitigate orthostatic hypotension (dizziness upon standing). Return to clinic in 6 months.</p>
             </div>
          )}
        </PortalModal>
      )}

    </div>
  );
}

function WellnessView() {
  const [sympDetails, setSympDetails] = useState('');
  const [severity, setSeverity] = useState('Mild');
  const [reportState, setReportState] = useState('idle'); // idle, reporting, done
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const handleReport = () => {
    setReportState('reporting');
    setTimeout(() => {
      setReportState('done');
      alert(`Formal Safety Report Submitted!\nSeverity: ${severity}\nImage: ${imageFile ? imageFile.name : 'None'}\n\nYour primary provider has been notified.`);
      setSympDetails('');
      setImageFile(null);
    }, 1500);
  }

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImageFile(e.target.files[0]);
    }
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '2rem' }}>Wellness Check & ADR Reporting</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        
        {/* Official ADR Report Form */}
        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0 0 1.5rem 0', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <AlertTriangle color="var(--danger)"/> Formal Safety Report
          </h2>
          
          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.5rem' }}>Describe the Reaction</label>
          <textarea value={sympDetails} onChange={(e) => setSympDetails(e.target.value)} placeholder="Specific details..." style={{ width: '100%', padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', height: '100px', marginBottom: '1.5rem', fontFamily: 'inherit' }}></textarea>

          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.5rem' }}>Severity</label>
          <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <button onClick={() => setSeverity('Mild')} style={{ flex: 1, padding: '0.75rem', background: severity === 'Mild' ? '#f0fdf4' : 'white', border: severity === 'Mild' ? '2px solid #22c55e' : '1px solid #cbd5e1', color: severity === 'Mild' ? '#166534' : 'inherit', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Mild</button>
            <button onClick={() => setSeverity('Moderate')} style={{ flex: 1, padding: '0.75rem', background: severity === 'Moderate' ? '#fef3c7' : 'white', border: severity === 'Moderate' ? '2px solid #d97706' : '1px solid #cbd5e1', color: severity === 'Moderate' ? '#92400e' : 'inherit', borderRadius: '0.5rem', fontWeight: 700, cursor: 'pointer' }}>Moderate</button>
            <button onClick={() => setSeverity('Severe')} style={{ flex: 1, padding: '0.75rem', background: severity === 'Severe' ? '#fef2f2' : 'white', border: severity === 'Severe' ? '2px solid #ef4444' : '1px solid #cbd5e1', color: severity === 'Severe' ? '#991b1b' : 'inherit', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Severe</button>
          </div>

          <label style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569', display: 'block', marginBottom: '0.5rem' }}>Attach Photo (e.g. Rash)</label>
          <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} style={{ display: 'none' }} />
          <button onClick={() => fileInputRef.current.click()} style={{ width: '100%', padding: '1rem', background: imageFile ? '#e0f2fe' : '#f8fafc', border: imageFile ? '2px solid #0284c7' : '2px dashed #cbd5e1', color: imageFile ? '#0284c7' : '#0f766e', fontWeight: 700, borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem', cursor: 'pointer' }}>
            {imageFile ? <><FileImage size={20} /> {imageFile.name}</> : <><UploadCloud size={20}/> Upload Image</>}
          </button>

          <button disabled={reportState === 'reporting' || !sympDetails} onClick={handleReport} style={{ width: '100%', padding: '1rem', background: reportState === 'done' ? '#22c55e' : '#ef4444', color: 'white', border: 'none', borderRadius: '0.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer', opacity: (!sympDetails && reportState==='idle') ? 0.5 : 1 }}>
            {reportState === 'idle' && <><AlertTriangle size={18} /> Submit ADR Report</>}
            {reportState === 'reporting' && "Analyzing & Submitting..."}
            {reportState === 'done' && <><CheckCircle2 size={18} /> Submitted Successfully</>}
          </button>
        </div>

      </div>
    </div>
  );
}

function ProfileView() {
  const [lang, setLang] = useState('English');
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Aarav Sharma',
    allergies: 'Penicillin, Sulfa Drugs',
    diseases: 'Hypertension, Type 2 Diabetes',
    history: '- Father: Myocardial Infarction at 62\n- Mother: Asthma-diagnosed'
  });

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', margin: 0 }}>Personal Health Profile</h1>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => setIsEditing(!isEditing)} style={{ background: isEditing ? '#22c55e' : '#0f766e', color: 'white', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', border: 'none', fontWeight: 600, cursor: 'pointer' }}>
            {isEditing ? "Save Form" : "Edit Profile"}
          </button>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#64748b' }}>Language:</div>
          <select value={lang} onChange={e=>setLang(e.target.value)} style={{ padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', outline: 'none', fontWeight: 600, color: '#0f766e', background: 'white' }}>
            <option>English</option>
            <option>Hindi (हिंदी)</option>
            <option>Marathi (मराठी)</option>
            <option>Hinglish</option>
          </select>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>FULL NAME</label>
            {isEditing ? <input value={profile.name} onChange={e=>setProfile({...profile, name: e.target.value})} style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem' }} /> : <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#1e293b' }}>{profile.name}</div>}
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>KNOWN ALLERGIES</label>
            {isEditing ? <input value={profile.allergies} onChange={e=>setProfile({...profile, allergies: e.target.value})} style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem' }} /> : <div style={{ fontSize: '0.9rem', color: '#ef4444', fontWeight: 700 }}>{profile.allergies}</div>}
          </div>
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>CHRONIC DISEASES</label>
            {isEditing ? <input value={profile.diseases} onChange={e=>setProfile({...profile, diseases: e.target.value})} style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem' }} /> : <div style={{ fontSize: '0.9rem', color: '#0284c7', fontWeight: 700 }}>{profile.diseases}</div>}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>PAST ADR INCIDENTS</label>
            <div style={{ fontSize: '1rem', fontWeight: 500, color: '#475569' }}>Severe rash post-Amoxicillin (July 2018)</div>
          </div>
          <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem', flex: 1 }}>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', display: 'block', marginBottom: '0.5rem' }}>FAMILY HISTORY</label>
            {isEditing ? <textarea value={profile.history} onChange={e=>setProfile({...profile, history: e.target.value})} style={{ width: '100%', padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', height: '80px' }} /> : <div style={{ fontSize: '0.9rem', color: '#64748b', whiteSpace: 'pre-wrap' }}>{profile.history}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsView({ theme }) {
  const [notifications, setNotifications] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [twoFactor, setTwoFactor] = useState(true);

  return (
    <div className="animate-fade" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '2rem' }}>Settings & Preferences</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', margin: '0 0 1.5rem 0' }}>Notification Settings</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '1rem' }}>Email Notifications</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Receive latest reports, prescriptions and reminders.</div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#0f766e' }} />
            </label>
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '1rem' }}>SMS Alerts</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Get texts for urgent test results or appointment updates.</div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input type="checkbox" checked={smsAlerts} onChange={(e) => setSmsAlerts(e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#0f766e' }} />
            </label>
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', margin: '0 0 1.5rem 0' }}>Account Security</h3>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <div>
              <div style={{ fontWeight: 600, color: '#1e293b', fontSize: '1rem' }}>Two-Factor Authentication (2FA)</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Highly recommend for HIPAA compliance.</div>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input type="checkbox" checked={twoFactor} onChange={(e) => setTwoFactor(e.target.checked)} style={{ width: '20px', height: '20px', accentColor: '#0f766e' }} />
            </label>
          </div>

          <button style={{ background: '#0f766e', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Change Password</button>
        </div>

        <div style={{ background: 'white', borderRadius: '1rem', border: '1px solid #e2e8f0', padding: '2rem' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#1e293b', margin: '0 0 1.5rem 0' }}>Data Privacy & Support</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button style={{ background: '#f8fafc', color: '#475569', border: '1px solid #cbd5e1', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Privacy Policy</button>
            <button style={{ background: '#fef2f2', color: '#ef4444', border: '1px solid #fca5a5', padding: '0.75rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function WearablesView() {
  const [isScanning, setIsScanning] = useState(false);
  const [nearbyDevices, setNearbyDevices] = useState(null);

  const startScan = () => {
    setIsScanning(true);
    setNearbyDevices(null);
    setTimeout(() => {
      setIsScanning(false);
      setNearbyDevices(['Fitbit Charge 5', 'Garmin Venu 2', 'Mi Smart Band 7']);
    }, 2000);
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '2rem' }}>Wearable Devices Integration</h1>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2.5rem' }}>
        <button style={{ flex: 1, padding: '1.5rem', background: '#e0f2fe', border: '1px solid #bae6fd', borderRadius: '1rem', textAlign: 'left', cursor: 'pointer' }}>
          <Watch size={28} color="#0284c7" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#0c4a6e' }}>Apple Watch / iOS Health</div>
          <div style={{ fontSize: '0.85rem', color: '#0369a1' }}>Status: Connected</div>
        </button>
        <button onClick={startScan} style={{ flex: 1, padding: '1.5rem', background: 'white', border: '1px dashed #cbd5e1', borderRadius: '1rem', textAlign: 'left', cursor: 'pointer' }}>
          <Smartphone size={28} color="#64748b" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b' }}>Fitbit</div>
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Click to Pair Nearby Device</div>
        </button>
        <button onClick={startScan} style={{ flex: 1, padding: '1.5rem', background: 'white', border: '1px dashed #cbd5e1', borderRadius: '1rem', textAlign: 'left', cursor: 'pointer' }}>
          <ActivitySquare size={28} color="#64748b" style={{ marginBottom: '1rem' }} />
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#1e293b' }}>Garmin</div>
          <div style={{ fontSize: '0.85rem', color: '#64748b' }}>Click to Pair Nearby Device</div>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#ef4444' }}><Heart size={20} /> <span style={{ fontWeight: 600 }}>Heart Rate</span></div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b' }}>74 <span style={{ fontSize: '1rem', fontWeight: 500, color: '#94a3b8' }}>bpm avg</span></div>
          <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Synced 2 mins ago from Apple Watch</div>
        </div>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#6366f1' }}><Moon size={20} /> <span style={{ fontWeight: 600 }}>Deep Sleep</span></div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b' }}>7h 12m <span style={{ fontSize: '1rem', fontWeight: 500, color: '#94a3b8' }}>last night</span></div>
          <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Synced today at 7:00 AM</div>
        </div>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', border: '1px solid #e2e8f0', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#0ea5e9' }}><Activity size={20} /> <span style={{ fontWeight: 600 }}>Activity</span></div>
          <div style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b' }}>6.2 <span style={{ fontSize: '1rem', fontWeight: 500, color: '#94a3b8' }}>km</span></div>
          <div style={{ fontSize: '0.85rem', color: '#64748b', marginTop: '0.5rem' }}>Synced 2 mins ago from Apple Watch</div>
        </div>
      </div>

      {isScanning && (
        <PortalModal title="Scanning Bluetooth Devices" onClose={() => setIsScanning(false)}>
          <div style={{ textAlign: 'center', padding: '2rem' }}>
            <div style={{ margin: '0 auto 1.5rem', width: '40px', height: '40px', border: '4px solid #f1f5f9', borderTopColor: '#0f766e', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ color: '#1e293b', fontWeight: 600 }}>Looking for nearby wearables...</p>
            <p style={{ color: '#64748b', fontSize: '0.85rem' }}>Make sure your device is in pairing mode.</p>
          </div>
        </PortalModal>
      )}

      {nearbyDevices && (
        <PortalModal title="Devices Found Nearby" onClose={() => setNearbyDevices(null)}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {nearbyDevices.map((d, i) => (
               <button key={i} onClick={() => { alert(d + " Successfully Paired via Bluetooth!"); setNearbyDevices(null); }} style={{ padding: '1rem', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: '0.5rem', textAlign: 'left', fontWeight: 600, color: '#1e293b', display: 'flex', justifyContent: 'space-between', cursor: 'pointer', alignItems: 'center' }}>
                 {d} <span style={{ color: '#0f766e', fontSize: '0.85rem', background: '#e0f2fe', padding: '0.25rem 0.5rem', borderRadius: '1rem' }}>Pair</span>
               </button>
            ))}
          </div>
        </PortalModal>
      )}
    </div>
  );
}

function DrugExplorerView() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);

  const handleSearch = () => {
    if (!query) return;
    const n = query.toLowerCase();
    let res = { desc: 'Standard Medication / Clinical Profile retrieved', side: ['Mild drowsiness', 'Upset stomach'], inter: 'Possible interaction. Consult doctor.' };
    
    if (n.includes('aspirin')) {
      res = { desc: 'NSAID / Blood thinner', side: ['Stomach bleeding', 'Nausea', 'Bruising'], inter: 'Increases bleeding risk with blood pressure meds.' };
    } else if (n.includes('metformin')) {
      res = { desc: 'Biguanide antidiabetic', side: ['Diarrhea', 'Nausea', 'Metallic taste'], inter: 'Safe. Already active in your prescriptions.' };
    } else if (n.includes('ibuprofen') || n.includes('advil')) {
      res = { desc: 'Nonsteroidal anti-inflammatory drug (NSAID)', side: ['Stomach bleeding', 'Kidney strain', 'Dizziness'], inter: 'This medication interacts with Lisinopril (currently active). Using NSAIDs can decrease blood pressure med effectiveness.' };
    } else if (n.includes('amoxicillin')) {
      res = { desc: 'Penicillin antibiotic', side: ['Severe Rash', 'Diarrhea'], inter: 'DANGER: You have a known Penicillin allergy on file. Do not take this medication.' };
    }
    setResult({ name: query, ...res });
  };

  return (
    <div className="animate-fade" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '1rem' }}>Drug Information Explorer</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>Search for any medication to view interactions, dosage, and known side effects.</p>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ flex: 1, background: 'white', borderRadius: '0.5rem', border: '1px solid #cbd5e1', display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
          <Search size={20} color="#94a3b8" />
          <input 
            type="text" 
            placeholder="Search by drug name (e.g., Lisinopril, Ibuprofen, Amoxicillin)..." 
            value={query} onChange={e=>setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            style={{ width: '100%', padding: '1rem 0.5rem', border: 'none', outline: 'none' }}
          />
        </div>
        <button onClick={handleSearch} style={{ background: '#0f766e', color: 'white', padding: '0 2rem', borderRadius: '0.5rem', fontWeight: 600, border: 'none', cursor: 'pointer' }}>Search</button>
      </div>

      {result && (
        <div className="animate-fade" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '1rem', border: '1px solid #e2e8f0' }}>
            <h2 style={{ fontSize: '1.5rem', color: '#0f766e', marginBottom: '0.5rem' }}>{result.name}</h2>
            <div style={{ padding: '0.5rem 1rem', background: '#f8fafc', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', color: '#475569' }}>
               {result.desc}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h4 style={{ color: '#1e293b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><ShieldAlert size={16} /> known Side Effects</h4>
                <ul style={{ paddingLeft: '1.25rem', color: '#ef4444', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {result.side.map((s, idx) => <li key={idx}>{s}</li>)}
                </ul>
              </div>
              <div>
                <h4 style={{ color: '#1e293b', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Pill size={16} /> Recommended Dosage</h4>
                <p style={{ color: '#64748b', fontSize: '0.9rem', lineHeight: '1.6', margin: 0 }}>Adults: Varies by clinical indication. Check the pharmacist label. Do not exceed maximum daily limits.</p>
              </div>
            </div>
            
            <div style={{ marginTop: '2rem', background: result.inter.includes('DANGER') ? '#fef2f2' : '#fff1f2', padding: '1.5rem', borderRadius: '0.5rem', border: result.inter.includes('DANGER') ? '2px solid #ef4444' : '1px solid #fecdd3' }}>
              <h4 style={{ color: result.inter.includes('DANGER') ? '#b91c1c' : '#991b1b', marginBottom: '0.5rem' }}>⚠️ Interactions & Safety Warning</h4>
              <p style={{ color: result.inter.includes('DANGER') ? '#b91c1c' : '#991b1b', fontSize: '0.9rem', margin: 0, fontWeight: result.inter.includes('DANGER') ? 700 : 400 }}>{result.inter}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const PortalModal = ({ title, children, onClose }) => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'fadeIn 0.2s ease' }}>
      <div style={{ background: 'white', borderRadius: '1rem', width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f766e', color: 'white' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>{title}</h3>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', display: 'flex', padding: '0.2rem' }}>
            <X size={20} />
          </button>
        </div>
        <div style={{ padding: '1.5rem', color: '#1e293b' }} className="modal-content">
          {children}
        </div>
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', background: '#f8fafc' }}>
          <button onClick={onClose} style={{ background: '#e2e8f0', color: '#475569', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer' }}>Close</button>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .dark-theme .modal-content { color: #f8fafc !important; }
      `}</style>
    </div>
  );
}
