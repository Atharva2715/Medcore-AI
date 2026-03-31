import pandas as pd
import random
import os

def generate_patient_notes(num_samples=100):
    """
    Generates synthetic clinical notes for testing the ADR detection pipeline.
    Includes both notes with adverse drug reactions and normal ones.
    """
    drugs = ["Lisinopril", "Metformin", "Aspirin", "Ibuprofen", "Amoxicillin", "Atorvastatin", "Omeprazole", "Sertraline"]
    adverse_events = ["severe nausea", "dizziness", "hives", "shortness of breath", "muscle pain", "headache", "stomach bleeding", "rash"]
    normal_symptoms = ["improving", "doing well", "no new complaints", "stable condition", "mild fatigue", "sleeping better"]
    
    notes = []
    labels = []
    
    for _ in range(num_samples):
        drug = random.choice(drugs)
        is_adr = random.random() > 0.5
        
        if is_adr:
            event = random.choice(adverse_events)
            templates = [
                f"Patient started on {drug} last week. Today they reported experiencing {event}, which is concerning. Discontinuing medication.",
                f"Seen in clinic today. The {drug} seems to be causing {event}. Will switch to alternative therapy.",
                f"Patient complains of {event} after taking {drug} for 3 days. Probable adverse reaction observed.",
                f"Noted {event} shortly after {drug} administration. Placed on safety watch."
            ]
            notes.append(random.choice(templates))
            labels.append(1)  # 1 indicating presence of ADR
        else:
            symptom = random.choice(normal_symptoms)
            templates = [
                f"Patient continues on {drug}. They are {symptom} at this time.",
                f"Refill provided for {drug}. Patient reports {symptom} with no side effects.",
                f"Routine follow up. Patient taking {drug} daily, {symptom}.",
                f"Vitals stable. {drug} is well tolerated, patient is {symptom}."
            ]
            notes.append(random.choice(templates))
            labels.append(0)  # 0 indicating no ADR
            
    df = pd.DataFrame({"note": notes, "has_adr": labels})
    return df

if __name__ == "__main__":
    print("Generating synthetic patient notes for ADR detection...")
    output_dir = "data"
    os.makedirs(output_dir, exist_ok=True)
    df = generate_patient_notes(200)
    output_path = os.path.join(output_dir, "synthetic_clinical_notes.csv")
    df.to_csv(output_path, index=False)
    print(f"Generated {len(df)} notes and saved to {output_path}")
    print("Sample generated notes:")
    print(df.head())
