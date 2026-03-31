import { useState, useEffect } from 'react';
import { Search, Pill, AlertTriangle, ShieldAlert, CheckCircle } from 'lucide-react';

export default function DrugSearch() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [drugsData, setDrugsData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:8000/api/v1/drugs')
      .then(res => res.json())
      .then(data => {
        setDrugsData(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setLoading(false);
      });
  }, []);

  const handleSearch = () => {
    const found = drugsData.find(d => d.name.toLowerCase().includes(query.toLowerCase()));
    setResult(found || 'not_found');
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">MedCore Drug Directory 🔍</h1>
          <p className="page-subtitle">Comprehensive search for drug profiles, side effects, interactions, and standard dosages.</p>
        </div>
      </div>
      
      <div className="card-panel" style={{ marginBottom: '2rem' }}>
        <div className="search-bar" style={{ width: '100%', marginBottom: '1rem' }}>
          <Search size={20} color="var(--text-muted)" />
          <input 
            type="text" 
            placeholder="Search by drug name (e.g., Lisinopril, Metformin)..." 
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSearch()}
            style={{ fontSize: '1.1rem', padding: '0.5rem' }}
          />
        </div>
        <button className="btn-primary" onClick={handleSearch} style={{ width: '100%', justifyContent: 'center' }}>
          Search Medication Database
        </button>
      </div>

      {result === 'not_found' && (
        <div className="card-panel" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          <AlertTriangle size={48} style={{ opacity: 0.5, marginBottom: '1rem' }} />
          <h3>No Drug Found</h3>
          <p>Please check the spelling and try again.</p>
        </div>
      )}

      {result && result !== 'not_found' && (
        <div className="card-panel animate-fade">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary)' }}>{result.name}</h2>
              <span className="role-badge">{result.class}</span>
            </div>
            <Pill size={32} color="var(--primary)" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--text-main)', fontWeight: 600 }}>
                <CheckCircle size={18} color="var(--success)" /> Standard Dosage
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{result.dosage}</p>
            </div>

            <div style={{ background: 'var(--warning-bg)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '3px solid var(--warning)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--warning-border)', fontWeight: 600 }}>
                <AlertTriangle size={18} color="var(--warning)" /> Common Side Effects
              </div>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                {result.sideEffects ? result.sideEffects.map(s => <li key={s}>{s}</li>) : <li>Data synchronized with /api/v1/drug_side_effects</li>}
              </ul>
            </div>

            <div style={{ gridColumn: '1 / -1', background: 'var(--danger-bg)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '3px solid var(--danger)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', color: 'var(--danger)', fontWeight: 600 }}>
                <ShieldAlert size={18} color="var(--danger)" /> Known Interactions
              </div>
              <ul style={{ paddingLeft: '1.5rem', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                {result.interactions ? result.interactions.map(i => <li key={i}>{i}</li>) : <li>Data synchronized with /api/v1/drug_interactions</li>}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
