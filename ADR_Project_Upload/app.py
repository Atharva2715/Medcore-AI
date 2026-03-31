import streamlit as st
import pandas as pd
import numpy as np
import time
import datetime
import random
from adr_pipeline import ADRDetector

# --- Configure Page ---
st.set_page_config(
    page_title="ADR Sentinel Hospital System",
    page_icon="🏥",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- Custom CSS for glassmorphism and modern UI ---
st.markdown("""
<style>
    .stApp {
        background: radial-gradient(circle at top left, #1e293b, #0f172a 40%, #020617 100%);
        color: #f8fafc;
        font-family: 'Inter', sans-serif;
    }
    h1, h2, h3 { color: #f8fafc; font-weight: 700; }
    .st-emotion-cache-16txtl3 { padding-top: 2rem; }
    
    /* Sidebar */
    section[data-testid="stSidebar"] {
        background-color: rgba(15, 23, 42, 0.9) !important;
        border-right: 1px solid rgba(255, 255, 255, 0.08);
    }
    
    /* Alert Boxes */
    .alert-danger {
        background: linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(153, 27, 27, 0.05));
        border: 1px solid rgba(239, 68, 68, 0.2);
        border-radius: 0.5rem; padding: 1rem; color: #fca5a5; font-weight: 600; margin-bottom: 1rem;
    }
    .alert-success {
        background: linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 78, 59, 0.05));
        border: 1px solid rgba(16, 185, 129, 0.2);
        border-radius: 0.5rem; padding: 1rem; color: #6ee7b7; font-weight: 600; margin-bottom: 1rem;
    }
    .alert-warning {
        background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(180, 83, 9, 0.05));
        border: 1px solid rgba(245, 158, 11, 0.2);
        border-radius: 0.5rem; padding: 1rem; color: #fcd34d; font-weight: 600; margin-bottom: 1rem;
    }
    
    /* Tag Pills */
    .pill {
        display: inline-block; padding: 0.3rem 0.8rem; border-radius: 9999px; font-size: 0.85rem;
        font-weight: 600; margin: 0.25rem; border: 1px solid rgba(255,255,255,0.1);
    }
    .pill-drug { background: rgba(167, 139, 250, 0.15); color: #a78bfa; border-color: rgba(167, 139, 250, 0.3); }
    .pill-symptom { background: rgba(251, 191, 36, 0.15); color: #fbbf24; border-color: rgba(251, 191, 36, 0.3); }
    
    /* Metrics panel */
    div[data-testid="metric-container"] {
        background-color: rgba(30, 41, 59, 0.5);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 0.5rem;
        padding: 1rem;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
</style>
""", unsafe_allow_html=True)

# --- Initialization & Data Mocking ---
@st.cache_resource
def load_detector():
    return ADRDetector()

detector = load_detector()

@st.cache_data
def get_augmented_data():
    try:
        df = pd.read_csv("data/synthetic_clinical_notes.csv")
    except:
        st.error("Data not found. Please ensure data_generator.py has been run.")
        return pd.DataFrame()
        
    dates = [datetime.date.today() - datetime.timedelta(days=x) for x in range(30)]
    df['date'] = np.random.choice(dates, len(df))
    
    patients = [f"PT-{str(i).zfill(4)}" for i in range(1001, 1051)]
    df['patient_id'] = np.random.choice(patients, len(df))
    
    sources = ["Hospital EHR", "Mobile Patient App", "Outpatient Clinic"]
    df['source'] = np.random.choice(sources, len(df), p=[0.6, 0.3, 0.1])
    
    drugs = ["Lisinopril", "Metformin", "Aspirin", "Ibuprofen", "Amoxicillin", "Atorvastatin"]
    def get_drug(note):
        for d in drugs:
            if d.lower() in note.lower(): return d
        return "Unknown"
    df['drug'] = df['note'].apply(get_drug)
    
    df = df.sort_values('date', ascending=False).reset_index(drop=True)
    return df

df = get_augmented_data()

# --- Sidebar Navigation ---
with st.sidebar:
    st.image("https://cdn-icons-png.flaticon.com/512/883/883407.png", width=60)
    st.title("ADR Sentinel")
    st.markdown("### Enterprise Clinical System")
    
    page = st.radio("Navigation Menu", [
        "📊 Hospital Dashboard",
        "👩‍⚕️ Patient History",
        "📡 Real-time Monitoring",
        "🔬 NLP Analysis Workspace"
    ])
    
    st.divider()
    st.markdown("👨‍⚕️ **Terminal User:** Dr. Smith")
    st.markdown("🏥 **Node:** Main Hospital EHR")

# ==========================================
# PAGE 1: Hospital Dashboard
# ==========================================
if page == "📊 Hospital Dashboard":
    st.title("📊 Hospital Analytics Dashboard")
    st.markdown("Overview of Adverse Drug Reaction (ADR) Trends and Drug Risk Reports.")
    
    # Top Metrics
    total_notes = len(df)
    total_adrs = df['has_adr'].sum()
    adr_rate = (total_adrs / total_notes) * 100
    mobile_reports = len(df[df['source'] == 'Mobile Patient App'])
    
    c1, c2, c3, c4 = st.columns(4)
    c1.metric("Total Clinical Notes", total_notes, "+12% this week")
    c2.metric("Detected ADRs", total_adrs, "-5% this week", delta_color="inverse")
    c3.metric("ADR Incidence Rate", f"{adr_rate:.1f}%")
    c4.metric("Patient Mobile Reports", mobile_reports, "+24% adoption")
    
    st.divider()
    
    col_trend, col_risk = st.columns([1.2, 1])
    
    with col_trend:
        st.markdown("### 📈 30-Day ADR Trends")
        # Group by date and has_adr
        trends = df.groupby(['date', 'has_adr']).size().unstack(fill_value=0)
        trends.columns = ['Normal', 'ADR Flagged']
        st.line_chart(trends, color=["#10b981", "#ef4444"])
        
    with col_risk:
        st.markdown("### ⚠️ Drug Risk Reports")
        st.markdown("ADR rate by monitored medication.")
        # Calculate ADR rate per drug
        drug_stats = df.groupby('drug')['has_adr'].agg(['count', 'sum'])
        drug_stats['ADR_Rate'] = (drug_stats['sum'] / drug_stats['count']) * 100
        drug_stats = drug_stats[drug_stats.index != 'Unknown'].sort_values('ADR_Rate', ascending=False)
        st.bar_chart(drug_stats['ADR_Rate'], color="#ef4444")

# ==========================================
# PAGE 2: Patient History
# ==========================================
elif page == "👩‍⚕️ Patient History":
    st.title("👩‍⚕️ Patient Medical History")
    st.markdown("Cross-reference historical clinical notes and flagged reactions for individual patients.")
    
    col_search, col_info = st.columns([1, 2])
    
    with col_search:
        patient_list = sorted(df['patient_id'].unique().tolist())
        selected_pt = st.selectbox("Search Patient ID:", patient_list)
        
        pt_data = df[df['patient_id'] == selected_pt].sort_values('date', ascending=False)
        total_visits = len(pt_data)
        adr_hx = pt_data['has_adr'].sum()
        
        st.write("")
        st.markdown(f"**Patient Profiles:** {selected_pt}")
        st.markdown(f"**Total Records:** {total_visits}")
        if adr_hx > 0:
            st.error(f"⚠️ **ADR History:** {adr_hx} events")
        else:
            st.success(f"✅ **ADR History:** Clear")
            
    with col_info:
        st.markdown(f"### Historical Records for {selected_pt}")
        for idx, row in pt_data.iterrows():
            with st.expander(f"{row['date']} - Source: {row['source']} {'⚠️ (ADR Flag)' if row['has_adr']==1 else ''}", expanded=True):
                st.write(row['note'])
                if row['has_adr'] == 1:
                    st.markdown('<span style="color:#ef4444; font-weight:bold;">↳ Automated Model Flag: Potential Adverse Reaction</span>', unsafe_allow_html=True)

# ==========================================
# PAGE 3: Real-time Monitoring
# ==========================================
elif page == "📡 Real-time Monitoring":
    st.title("📡 Live Hospital Feed")
    st.markdown("Monitoring continuous data intake from **Hospital EHR** and **Patient Mobile Apps** in sub-real-time.")
    
    st.info("System is actively scanning incoming data streams. Auto-refreshing...")
    
    # Placeholder for streaming data simulation
    feed_placeholder = st.container()
    
    with feed_placeholder:
        # Simulate the most recent 5 events arriving
        recent_events = df.sample(5).copy()
        
        for idx, row in recent_events.iterrows():
            time_offset = random.randint(1, 59)
            
            card_html = f"""
            <div style="background: rgba(30, 41, 59, 0.7); border-left: 4px solid {'#ef4444' if row['has_adr']==1 else '#3b82f6'}; padding: 1rem; border-radius: 0.5rem; margin-bottom: 1rem;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
                    <strong>Source: {row['source']}</strong>
                    <span style="color: #94a3b8; font-size: 0.85rem;">{time_offset} seconds ago • Pt: {row['patient_id']}</span>
                </div>
                <p style="margin: 0;">{row['note']}</p>
            </div>
            """
            st.markdown(card_html, unsafe_allow_html=True)
            
            # If there's an ADR, show an alert below it
            if row['has_adr'] == 1:
                st.markdown("""
                <div class="alert-warning" style="margin-top: -0.5rem; margin-bottom: 1.5rem; border-top-left-radius: 0; border-top-right-radius: 0;">
                    ⚡ <strong>Automated Intercept:</strong> NLP pipeline detected potential ADR. Routing to pharmacy review queue.
                </div>
                """, unsafe_allow_html=True)
                
    if st.button("↻ Force Stream Refresh"):
        st.rerun()

# ==========================================
# PAGE 4: NLP Analysis Workspace (Original)
# ==========================================
else:
    st.title("🔬 Clinical NLP Workspace")
    st.markdown("Manual AI-assisted analysis for potential adverse drug reactions.")

    col1, col2 = st.columns([1.5, 1])

    if "current_note" not in st.session_state:
        st.session_state.current_note = ""

    with col1:
        st.markdown("### 📝 Text Input Sandbox")
        
        note_input = st.text_area(
            "Paste unstructured clinical note here:", 
            value=st.session_state.current_note,
            height=250
        )
        
        if st.button("🚀 Run Explicit NLP Analysis", type="primary", use_container_width=True):
            if not note_input.strip():
                st.warning("Please enter some clinical text to analyze.")
            else:
                with st.spinner("Extracting parameters via Clinical BERT..."):
                    results = detector.analyze_note(note_input)
                    st.session_state.last_result = results
        
        st.divider()
        st.markdown("#### Load Test Case")
        if st.button("Load Known ADR Scenario"):
            st.session_state.current_note = "Patient complains of severe nausea and shortness of breath after taking Amoxicillin for 3 days. Probable adverse reaction observed."
            st.rerun()

    with col2:
        st.markdown("### 📊 Entity Architecture")
        
        if "last_result" in st.session_state:
            res = st.session_state.last_result
            
            if res.get("adr_flagged", False):
                st.markdown("""
                    <div class="alert-danger">
                        ⚠️ Critical ADR Flagged<br/>
                        <span style="font-size: 0.9em; font-weight: normal;">
                        Strong semantic co-occurrence of a medication and a harmful symptom detected.
                        </span>
                    </div>
                """, unsafe_allow_html=True)
            else:
                 st.markdown("""
                    <div class="alert-success">
                        ✅ No Reaction Detected<br/>
                        <span style="font-size: 0.9em; font-weight: normal;">
                        Standard prescription adherence or stable vitals indicated.
                        </span>
                    </div>
                """, unsafe_allow_html=True)
                 
            st.divider()
            
            st.markdown("**💊 Extracted Medications**")
            drugs = res['entities'].get('drugs', [])
            if drugs:
                drug_html = "".join([f'<span class="pill pill-drug">{d}</span>' for d in drugs])
                st.markdown(drug_html, unsafe_allow_html=True)
            else:
                st.caption("_None found._")
                
            st.write("")
            
            st.markdown("**🩺 Extracted Symptoms / Conditions**")
            symptoms = res['entities'].get('symptoms', [])
            if symptoms:
                symp_html = "".join([f'<span class="pill pill-symptom">{s}</span>' for s in symptoms])
                st.markdown(symp_html, unsafe_allow_html=True)
            else:
                st.caption("_None found._")
                
        else:
            st.info("Awaiting manual input.")
