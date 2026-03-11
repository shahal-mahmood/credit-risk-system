import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report
import joblib
import os

def train_risk_model(data_path='/Users/Apple/Projects/credit-risk-system/ml/credit_profiles.csv', model_dir='/Users/Apple/Projects/credit-risk-system/ml'):
    if not os.path.exists(data_path):
        print(f"Error: {data_path} not found.")
        return

    df = pd.read_csv(data_path)
    
    # Preprocessing
    le_emp = LabelEncoder()
    df['employment_type_encoded'] = le_emp.fit_transform(df['employment_type'])
    
    # Feature Selection
    features = ['age', 'annual_income', 'cibil_score', 'employment_type_encoded', 'existing_emi', 'loan_amount', 'loan_tenure_months']
    X = df[features]
    y = df['is_default']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
    
    # Model Training
    model = RandomForestClassifier(n_estimators=100, random_state=42, class_weight='balanced')
    model.fit(X_train, y_train)
    
    # Evaluation
    preds = model.predict(X_test)
    print("Credit Risk Model - Classification Report:")
    print(classification_report(y_test, preds))
    
    # Save Model
    os.makedirs(model_dir, exist_ok=True)
    joblib.dump(model, os.path.join(model_dir, 'credit_risk_model.pkl'))
    joblib.dump(le_emp, os.path.join(model_dir, 'le_emp.pkl'))
    
    print(f"Model and encoders saved to {model_dir}")

if __name__ == "__main__":
    train_risk_model()
