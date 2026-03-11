from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import pandas as pd
import os
from datetime import datetime

app = FastAPI(title="CreditRisk AI - Loan Approval System")

# Load model and encoders
MODEL_DIR = '/Users/Apple/Projects/credit-risk-system/ml'
try:
    model = joblib.load(os.path.join(MODEL_DIR, 'credit_risk_model.pkl'))
    le_emp = joblib.load(os.path.join(MODEL_DIR, 'le_emp.pkl'))
except Exception as e:
    print(f"Error loading model: {e}")
    exit(1)

class LoanApplication(BaseModel):
    applicant_id: str
    age: int
    annual_income: float
    cibil_score: int
    employment_type: str
    existing_emi: float
    loan_amount: float
    loan_tenure_months: int

@app.get("/")
async def root():
    return {"message": "CreditRisk AI API is operational"}

@app.post("/assess-risk")
async def assess_risk(application: LoanApplication):
    try:
        # Preprocessing
        def safe_transform(le, val, default=0):
            try:
                return int(le.transform([val])[0])
            except (ValueError, IndexError):
                return default

        emp_enc = safe_transform(le_emp, application.employment_type)

        input_df = pd.DataFrame([{
            'age': application.age,
            'annual_income': application.annual_income,
            'cibil_score': application.cibil_score,
            'employment_type_encoded': emp_enc,
            'existing_emi': application.existing_emi,
            'loan_amount': application.loan_amount,
            'loan_tenure_months': application.loan_tenure_months
        }])

        # Prediction
        prediction = model.predict(input_df)[0]
        probability = model.predict_proba(input_df)[0][1]

        # Approval Logic
        status = "REJECTED"
        if application.cibil_score < 600:
            reason = "CIBIL score below mandatory threshold."
        elif probability > 0.4:
            reason = "High default risk predicted by AI engine."
        elif application.existing_emi > (application.annual_income / 12 * 0.6):
            reason = "Debt-to-income ratio exceeds safety limits."
        else:
            status = "APPROVED"
            reason = "Applicant meets all credit risk criteria."

        return {
            "applicant_id": application.applicant_id,
            "risk_score": round(float(probability), 4),
            "approval_status": status,
            "decision_reason": reason,
            "timestamp": datetime.now().isoformat()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    # Using port 8006 to avoid conflict with Fraud Guard on 8005
    uvicorn.run(app, host="0.0.0.0", port=8006)
