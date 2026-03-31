import random
import datetime
from generate_db import Session, Patient, Appointment, User, Hospital

db = Session()

# Note: We need some valid doctor and hospital IDs, we'll pick from existing ones or use random 1 to 10
doctor_ids = [d.id for d in db.query(User.id).limit(100).all()] or [1, 2, 3, 4, 5]
hospital_ids = [h.id for h in db.query(Hospital.id).limit(10).all()] or [1]

reasons = [
    "Routine physical examination",
    "Follow-up on chronic hypertension",
    "Complaint of severe migraine",
    "Post-surgical wound check",
    "Refill prescription evaluation",
    "Annual wellness visit",
    "Suspected adverse drug reaction",
    "New onset of joint pain",
    "Vaccination and routine labs",
    "Specialist consultation for cardiogram"
]

statuses = ["Completed", "Completed", "Completed", "Scheduled", "Cancelled"]

patients = db.query(Patient.id).all()
print(f"Adding new hospital visits for {len(patients)} patients...")

appointments_to_add = []

for p in patients:
    # Add 1 to 3 visits per patient
    num_visits = random.randint(1, 4)
    for _ in range(num_visits):
        days_ago = random.randint(1, 365)
        visit_date = datetime.datetime.now() - datetime.timedelta(days=days_ago, hours=random.randint(1, 12))
        
        apt = Appointment(
            patient_id=p.id,
            doctor_id=random.choice(doctor_ids),
            appointment_date=visit_date,
            status=random.choice(statuses)
        )
        appointments_to_add.append(apt)

db.bulk_save_objects(appointments_to_add)
db.commit()

print(f"Successfully injected {len(appointments_to_add)} completely new hospital visits across all patients!")
