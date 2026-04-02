import { Lock, ShieldCheck, Database, FileText, CheckCircle2, AlertTriangle, Key } from 'lucide-react';

export default function SecurityCompliance() {
  return (
    <div className="animate-fade">
      <div className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h1 className="page-title">Security & Compliance 🔒</h1>
          <p className="page-subtitle">HIPAA Standard Controls, Audit Trails, and Encryption Status.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
        <div className="card-panel" style={{ borderLeft: '4px solid var(--success)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><ShieldCheck color="var(--success)" /> HIPAA Compliance</h3>
            <span className="flag-badge bg-green-subtle">Verified</span>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>All PHI (Protected Health Information) is anonymized in AI inference requests. Business Associate Agreements (BAA) active.</p>
        </div>

        <div className="card-panel" style={{ borderLeft: '4px solid var(--primary)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><Database color="var(--primary)" /> Data Encryption</h3>
            <span className="flag-badge" style={{ background: 'var(--primary-light)', color: 'var(--primary)' }}>AES-256</span>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>At-rest Database Encryption via AWS KMS. TLS 1.3 enforced for all in-transit data across the hospital network.</p>
        </div>

        <div className="card-panel" style={{ borderLeft: '4px solid var(--warning)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><Key color="var(--warning)" /> Access Logs</h3>
            <span className="flag-badge bg-yel-subtle">Enforcing</span>
          </div>
          <p style={{ color: 'var(--text-muted)' }}>Role-based access control (RBAC) with mandated MFA for all clinical staff. Sessions expire after 15 minutes of inactivity.</p>
        </div>
      </div>

      <div className="card-panel">
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)' }}><FileText /> Live Audit Trail</h2>
        <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', color: 'var(--text-main)' }}>
            <thead>
              <tr style={{ background: 'var(--bg-main)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem 1rem', borderBottom: '2px solid var(--border-color)' }}>Timestamp</th>
                <th style={{ padding: '0.75rem 1rem', borderBottom: '2px solid var(--border-color)' }}>User / System</th>
                <th style={{ padding: '0.75rem 1rem', borderBottom: '2px solid var(--border-color)' }}>Event Type</th>
                <th style={{ padding: '0.75rem 1rem', borderBottom: '2px solid var(--border-color)' }}>Target Resource</th>
                <th style={{ padding: '0.75rem 1rem', borderBottom: '2px solid var(--border-color)' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>2026-03-20 14:02:11</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>dr.vance@central.hr</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600 }}>Decrypted PHI Note</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>PT-8829</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--success)' }}><CheckCircle2 size={14} /> Success</td></tr>
              <tr><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>2026-03-20 14:00:45</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>nlp_inference_worker_1</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600 }}>API Access</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>Token: sk***8f</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--success)' }}><CheckCircle2 size={14} /> Success</td></tr>
              <tr><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>2026-03-20 13:54:12</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>Anonymous IP (192.10.x.x)</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600 }}>Login Attempt</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>Portal Gateway</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--danger)' }}><AlertTriangle size={14} /> Blocked</td></tr>
              <tr><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>2026-03-20 13:40:00</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>sysadmin@medcore.ai</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', fontWeight: 600 }}>Key Rotation</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)' }}>Tenant hosp_10A</td><td style={{ padding: '0.75rem 1rem', borderBottom: '1px solid var(--border-color)', color: 'var(--success)' }}><CheckCircle2 size={14} /> Success</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
