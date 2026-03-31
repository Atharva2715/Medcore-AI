import { useState } from 'react';
import { Target, Search, CheckCircle2, AlertTriangle, Building, FileText, CreditCard, Activity } from 'lucide-react';

export default function InsuranceClaims() {
  const [claims] = useState([
    { id: 'CLM-9021', patient: 'Aarav Sharma', amount: '₹120,500', diagnosis: 'Angioedema Secondary to Lisinopril', status: 'Pending Review', riskScore: 88, fraudFlag: false },
    { id: 'CLM-9022', patient: 'Diya Patel', amount: '₹45,000', diagnosis: 'Routine Maternity Care', status: 'Processing', riskScore: 12, fraudFlag: false },
    { id: 'CLM-9023', patient: 'Rohan Gupta', amount: '₹14,500', diagnosis: 'Stomach Upset', status: 'Flagged (Fraud Risk)', riskScore: 94, fraudFlag: true },
    { id: 'CLM-9024', patient: 'Anika Singh', amount: '₹88,000', diagnosis: 'Cardiology Follow-up + ADR Monitoring', status: 'Approved', riskScore: 35, fraudFlag: false }
  ]);

  return (
    <div className="animate-fade" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Insurance & Claim Integration 💳</h1>
          <p className="page-subtitle">B2B portal bridging Hospitals and Insurance Providers utilizing ADR-validation and Smart Fraud Detection.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card-panel metric-card" style={{ padding: '1.5rem' }}>
          <div className="metric-header" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>Claims Processed (YTD) <Building size={16} /></div>
          <div className="metric-val" style={{ fontSize: '2rem', color: 'var(--text-main)' }}>₹1.4M Cr</div>
        </div>
        <div className="card-panel metric-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--danger)' }}>
          <div className="metric-header" style={{ marginBottom: '1rem', color: 'var(--danger)' }}>Fraud Prevention Savings <AlertTriangle size={16} /></div>
          <div className="metric-val" style={{ fontSize: '2rem', color: 'var(--danger)' }}>₹85L</div>
        </div>
        <div className="card-panel metric-card" style={{ padding: '1.5rem', borderLeft: '4px solid var(--success)' }}>
          <div className="metric-header" style={{ marginBottom: '1rem', color: 'var(--success)' }}>Auto-Validated by AI <CheckCircle2 size={16} /></div>
          <div className="metric-val" style={{ fontSize: '2rem', color: 'var(--success)' }}>68.4%</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr', gap: '2rem' }}>
        <div className="card-panel">
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={20} color="var(--primary)" /> ADR-Based Claim Validation Queue
          </h3>
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-main)', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)', textAlign: 'left', color: 'var(--text-muted)' }}>
                <th style={{ padding: '0.75rem 0.5rem' }}>Claim ID</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Patient</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Diagnosis Justification</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Amount</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>AI Status</th>
              </tr>
            </thead>
            <tbody>
              {claims.map((c, i) => (
                <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 600, color: 'var(--primary)' }}>{c.id}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{c.patient}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>{c.diagnosis}</td>
                  <td style={{ padding: '1rem 0.5rem', fontWeight: 700 }}>{c.amount}</td>
                  <td style={{ padding: '1rem 0.5rem' }}>
                    <span className={`flag-badge ${c.fraudFlag ? 'bg-danger-subtle' : (c.status.includes('Approved') ? 'bg-green-subtle' : 'bg-warning-subtle')}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card-panel" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Target size={20} color="var(--danger)" /> Smart Fraud Detection
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '1rem', lineHeight: '1.6' }}>The AI correlates the hospital's ADR reports against submitted claims. Claims mapping to undocumented or "impossible" interaction pathways are flagged for human review.</p>
            <div style={{ background: 'var(--danger-bg)', border: '1px solid var(--danger)', borderRadius: '0.5rem', padding: '1rem' }}>
              <div style={{ fontWeight: 700, color: 'var(--danger)', marginBottom: '0.5rem', display: 'flex', justifyContent: 'space-between' }}><span>CLM-9023</span> <span>Risk: 94%</span></div>
              <p style={{ color: 'var(--text-main)', fontSize: '0.8rem', margin: 0 }}>Gastrointestinal distress billed as surgical emergency without supporting diagnostic NLP nodes from the hospital chart logs.</p>
            </div>
          </div>

          <div className="card-panel" style={{ padding: '1.5rem', background: 'var(--bg-main)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CreditCard size={18} color="var(--success)" /> Automated Underwriting
            </h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Risk Scoring for Insurers instantly processes standard generic prescriptions against our Graph. Fully clean records are Auto-Approved to reduce overhead and delays.
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1rem', background: 'var(--success)' }}>Export Auditor Report</button>
          </div>
        </div>
      </div>
    </div>
  );
}
