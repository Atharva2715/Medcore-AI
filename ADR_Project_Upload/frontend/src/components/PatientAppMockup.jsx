import { useState } from 'react';
import { Smartphone, Bell, Activity, Pill, CheckCircle2, AlertTriangle, Calendar } from 'lucide-react';

export default function PatientAppMockup() {
  const [symptom, setSymptom] = useState('');
  const [loggedSymptoms, setLoggedSymptoms] = useState([]);
  const [medsTaken, setMedsTaken] = useState(false);

  const handleLogSymptom = () => {
    if (!symptom) return;
    setLoggedSymptoms([{ id: Date.now(), text: symptom, time: new Date().toLocaleTimeString() }, ...loggedSymptoms]);
    setSymptom('');
  };

  return (
    <div className="animate-fade" style={{ display: 'flex', gap: '4rem', justifyContent: 'center', paddingTop: '2rem' }}>
      
      {/* Mobile Frame Simulation */}
      <div style={{ width: '375px', height: '812px', background: 'var(--bg-card)', borderRadius: '40px', border: '12px solid #1a1a1a', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
        <div style={{ background: 'var(--primary)', padding: '3rem 1.5rem 1.5rem', color: 'white', borderRadius: '0 0 20px 20px' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>MedCore Patient</h2>
          <p style={{ margin: 0, opacity: 0.8, fontSize: '0.9rem' }}>Welcome back, Aarav.</p>
        </div>

        <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto' }}>
          
          <div style={{ background: 'var(--bg-main)', padding: '1.25rem', borderRadius: '1rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--primary)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Pill size={16} /> Medication Tracker</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.9rem' }}>Lisinopril 10mg</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>1 Pill • After Breakfast</div>
              </div>
              <button onClick={() => setMedsTaken(!medsTaken)} style={{ background: medsTaken ? 'var(--success)' : 'transparent', border: `2px solid ${medsTaken ? 'var(--success)' : 'var(--border-color)'}`, color: medsTaken ? 'white' : 'var(--text-muted)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle2 size={20} />
              </button>
            </div>
          </div>

          <div style={{ background: 'var(--danger-bg)', padding: '1.25rem', borderRadius: '1rem', marginBottom: '1.5rem', borderLeft: '4px solid var(--danger)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><AlertTriangle size={16} /> AI Health Alert</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', margin: 0 }}>Based on your recent logs, your coughing may be linked to Lisinopril. We have notified Dr. Sharma.</p>
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={16} /> Log Symptoms</h3>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input type="text" placeholder="e.g. Dry Cough" value={symptom} onChange={e => setSymptom(e.target.value)} style={{ flex: 1, padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-main)' }} />
              <button onClick={handleLogSymptom} style={{ background: 'var(--primary)', color: 'white', border: 'none', padding: '0 1rem', borderRadius: '0.5rem', fontWeight: 600 }}>Log</button>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '0.9rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-muted)' }}>Recent Logs</h3>
            {loggedSymptoms.map(log => (
              <div key={log.id} style={{ padding: '0.75rem', background: 'var(--bg-main)', borderRadius: '0.5rem', marginBottom: '0.5rem' }}>
                <div style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-main)' }}>{log.text}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{log.time}</div>
              </div>
            ))}
            {loggedSymptoms.length === 0 && <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No symptoms logged today.</div>}
          </div>

        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around', padding: '1.25rem', background: 'var(--bg-main)', borderTop: '1px solid var(--border-color)' }}>
          <Activity color="var(--primary)" size={24} />
          <Calendar color="var(--text-muted)" size={24} />
          <Bell color="var(--text-muted)" size={24} />
        </div>
      </div>

      <div style={{ maxWidth: '500px', alignSelf: 'center' }}>
        <h1 className="page-title">Patient Portal App 📱</h1>
        <p className="page-subtitle" style={{ fontSize: '1.1rem', marginBottom: '2rem' }}>
          Real-time patient integration turns ordinary patients into active data sources for the ML pipeline.
        </p>
        
        <div className="card-panel" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>1. Dynamic Symptom Logging</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Patients log symptoms directly on their mobile device, feeding instantly into the hospital's NLP Risk Engine.</p>
        </div>

        <div className="card-panel" style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>2. Medication Tracking & Reminders</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>Improves compliance and ensures accurate ground-truth data for ADR correlation tracking.</p>
        </div>

        <div className="card-panel">
          <h3 style={{ fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>3. Proactive AI-Based Alerts</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>The system actively evaluates patient inputs. If a logged symptom matches a known ADR vector for their specific prescriptions, it fires a warning to the patient and doctor automatically.</p>
        </div>
      </div>

    </div>
  );
}
