import { useState } from 'react';
import { Share2, Link2, Target, AlertTriangle, ShieldCheck, Search, Activity, CheckCircle2 } from 'lucide-react';

export default function KnowledgeGraph() {
  const [search, setSearch] = useState('');
  const [activeNode, setActiveNode] = useState(null);

  const handleTraverse = () => {
    if (!search.trim()) return;
    const q = search.trim();
    const h = q.length + q.charCodeAt(0);
    
    setActiveNode({
      name: q.charAt(0).toUpperCase() + q.slice(1),
      symptom: ["Angioedema", "Nausea", "Headache", "Dizziness", "Rash"][h % 5],
      interacts: ["Ibuprofen", "Statins", "Aspirin", "Warfarin", "Alcohol"][h % 5],
      treats: ["Hypertension", "Infection", "Inflammation", "Anxiety", "Pain"][h % 5],
      alternative: ["Losartan", "Amoxicillin", "Celecoxib", "SSRIs", "Acetaminophen"][h % 5],
      altProb: [85, 92, 78, 64, 88][h % 5]
    });
  };

  return (
    <div className="animate-fade">
      <div className="page-header" style={{ marginBottom: '2rem' }}>
        <div>
          <h1 className="page-title">Neo4j Drug Intelligence Engine 🕸️</h1>
          <p className="page-subtitle">Mapping complex multidimensional relationships between Drugs, Symptoms, and Interaction vectors.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        
        {/* Graph Mockup View */}
        <div className="card-panel" style={{ height: '600px', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
          
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', zIndex: 10 }}>
            <input type="text" placeholder="Query Node (e.g. Lisinopril, Aspirin)..." value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleTraverse()} style={{ padding: '0.75rem', borderRadius: '0.5rem', border: '1px solid var(--border-color)', background: 'var(--bg-main)', color: 'var(--text-main)', width: '300px' }} />
            <button className="btn-primary" onClick={handleTraverse}><Search size={18} /> Traverse Graph</button>
          </div>

          <div style={{ flex: 1, position: 'relative', border: '1px dashed var(--border-color)', borderRadius: '1rem', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            
            {/* Visualizing Neo4j Layout Mock */}
            {!activeNode ? (
              <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                <Share2 size={64} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                <h3>Enter a node to map the sub-graph.</h3>
                <p>Cypher Engine Connected. 50,000+ Relationships.</p>
              </div>
            ) : (
              <div className="animate-fade" style={{ position: 'relative', width: '100%', height: '100%' }}>
                
                {/* Central Node */}
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--primary)', color: 'white', padding: '1rem 2rem', borderRadius: '2rem', fontWeight: 800, zIndex: 20, boxShadow: '0 0 30px rgba(82,0,255,0.4)', textAlign: 'center' }}>
                  <Pill size={24} style={{ marginBottom: '0.5rem' }} />
                  <div>{activeNode.name}</div>
                  <div style={{ fontSize: '0.7em', fontWeight: 500 }}>DRUG NODE</div>
                </div>

                {/* Connections */}
                <svg style={{ position: 'absolute', width: '100%', height: '100%', top: 0, left: 0, zIndex: 10 }}>
                  <line x1="50%" y1="50%" x2="30%" y2="25%" stroke="var(--danger)" strokeWidth="3" opacity="0.6" strokeDasharray="5,5" />
                  <line x1="50%" y1="50%" x2="70%" y2="25%" stroke="var(--warning)" strokeWidth="3" opacity="0.6" />
                  <line x1="50%" y1="50%" x2="25%" y2="70%" stroke="var(--primary)" strokeWidth="3" opacity="0.4" />
                  <line x1="50%" y1="50%" x2="75%" y2="70%" stroke="var(--success)" strokeWidth="3" opacity="0.8" />
                </svg>

                {/* Peripheral Nodes */}
                <div style={{ position: 'absolute', top: '25%', left: '30%', transform: 'translate(-50%, -50%)', background: 'var(--danger-bg)', border: '2px solid var(--danger)', color: 'var(--danger)', padding: '0.75rem 1.5rem', borderRadius: '1.5rem', fontWeight: 700, zIndex: 20, whiteSpace: 'nowrap' }}>
                  {activeNode.symptom} <br /><span style={{ fontSize: '0.6em' }}>[SYMPTOM_ADR]</span>
                </div>
                
                <div style={{ position: 'absolute', top: '25%', left: '70%', transform: 'translate(-50%, -50%)', background: 'var(--warning-bg)', border: '2px solid var(--warning)', color: 'var(--warning)', padding: '0.75rem 1.5rem', borderRadius: '1.5rem', fontWeight: 700, zIndex: 20, whiteSpace: 'nowrap' }}>
                  {activeNode.interacts} <br /><span style={{ fontSize: '0.6em' }}>[INTERACTS_WITH]</span>
                </div>

                <div style={{ position: 'absolute', top: '70%', left: '25%', transform: 'translate(-50%, -50%)', background: 'var(--bg-card)', border: '2px solid var(--border-color)', color: 'var(--text-main)', padding: '0.75rem 1.5rem', borderRadius: '1.5rem', fontWeight: 700, zIndex: 20, whiteSpace: 'nowrap' }}>
                  {activeNode.treats} <br /><span style={{ fontSize: '0.6em' }}>[TREATS]</span>
                </div>

                <div style={{ position: 'absolute', top: '70%', left: '75%', transform: 'translate(-50%, -50%)', background: 'var(--success-bg)', border: '2px solid var(--success)', color: 'var(--success)', padding: '0.75rem 1.5rem', borderRadius: '1.5rem', fontWeight: 700, zIndex: 20, whiteSpace: 'nowrap' }}>
                  {activeNode.alternative} <br /><span style={{ fontSize: '0.6em' }}>[SAFE_ALTERNATIVE]</span>
                </div>

              </div>
            )}
          </div>
        </div>

        {/* Recommender Side Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          <div className="card-panel">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Link2 size={20} color="var(--primary)" /> Hidden Pattern Discovery
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>The Knowledge Graph infers previously undocumented transitive relationships utilizing Graph Neural Networks (GNN).</p>
            <div style={{ background: 'var(--bg-main)', padding: '1rem', borderRadius: '0.5rem', borderLeft: '3px solid var(--primary)' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Identified Pattern Vector</div>
              <strong style={{ color: 'var(--text-main)', fontSize: '0.9rem' }}>{activeNode ? activeNode.name : 'Drug A'}</strong> ➔ <span style={{ color: 'var(--warning)' }}>Blocks Pathway X</span> ➔ <strong>Causes {activeNode ? activeNode.symptom : 'Y'}</strong>
            </div>
          </div>

          <div className="card-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.5rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={20} color="var(--success)" /> Drug Recommendation Engine
            </h3>
            
            {activeNode ? (
              <div className="animate-fade">
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>Based on Graph topological similarities and lower historically flagged edges, the AI recommends switching:</p>
                <div style={{ background: 'var(--success-bg)', padding: '1rem', borderRadius: '0.5rem', border: '1px solid var(--success)', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 800, color: 'var(--success)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>Switch to: {activeNode.alternative}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div><CheckCircle2 size={14} color="var(--success)" /> {activeNode.altProb}% Less likely to trigger {activeNode.symptom}</div>
                    <div><CheckCircle2 size={14} color="var(--success)" /> No cross-reactivity with charted patient allergies</div>
                    <div><CheckCircle2 size={14} color="var(--success)" /> Same therapeutic pathway [TREATS Node match]</div>
                  </div>
                </div>
                <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Approve Prescription Change</button>
              </div>
            ) : (
              <div style={{ color: 'var(--text-muted)', textAlign: 'center', margin: 'auto' }}>
                <Activity size={32} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                <p>Select a node to query safer alternatives.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Inline component used above
const Pill = ({size, style}) => <svg style={style} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z"/><path d="m8.5 8.5 7 7"/></svg>;
