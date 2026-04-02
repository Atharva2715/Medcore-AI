from generate_db import Session, Prescription, PrescriptionItem
import datetime

db = Session()
pr = Prescription(patient_id=1, doctor_id=1, status='Active', date=datetime.datetime.now())
db.add(pr)
db.commit()
db.refresh(pr)

db.add(PrescriptionItem(prescription_id=pr.id, drug_id=1, dosage='50mg', duration_days=30))
db.add(PrescriptionItem(prescription_id=pr.id, drug_id=3, dosage='10mg', duration_days=15))
db.commit()
print("Prescriptions inserted for Patient 1!")
