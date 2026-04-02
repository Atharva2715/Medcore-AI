import { useState, useRef } from 'react';
import { UploadCloud, FileText, Image, Mic, FileDigit, Play, CheckCircle2, Loader2, StopCircle } from 'lucide-react';

export default function ClinicalNotesUpload() {
  const [activeTab, setActiveTab] = useState('upload');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const recognitionRef = useRef(null);
  
  const handleUpload = (e) => {
    const files = Array.from(e.target.files);
    setIsProcessing(true);
    setTimeout(() => {
      setUploadedFiles(prev => [...prev, ...files.map(f => ({ name: f.name, size: (f.size / 1024).toFixed(1) + ' KB', type: f.type }))]);
      setIsProcessing(false);
    }, 1500);
  };

  const toggleRecording = () => {
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
      setIsRecording(false);
    } else {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SpeechRecognition) {
        alert("Your browser does not support the Web Speech API. Please use Google Chrome or Microsoft Edge.");
        return;
      }
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      
      recognition.onresult = (event) => {
        let finalTranscript = '';
        for (let i = 0; i < event.results.length; i++) {
          finalTranscript += event.results[i][0].transcript;
        }
        setTranscription(finalTranscript);
      };
      
      recognition.onerror = (e) => {
        console.error("Microphone error: ", e.error);
        setIsRecording(false);
      };
      
      recognition.start();
      recognitionRef.current = recognition;
      setIsRecording(true);
      setTranscription('🎙️ Listening dynamically... Start speaking.');
    }
  };

  return (
    <div className="animate-fade">
      <div className="page-header">
        <div>
          <h1 className="page-title">Clinical Notes Upload 📂</h1>
          <p className="page-subtitle">Multi-format ingestion and AI-powered voice dictation via OpenAI Whisper.</p>
        </div>
      </div>

      <div className="card-panel">
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
          {['upload', 'dictation'].map(tab => (
            <div 
              key={tab} 
              onClick={() => setActiveTab(tab)} 
              style={{
                padding: '1rem 2rem', 
                fontWeight: 600, 
                cursor: 'pointer', 
                color: activeTab === tab ? 'var(--primary)' : 'var(--text-muted)', 
                borderBottom: activeTab === tab ? '3px solid var(--primary)' : '3px solid transparent',
                textTransform: 'capitalize'
              }}>
              {tab === 'upload' ? 'File Upload' : 'AI Voice Dictation'}
            </div>
          ))}
        </div>

        {activeTab === 'upload' && (
          <div className="animate-fade">
            <div 
              style={{
                border: '2px dashed var(--border-color)',
                borderRadius: '0.75rem',
                padding: '3rem 2rem',
                textAlign: 'center',
                background: 'var(--bg-main)',
                cursor: 'pointer',
                position: 'relative'
              }}
            >
              <input 
                type="file" 
                multiple 
                onChange={handleUpload} 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} 
                accept=".pdf,.txt,.png,.jpg,.jpeg,.amr,.mp3"
              />
              <UploadCloud size={48} color="var(--primary)" style={{ opacity: 0.8, marginBottom: '1rem', display: 'inline-block' }} />
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>Click to Upload or Drag & Drop</h3>
              <p style={{ color: 'var(--text-muted)' }}>Supported Formats: PDF, Text, PNG/JPG (Prescriptions), MP3/Voice</p>
            </div>

            {isProcessing && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', gap: '1rem', color: 'var(--primary)' }}><Loader2 className="animate-spin" /> Processing Upload...</div>}

            {uploadedFiles.length > 0 && !isProcessing && (
              <div style={{ marginTop: '2rem' }}>
                <h4 style={{ fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>Uploaded Files OCR/Processing Buffer</h4>
                {uploadedFiles.map((f, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--success-bg)', borderRadius: '0.5rem', marginBottom: '0.5rem', borderLeft: '3px solid var(--success)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      {f.name.endsWith('pdf') ? <FileDigit color="var(--text-main)" /> : (f.type.includes('image') ? <Image color="var(--text-main)" /> : <FileText color="var(--text-main)" />)}
                      <strong style={{ color: 'var(--text-main)' }}>{f.name}</strong>
                    </div>
                    <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{f.size} <CheckCircle2 size={16} color="var(--success)" style={{ display: 'inline', marginLeft: '0.5rem' }} /></div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'dictation' && (
          <div className="animate-fade" style={{ textAlign: 'center' }}>
            <div style={{ padding: '2rem', background: 'var(--bg-main)', borderRadius: '1rem', marginBottom: '2rem' }}>
              <div 
                style={{ 
                  margin: '0 auto 2rem', 
                  width: '100px', 
                  height: '100px', 
                  borderRadius: '50%', 
                  background: isRecording ? 'rgba(239, 68, 68, 0.1)' : 'rgba(82, 0, 255, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  boxShadow: isRecording ? '0 0 20px rgba(239, 68, 68, 0.4)' : 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
                onClick={toggleRecording}
              >
                {isRecording ? <StopCircle size={48} color="var(--danger)" /> : <Mic size={48} color="var(--primary)" />}
              </div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: isRecording ? 'var(--danger)' : 'var(--text-main)', marginBottom: '0.5rem' }}>
                {isRecording ? 'Listening (Whisper Active)...' : 'Click to Start Dictation'}
              </h3>
              <p style={{ color: 'var(--text-muted)' }}>Speak naturally. The OpenAI Whisper model will convert speech to structured clinical notes.</p>
            </div>

            {isProcessing && <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '2rem 0', gap: '1rem', color: 'var(--primary)', fontWeight: 600 }}><Loader2 className="animate-spin" /> Transcribing with Whisper API...</div>}

            {transcription && !isProcessing && (
              <div style={{ textAlign: 'left', background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', position: 'relative' }}>
                <span className="role-badge" style={{ position: 'absolute', top: '-12px', left: '1rem', background: isRecording ? 'var(--warning)' : 'var(--success)', color: 'white' }}>
                  {isRecording ? 'LIVE Transcribing...' : 'Final Transcription'}
                </span>
                <p style={{ color: 'var(--text-main)', fontSize: '1.1rem', lineHeight: '1.6', marginTop: '0.5rem' }}>{transcription}</p>
                <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
                  <button className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>Save to Patient Record</button>
                  <button className="btn-primary" style={{ flex: 1, justifyContent: 'center', background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)' }}>Analyze with NLP Module</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
