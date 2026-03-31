import { useState, useEffect } from 'react';
import { Settings, Shield, Activity, Users, Database, Repeat, Server, Building, CreditCard } from 'lucide-react';

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('hospitals');
  const [hospitals, setHospitals] = useState([]);
  const [subscriptions, setSubscriptions] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/hospitals').then(r=>r.json()).then(setHospitals).catch(console.error);
    fetch('http://localhost:8000/api/v1/subscriptions').then(r=>r.json()).then(setSubscriptions).catch(console.error);
  }, []);

  return (
    <div className="animate-fade">
      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">System Administration ⚙️</h1>
          <p className="page-subtitle">Multi-tenant SaaS Management & Global System Settings</p>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2rem' }}>
        <div style={{ width: '250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button className={`nav-item ${activeTab === 'hospitals' ? 'active' : ''}`} onClick={() => setActiveTab('hospitals')}>
            <Building size={18} /> Hospital Accounts
          </button>
          <button className={`nav-item ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
            <Users size={18} /> User Access Mgt.
          </button>
          <button className={`nav-item ${activeTab === 'billing' ? 'active' : ''}`} onClick={() => setActiveTab('billing')}>
            <CreditCard size={18} /> Subscriptions
          </button>
          <button className={`nav-item ${activeTab === 'ai_models' ? 'active' : ''}`} onClick={() => setActiveTab('ai_models')}>
            <Activity size={18} /> AI Model Config
          </button>
          <button className={`nav-item ${activeTab === 'logs' ? 'active' : ''}`} onClick={() => setActiveTab('logs')}>
            <Server size={18} /> System Audit Logs
          </button>
        </div>

        <div className="card-panel" style={{ flex: 1, minHeight: '60vh' }}>
          {activeTab === 'hospitals' && (
            <div className="animate-fade">
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><Building /> Multi-Hospital Data Isolation</h2>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-main)' }}>
                <thead>
                  <tr style={{ background: 'var(--bg-main)', textAlign: 'left', fontWeight: 'bold' }}>
                    <th style={{ padding: '1rem', borderBottom: '2px solid var(--border-color)' }}>Hospital Name</th>
                    <th style={{ padding: '1rem', borderBottom: '2px solid var(--border-color)' }}>Tenant ID</th>
                    <th style={{ padding: '1rem', borderBottom: '2px solid var(--border-color)' }}>Location</th>
                    <th style={{ padding: '1rem', borderBottom: '2px solid var(--border-color)' }}>Tier</th>
                  </tr>
                </thead>
                <tbody>
                  {hospitals.map(h => (
                    <tr key={h.id}>
                      <td style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>{h.name}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>{h.tenant_id}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>{h.location}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}><span className="flag-badge bg-green-subtle">{h.subscription_tier}</span></td>
                    </tr>
                  ))}
                  {hospitals.length === 0 && <tr><td colSpan="4" style={{ padding: '1rem', textAlign: 'center' }}>Loading from Database...</td></tr>}
                </tbody>
              </table>
              <button className="btn-primary" style={{ marginTop: '2rem' }}>Provision New Hospital Tenant</button>
            </div>
          )}

          {activeTab === 'ai_models' && (
            <div className="animate-fade">
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><Activity /> AI Model Monitoring</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-main)' }}>
                  <h4 style={{ fontWeight: 700, marginBottom: '1rem', color: 'var(--primary)' }}>Clinical NLP Core</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-main)' }}><span>Status:</span> <strong style={{ color: 'var(--success)' }}>🟢 Online</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-main)' }}><span>Latency (Avg):</span> <strong>124ms</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-main)' }}><span>Model Ver:</span> <strong>v2.4.1 (ClinicalBERT)</strong></div>
                </div>

                <div style={{ padding: '1.5rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--bg-main)' }}>
                  <h4 style={{ fontWeight: 700, marginBottom: '1rem', color: 'var(--primary)' }}>Whisper Dictation Engine</h4>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-main)' }}><span>Status:</span> <strong style={{ color: 'var(--success)' }}>🟢 Online (Proxy)</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-main)' }}><span>Daily Requests:</span> <strong>12,401 / 50k</strong></div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-main)' }}><span>API Key:</span> <strong>sk-****82f</strong></div>
                </div>
              </div>

              <div className="flag-card" style={{ background: 'var(--warning-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--warning-border)' }}>
                  <AlertTriangle size={32} />
                  <div>
                    <h3 style={{ margin: 0, color: 'var(--warning-border)', fontSize: '1.1rem' }}>Model Drift Alert</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-main)' }}>NLP Recall rate has dropped by 0.4% in the last 7 days. Scheduled for automated retraining on Monday 02:00 UTC.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="animate-fade">
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><CreditCard /> SaaS Subscription Management</h2>
              <div style={{ padding: '2rem', border: '1px solid var(--border-color)', borderRadius: '0.5rem', background: 'var(--primary-light)', color: 'var(--primary)', marginBottom: '1.5rem', fontWeight: 600 }}>
                Total MRR: ₹{subscriptions.reduce((a, b) => a + b.monthly_fee_inr, 0).toLocaleString('en-IN')} <span style={{ fontSize: '0.85rem', color: 'var(--text-main)', opacity: 0.7, marginLeft: '1rem' }}>(Across Enterprise Hospital Accounts)</span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {subscriptions.map(s => (
                  <li key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-main)' }}>
                    <div><strong>{s.plan_name} Tier</strong> <br /><span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Billed Monthly • Renewal: {new Date(s.renewal_date).toLocaleDateString()}</span></div>
                    <div style={{ textAlign: 'right' }}><strong>₹{s.monthly_fee_inr.toLocaleString('en-IN')}/mo</strong> <br /><span className="flag-badge bg-green-subtle">Paid</span></div>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {['users', 'logs'].includes(activeTab) && (
            <div className="animate-fade" style={{ textAlign: 'center', paddingTop: '4rem', color: 'var(--text-muted)' }}>
              <Server size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
              <h3>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module Loaded</h3>
              <p>Fetching multi-tenant configurations...</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
