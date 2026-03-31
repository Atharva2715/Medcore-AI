from generate_db import Session, Patient, Prescription, PrescriptionItem, Drug
import datetime
import random

db = Session()

# Get all patient IDs
patients = db.query(Patient.id).all()
patient_ids = [p.id for p in patients]

# Get all patient IDs that already have a prescription
rx_patients = db.query(Prescription.patient_id).distinct().all()
rx_patient_ids = set([r.patient_id for r in rx_patients])

# Get all drug IDs to assign
drugs = db.query(Drug.id).all()
drug_ids = [d.id for d in drugs]

missing_patients = [pid for pid in patient_ids if pid not in rx_patient_ids]

print(f"Found {len(missing_patients)} patients without prescriptions. Assigning now...")

for pid in missing_patients:
    pr = Prescription(
        patient_id=pid, 
        doctor_id=random.randint(1, 100), 
        status='Active', 
        date=datetime.datetime.now() - datetime.timedelta(days=random.randint(1, 30))
    )
    db.add(pr)
    db.flush() # get pr.id
    
    # Assign 1 or 2 random drugs
    for _ in range(random.randint(1, 2)):
        db.add(PrescriptionItem(
            prescription_id=pr.id, 
            drug_id=random.choice(drug_ids), 
            dosage=random.choice(['10mg', '20mg', '50mg', '100mg', '500mg']), 
            duration_days=random.choice([7, 14, 30, 60, 90])
        ))

db.commit()
print("Successfully assigned prescriptions to ALL patients!")
