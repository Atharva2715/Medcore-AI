# AI for Early Detection of Adverse Drug Reactions (ADR) from Patient Notes

## Problem Statement 
Many life-threatening drug side effects are identified too late because patient notes and feedback are frequently siloed or manually reviewed at a slow pace. This project prototypes an NLP solution to scan clinical notes and flag potential adverse drug reactions (ADRs) early.

## Solution Architecture
1. **Named Entity Recognition (NER)**: A pre-trained Clinical BERT model extracts instances of medications (Drugs) and medical conditions (Signs, Symptoms, or Adverse Events).
2. **Relation Extraction**: Identifies the linkage between an prescribed drug and a reported medical condition within the text, flagging it as an ADR using a co-occurrence based approach. 
3. **Automated Pipeline**: End-to-end evaluation script capable of processing numerous clinical records and pinpointing actionable flags.

## Technologies Used
- **Python**: Core scripting
- **HuggingFace Transformers**: Loading and executing the `d4data/biomedical-ner-all` (Biomedical Clinical BERT) model
- **PyTorch**: Deep Learning backend for NLP 
- **Pandas**: Structured dataset management
- **Scikit-learn**: Analytical evaluation (precision/recall metric framework)

## Project Structure
- `data_generator.py`: Generates a synthetic dataset of realistic clinical patient notes indicating either stable outcomes or negative side effects.
- `adr_pipeline.py`: Main NLP inference script using a Hugging Face `pipeline` for token classification (NER) and subsequent relation extraction. 
- `requirements.txt`: Python package dependencies.

## Setup and Quick Start
1. **Create Virtual Environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```
2. **Install Depenencies**:
   ```bash
   pip install -r requirements.txt
   ```
3. **Generate Note Data**:
   ```bash
   python data_generator.py
   ```
4. **Run the Inference Pipeline**:
   ```bash
   python adr_pipeline.py
   ```

## Resume Value
This project highlights proficiency in **Clinical NLP**, handling domain-specific texts, deploying machine learning models via Hugging Face, constructing inference pipelines, and engineering solutions for **Patient Safety** through computational linguistics.
