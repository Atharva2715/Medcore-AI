from sqlalchemy import create_engine, Column, Integer, String, Float, ForeignKey, DateTime, Boolean, Text
from sqlalchemy.orm import declarative_base, sessionmaker, relationship
import datetime
import random

Base = declarative_base()

class Hospital(Base):
    __tablename__ = 'hospitals'
    id = Column(Integer, primary_key=True)
    name = Column(String)
    tenant_id = Column(String, unique=True)
    location = Column(String)
    subscription_tier = Column(String)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    hospital_id = Column(Integer, ForeignKey('hospitals.id'))
    role = Column(String)  # Admin, Doctor
    name = Column(String)
    email = Column(String, unique=True)
    password_hash = Column(String)

class Patient(Base):
    __tablename__ = 'patients'
    id = Column(Integer, primary_key=True)
    hospital_id = Column(Integer, ForeignKey('hospitals.id'))
    name = Column(String)
    age = Column(Integer)
    gender = Column(String)
    blood_group = Column(String)
    contact_number = Column(String)
    address = Column(String)

class Appointment(Base):
    __tablename__ = 'appointments'
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey('patients.id'))
    doctor_id = Column(Integer, ForeignKey('users.id'))
    appointment_date = Column(DateTime)
    status = Column(String)

class Drug(Base):
    __tablename__ = 'drugs'
    id = Column(Integer, primary_key=True)
    name = Column(String)
    chemical_class = Column(String)
    standard_dosage = Column(String)

class DrugSideEffect(Base):
    __tablename__ = 'drug_side_effects'
    id = Column(Integer, primary_key=True)
    drug_id = Column(Integer, ForeignKey('drugs.id'))
    side_effect = Column(String)

class DrugInteraction(Base):
    __tablename__ = 'drug_interactions'
    id = Column(Integer, primary_key=True)
    drug_a_id = Column(Integer, ForeignKey('drugs.id'))
    drug_b_id = Column(Integer, ForeignKey('drugs.id'))
    severity = Column(String)
    description = Column(String)

class Prescription(Base):
    __tablename__ = 'prescriptions'
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey('patients.id'))
    doctor_id = Column(Integer, ForeignKey('users.id'))
    date = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String)

class PrescriptionItem(Base):
    __tablename__ = 'prescription_items'
    id = Column(Integer, primary_key=True)
    prescription_id = Column(Integer, ForeignKey('prescriptions.id'))
    drug_id = Column(Integer, ForeignKey('drugs.id'))
    dosage = Column(String)
    duration_days = Column(Integer)

class ClinicalNote(Base):
    __tablename__ = 'clinical_notes'
    id = Column(Integer, primary_key=True)
    patient_id = Column(Integer, ForeignKey('patients.id'))
    doctor_id = Column(Integer, ForeignKey('users.id'))
    date = Column(DateTime, default=datetime.datetime.utcnow)
    content = Column(Text)
    is_voice_dictated = Column(Boolean, default=False)

class AdverseReactionFlag(Base):
    __tablename__ = 'adverse_reaction_flags'
    id = Column(Integer, primary_key=True)
    note_id = Column(Integer, ForeignKey('clinical_notes.id'))
    drug_id = Column(Integer, ForeignKey('drugs.id'))
    symptom = Column(String)
    severity = Column(String)
    ai_confidence = Column(Float)

class Subscription(Base):
    __tablename__ = 'subscriptions'
    id = Column(Integer, primary_key=True)
    hospital_id = Column(Integer, ForeignKey('hospitals.id'))
    plan_name = Column(String)
    monthly_fee_inr = Column(Float)
    status = Column(String)
    renewal_date = Column(DateTime)

class Invoice(Base):
    __tablename__ = 'invoices'
    id = Column(Integer, primary_key=True)
    subscription_id = Column(Integer, ForeignKey('subscriptions.id'))
    amount_inr = Column(Float)
    date = Column(DateTime)
    status = Column(String)

class AuditLog(Base):
    __tablename__ = 'audit_logs'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    action = Column(String)
    target_resource = Column(String)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    status = Column(String)

class ChatSession(Base):
    __tablename__ = 'chat_sessions'
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    start_time = Column(DateTime, default=datetime.datetime.utcnow)
    message_count = Column(Integer)

engine = create_engine('sqlite:///medcore.db')
Base.metadata.create_all(engine)
Session = sessionmaker(bind=engine)

def populate_data():
    session = Session()
    
    # 1. Hospitals (10)
    hospitals = []
    hospital_names = ["Apollo Spectra", "Fortis Escorts", "Max Super Speciality", "Medanta The Medicity", "AIIMS Delhi", "Manipal Hospital", "Narayana Hrudayalaya", "Lilavati Hospital", "Christian Medical College", "Kokilaben Dhirubhai Ambani"]
    cities = ["Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai", "Kolkata", "Pune", "Ahmedabad", "Jaipur", "Surat"]
    
    for i in range(10):
        h = Hospital(name=hospital_names[i], tenant_id=f"hosp_{100+i}", location=cities[i], subscription_tier=random.choice(["Basic", "Premium", "Enterprise"]))
        hospitals.append(h)
    session.add_all(hospitals)
    session.commit()
    
    # 2. Users (Doctors/Admins) (100)
    users = []
    doctor_surnames = ["Sharma", "Gupta", "Patel", "Reddy", "Joshi", "Iyer", "Nair", "Das", "Singh", "Kumar", "Verma", "Rao", "Menon", "Bose", "Pillai"]
    for i in range(100):
        role = "Admin" if i % 10 == 0 else "Doctor"
        name = f"Dr. {random.choice(['Aarav', 'Vihaan', 'Aditya', 'Arjun', 'Sai']) if random.random() > 0.5 else random.choice(['Ananya', 'Diya', 'Ishita', 'Sneha', 'Priya'])} {random.choice(doctor_surnames)}" if role == "Doctor" else f"Admin {i}"
        u = User(hospital_id=random.choice(hospitals).id, role=role, name=name, email=f"{name.replace(' ', '.').lower()}{i}@hospital.com", password_hash="hashed_pw_xyz")
        users.append(u)
    session.add_all(users)
    session.commit()

    # 3. Patients (3000)
    patients = []
    first_names_m = ["Aarav", "Rohan", "Kabir", "Dhruv", "Rudra", "Aryan", "Reyansh", "Ansh", "Ayaan", "Shaurya"]
    first_names_f = ["Saanvi", "Aadya", "Kiara", "Prisha", "Anika", "Navya", "Avni", "Mahi", "Meera", "Zara"]
    surnames = ["Sharma", "Verma", "Trivedi", "Banerjee", "Singh", "Kaur", "Iyer", "Nair", "Gowda", "Desai"]
    
    for i in range(3000):
        gender = random.choice(["Male", "Female"])
        fname = random.choice(first_names_m) if gender == "Male" else random.choice(first_names_f)
        p = Patient(
            hospital_id=random.choice(hospitals).id,
            name=f"{fname} {random.choice(surnames)}",
            age=random.randint(5, 85),
            gender=gender,
            blood_group=random.choice(["A+", "B+", "O+", "AB+", "O-"]),
            contact_number=f"+91 98{random.randint(10000000, 99999999)}",
            address=f"{random.randint(10, 999)}, {random.choice(cities)}, India"
        )
        patients.append(p)
    session.add_all(patients)
    session.commit()

    # 4. Drugs (50) & 6. DrugSideEffects (150)
    drugs = []
    drug_names = ["Lisinopril", "Metformin", "Amoxicillin", "Ibuprofen", "Atorvastatin", "Azithromycin", "Amlodipine", "Albuterol", "Omeprazole", "Losartan", "Gabapentin", "Sertraline", "Furosemide", "Pantoprazole", "Levothyroxine", "Rosuvastatin", "Escitalopram", "Tamsulosin", "Meloxicam", "Clopidogrel"] * 3
    for i in range(50):
        d = Drug(name=f"{drug_names[i%len(drug_names)]} {random.randint(5,50)*10}mg", chemical_class="Various", standard_dosage="Once Daily")
        drugs.append(d)
    session.add_all(drugs)
    session.commit()

    side_effects = []
    symptoms_list = ["Nausea", "Dizziness", "Headache", "Fatigue", "Dry Cough", "Muscle Pain", "Rash", "Insomnia", "Stomach Upset"]
    for d in drugs:
        for _ in range(random.randint(1, 3)):
            se = DrugSideEffect(drug_id=d.id, side_effect=random.choice(symptoms_list))
            side_effects.append(se)
    session.add_all(side_effects)
    session.commit()

    # 7. DrugInteractions (100)
    interactions = []
    for _ in range(100):
        di = DrugInteraction(drug_a_id=random.choice(drugs).id, drug_b_id=random.choice(drugs).id, severity=random.choice(["Mild", "Moderate", "Severe"]), description="Risk of adverse reaction increased.")
        interactions.append(di)
    session.add_all(interactions)
    session.commit()

    doctors = [u for u in users if u.role == "Doctor"]

    # 8. Prescriptions (2000) & 9. PrescriptionItems (4000)
    prescriptions = []
    items = []
    for i in range(2000):
        pr = Prescription(patient_id=random.choice(patients).id, doctor_id=random.choice(doctors).id, date=datetime.datetime.utcnow() - datetime.timedelta(days=random.randint(1,300)), status=random.choice(["Active", "Completed"]))
        prescriptions.append(pr)
    session.add_all(prescriptions)
    session.commit()
    
    for pr in prescriptions:
        for _ in range(random.randint(1, 3)):
            pi = PrescriptionItem(prescription_id=pr.id, drug_id=random.choice(drugs).id, dosage=random.choice(["1 Tab", "2 Tabs", "10ml"]), duration_days=random.choice([5, 10, 30]))
            items.append(pi)
    session.add_all(items)
    session.commit()

    # 10. ClinicalNotes (2000) & 11. AdverseReactionFlags (200)
    notes = []
    flags = []
    for i in range(2000):
        cn = ClinicalNote(patient_id=random.choice(patients).id, doctor_id=random.choice(doctors).id, date=datetime.datetime.utcnow() - datetime.timedelta(days=random.randint(1,300)), content="Patient presents with mild symptoms. Vitals are stable. Prescribed standard medication for 5 days. Suggested rest.", is_voice_dictated=random.choice([True, False]))
        notes.append(cn)
    session.add_all(notes)
    session.commit()

    for cn in random.sample(notes, 200):
        arf = AdverseReactionFlag(note_id=cn.id, drug_id=random.choice(drugs).id, symptom=random.choice(symptoms_list), severity=random.choice(["High", "Critical"]), ai_confidence=round(random.uniform(0.7, 0.99), 2))
        flags.append(arf)
    session.add_all(flags)
    session.commit()

    # 4. Appointments (500)
    appointments = []
    for i in range(500):
        appt = Appointment(patient_id=random.choice(patients).id, doctor_id=random.choice(doctors).id, appointment_date=datetime.datetime.utcnow() + datetime.timedelta(days=random.randint(1,60)), status=random.choice(["Scheduled", "Completed", "Cancelled"]))
        appointments.append(appt)
    session.add_all(appointments)

    # 12. Subscriptions (10) & 13. Invoices (120)
    subs = []
    invs = []
    for h in hospitals:
        sub = Subscription(hospital_id=h.id, plan_name=h.subscription_tier, monthly_fee_inr=random.choice([150000, 250000, 500000]), status="Active", renewal_date=datetime.datetime.utcnow() + datetime.timedelta(days=random.randint(10,300)))
        subs.append(sub)
    session.add_all(subs)
    session.commit()

    for sub in subs:
        for m in range(12):
            inv = Invoice(subscription_id=sub.id, amount_inr=sub.monthly_fee_inr, date=datetime.datetime.utcnow() - datetime.timedelta(days=30*m), status="Paid")
            invs.append(inv)
    session.add_all(invs)

    # 14. AuditLog (1000)
    logs = []
    for i in range(1000):
        al = AuditLog(user_id=random.choice(users).id, action=random.choice(["Login", "Viewed Record", "Updated Record", "Exported Data"]), target_resource=f"PT-{random.randint(1000, 9000)}", timestamp=datetime.datetime.utcnow() - datetime.timedelta(hours=random.randint(1, 1000)), status="Success")
        logs.append(al)
    session.add_all(logs)

    # 15. ChatSession (1000)
    chats = []
    for i in range(1000):
        cs = ChatSession(user_id=random.choice(users).id, start_time=datetime.datetime.utcnow() - datetime.timedelta(days=random.randint(1,100)), message_count=random.randint(5, 50))
        chats.append(cs)
    session.add_all(chats)

    session.commit()
    session.close()

if __name__ == "__main__":
    populate_data()
    print("Database `medcore.db` generated successfully with ~10K+ dummy records in 15 tables.")
