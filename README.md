# CreditRisk AI | Indian Fintech Loan Approval System

A professional, real-time credit risk assessment and loan approval system designed for the Indian fintech ecosystem (e.g., Slice, PhonePe, Cred).

## Features
- **AI Risk Engine**: Automated credit scoring using a Random Forest model trained on Indian financial profiles.
- **CIBIL Integration Simulation**: Evaluates loan eligibility based on CIBIL scores, debt-to-income ratios, and employment stability.
- **Enterprise Dashboard**: A premium React-based interface for monitoring live loan applications and risk metrics.
- **Automated Decisions**: Real-time "Approved" or "Rejected" decisions with granular reasoning.

## Technology Stack
- **Backend**: FastAPI (Python)
- **Machine Learning**: Scikit-Learn, Pandas, Joblib
- **Frontend**: React, Tailwind CSS, Framer Motion, Lucide Icons

## Getting Started

### 1. Backend Setup
```bash
cd backend
pip install fastapi uvicorn pydantic pandas scikit-learn joblib
python3 api.py
```
*The API runs on port 8006.*

### 2. ML Training (Optional)
```bash
cd ml
python3 credit_data_gen.py  # Create synthetic dataset
python3 train_risk_model.py # Train the AI model
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*The dashboard runs on port 3001 (proxies to 8006).*

## Project Architecture
- `backend/`: FastAPI risk engine and loan approval logic.
- `ml/`: Model training scripts, synthetic data generators, and saved models.
- `frontend/`: React source code for the "Loan Officer" dashboard.
