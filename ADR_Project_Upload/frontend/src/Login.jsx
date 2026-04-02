import { useState } from 'react';
import { ShieldCheck, Mail, Lock, Eye, EyeOff, Building } from 'lucide-react';

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [role, setRole] = useState('doctor');

    const handleSubmit = (e) => {
        e.preventDefault();
        onLogin(role);
    };

    return (
        <div className="login-wrapper">
            <div className="login-container">
                {/* Left Side - Brand */}
                <div className="login-brand-panel">
                    <div className="login-brand-content">
                        <div className="login-logo">
                            <ShieldCheck size={28} />
                            <span>ADR Sentinel</span>
                        </div>

                        <h1 className="login-heading">
                            Advanced Adverse Drug<br />Reaction Detection
                        </h1>

                        <p className="login-subheading">
                            Empowering healthcare providers with AI-driven pharmacovigilance and real-time patient safety monitoring.
                        </p>
                    </div>

                    <div className="login-trust-badge">
                        <div className="trust-avatars">
                            <div className="trust-avatar"></div>
                            <div className="trust-avatar"></div>
                            <div className="trust-avatar"></div>
                        </div>
                        <span>Trusted by 500+ Medical Institutions</span>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="login-form-panel">
                    <div className="login-form-content">
                        <h2 className="form-title">Enter MedCore AI</h2>
                        <p className="form-subtitle">Secure Access Portal for AI Clinical Systems</p>

                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', background: '#f1f5f9', padding: '0.5rem', borderRadius: '0.5rem' }}>
                            <button 
                                type="button" 
                                onClick={() => setRole('doctor')} 
                                style={{ flex: 1, padding: '0.75rem', border: 'none', background: role === 'doctor' ? 'var(--primary)' : 'transparent', color: role === 'doctor' ? 'white' : '#64748b', fontWeight: 600, borderRadius: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }}>
                                Doctor / Admin
                            </button>
                            <button 
                                type="button" 
                                onClick={() => setRole('patient')} 
                                style={{ flex: 1, padding: '0.75rem', border: 'none', background: role === 'patient' ? 'var(--primary)' : 'transparent', color: role === 'patient' ? 'white' : '#64748b', fontWeight: 600, borderRadius: '0.5rem', cursor: 'pointer', transition: 'all 0.2s' }}>
                                Patient
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="auth-form">
                            <div className="input-group">
                                <label>Hospital Email or ID</label>
                                <div className="input-wrapper">
                                    <Mail className="input-icon" size={18} />
                                    <input
                                        type="text"
                                        placeholder="e.g. dr.smith@hospital.org"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <div className="label-row">
                                    <label>Password</label>
                                    <a href="#" className="forgot-link">Forgot password?</a>
                                </div>
                                <div className="input-wrapper">
                                    <Lock className="input-icon" size={18} />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <button
                                        type="button"
                                        className="toggle-password"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                    </button>
                                </div>
                            </div>

                            <div className="checkbox-group">
                                <input type="checkbox" id="remember" />
                                <label htmlFor="remember">Remember this device</label>
                            </div>

                            <button type="submit" className="btn-login">
                                Sign In &rarr;
                            </button>
                        </form>

                        <div className="divider">
                            <span>OR</span>
                        </div>

                        <button type="button" className="btn-sso" onClick={handleSubmit}>
                            <Building size={18} />
                            Login with Hospital Account (SSO)
                        </button>

                        <div className="mfa-alert">
                            <div className="mfa-icon">
                                <ShieldCheck size={18} fill="currentColor" color="#f4f4f5" />
                            </div>
                            <div className="mfa-text">
                                <h4>Multi-Factor Authentication Required</h4>
                                <p>For hospital security compliance, you will be prompted for an MFA code after successful password verification.</p>
                            </div>
                        </div>

                        <div className="contact-admin">
                            Need access? <a href="#">Contact System Administrator</a>
                        </div>

                        <div className="login-footer">
                            <a href="#">Privacy Policy</a>
                            <a href="#">Terms of Service</a>
                            <a href="#">HIPAA Compliance</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
