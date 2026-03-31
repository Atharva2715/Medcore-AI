import sys

with open('main.py', 'r', encoding='utf-8') as f:
    content = f.read()

# Remove the __main__ block
main_block = 'if __name__ == "__main__":\n    import uvicorn\n    uvicorn.run(app, host="0.0.0.0", port=8000)'
main_block_crlf = main_block.replace('\n', '\r\n')

content = content.replace(main_block, "")
content = content.replace(main_block_crlf, "")

# Append new endpoints
new_code = '''
@app.get("/api/v1/patients/{patient_id}/prescriptions")
def get_patient_prescriptions(patient_id: int, db: Session = Depends(get_db)):
    prescriptions = db.query(Prescription).filter(Prescription.patient_id == patient_id).all()
    results = []
    for pr in prescriptions:
        items = db.query(PrescriptionItem).filter(PrescriptionItem.prescription_id == pr.id).all()
        for item in items:
            drug = db.query(Drug).filter(Drug.id == item.drug_id).first()
            if drug:
                results.append({
                    "name": drug.name,
                    "details": f"{item.dosage} • {item.duration_days} Days",
                    "status": pr.status,
                    "color": "green" if pr.status == "Active" else "red"
                })
    return results

class ChatMessage(BaseModel):
    message: str

@app.post("/api/v1/chat")
def simulate_chat(req: ChatMessage):
    msg = req.message.lower()
    
    if "interaction" in msg or "nsaid" in msg:
        bot_response = "I have checked for interactions. If the patient is on Lisinopril, ensure no NSAIDs are concurrently prescribed to avoid acute renal failure."
    elif "note" in msg or "upload" in msg:
        bot_response = "You can upload notes directly via the 'Clinical Notes Upload' tab. I can process text, PDF, and audio dictations using the Whisper model."
    elif "patient" in msg:
        bot_response = "You can view patient history in the Patient Management System. If a patient is flagged for 'High Risk', they have recent ADR predictions."
    elif "hello" in msg or "hi" in msg:
        bot_response = "Hello! I am your MedCore AI assistant. How can I assist you with patient records or pharmacological data today?"
    else:
        bot_response = f"I've processed your query. My NLP models have logged this. Do you need me to cross-reference this with recent patient charts?"
        
    return {"reply": bot_response}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
'''

with open('main.py', 'w', encoding='utf-8') as f:
    f.write(content.strip() + '\n\n' + new_code)
