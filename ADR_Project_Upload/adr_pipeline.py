import pandas as pd
import warnings
import os
os.environ["HF_HOME"] = "./hf_cache"
warnings.filterwarnings('ignore')

try:
    from transformers import pipeline, AutoTokenizer, AutoModelForTokenClassification
    TRANSFORMERS_AVAILABLE = True
except ImportError:
    TRANSFORMERS_AVAILABLE = False
    print("WARNING: 'transformers' library not found. Please run 'pip install -r requirements.txt'")


class ADRDetector:
    def __init__(self, model_name="d4data/biomedical-ner-all"):
        """
        Initializes the ADR Detector using a pretrained Clinical-BERT-based NER model.
        The 'd4data/biomedical-ner-all' model extracts conditions, drugs, and symptoms.
        """
        self.model_name = model_name
        self.nlp = None
        
        if TRANSFORMERS_AVAILABLE:
            print(f"Loading NER model '{self.model_name}'... (this may take a moment)")
            try:
                self.tokenizer = AutoTokenizer.from_pretrained(self.model_name)
                self.model = AutoModelForTokenClassification.from_pretrained(self.model_name)
                self.nlp = pipeline("ner", model=self.model, tokenizer=self.tokenizer, aggregation_strategy="simple")
                print("Model loaded successfully.")
            except Exception as e:
                print(f"Error loading model: {e}")
                self.nlp = None

    def analyze_note(self, note):
        """
        Analyzes a single patient note for drugs and potential adverse events (symptoms/diseases).
        Uses a basic co-occurrence approach for relation extraction.
        """
        entities = {"drugs": set(), "symptoms": set()}
        
        if self.nlp is None:
            # Fallback mock extraction logic if models fail to load
            mock_drugs = ["Lisinopril", "Metformin", "Aspirin", "Ibuprofen", "Amoxicillin", "Atorvastatin"]
            mock_symptoms = ["severe nausea", "dizziness", "hives", "shortness of breath", "muscle pain", "headache", "stomach bleeding"]
            for d in mock_drugs:
                if d.lower() in note.lower(): entities["drugs"].add(d)
            for s in mock_symptoms:
                if s.lower() in note.lower(): entities["symptoms"].add(s)
            
            # Simulated relation
            adr_flagged = len(entities["drugs"]) > 0 and len(entities["symptoms"]) > 0
            return {
                "entities": entities,
                "adr_flagged": adr_flagged,
                "confidence": 0.85 if adr_flagged else 0.99
            }
        
        # Actual Inference
        extracted = self.nlp(note)
        
        for entity in extracted:
            label = entity['entity_group']
            text = entity['word']
            
            # Map NER labels to our categories
            # d4data/biomedical-ner-all output tags include 'Medication', 'Sign_symptom', 'Disease_disorder'
            if label in ['Medication', 'Drug']:
                entities["drugs"].add(text)
            elif label in ['Sign_symptom', 'Disease_disorder', 'Adverse_event']:
                entities["symptoms"].add(text)
                
        # Basic Relation Extraction: Co-occurrence of a Drug and a Symptom in the same note
        adr_flagged = len(entities["drugs"]) > 0 and len(entities["symptoms"]) > 0
        
        # Optional: Add distance-based heuristics (e.g. if symptom is within X words of a drug)
        
        return {
            "entities": {k: list(v) for k, v in entities.items()},
            "adr_flagged": adr_flagged
        }

def run_pipeline(csv_path="data/synthetic_clinical_notes.csv"):
    detector = ADRDetector()
    try:
        df = pd.read_csv(csv_path)
    except FileNotFoundError:
        print(f"File not found: {csv_path}. Run data_generator.py first.")
        return
        
    print(f"\nEvaluating pipeline on {len(df)} patient notes...")
    
    flagged_count = 0
    true_adrs = df['has_adr'].sum()
    true_positives = 0
    false_positives = 0
    false_negatives = 0
    printed_alerts = 0
    
    for idx, row in df.iterrows():
        note = row['note']
        results = detector.analyze_note(note)
        
        is_flagged = results["adr_flagged"]
        is_true_adr = row['has_adr'] == 1
        
        if is_flagged:
            flagged_count += 1
            if is_true_adr:
                true_positives += 1
            else:
                false_positives += 1
        else:
            if is_true_adr:
                false_negatives += 1
                
        if is_flagged and printed_alerts < 3: # Print only first few examples
            print(f"\n[ALERT] Potential ADR Detected in Note #{idx+1}")
            print(f"Note: '{note}'")
            print(f"Extracted Entities: {results['entities']}")
            printed_alerts += 1
                
    precision = true_positives / (true_positives + false_positives) if (true_positives + false_positives) > 0 else 0
    recall = true_positives / (true_positives + false_negatives) if (true_positives + false_negatives) > 0 else 0
    f1 = 2 * (precision * recall) / (precision + recall) if (precision + recall) > 0 else 0
    
    print(f"\n--- Evaluation Summary ---")
    print(f"Total Notes Analyzed: {len(df)}")
    print(f"Notes with true ADRs: {true_adrs}")
    print(f"Notes flagged by model: {flagged_count}")
    print(f"\n--- Metrics ---")
    print(f"Precision: {precision:.2f}")
    print(f"Recall:    {recall:.2f}")
    print(f"F1 Score:  {f1:.2f}")
    print(f"\nNote: In a true clinical setting, flagged notes would be pushed to a human reviewer.")

if __name__ == "__main__":
    run_pipeline()
