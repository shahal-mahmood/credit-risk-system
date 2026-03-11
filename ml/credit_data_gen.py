import pandas as pd
import numpy as np
import random
import os

def generate_credit_data(num_records=10000, output_path='/Users/Apple/Projects/credit-risk-system/ml/credit_profiles.csv'):
    np.random.seed(42)
    random.seed(42)

    data = {
        'applicant_id': [f'APP_{i:06d}' for i in range(num_records)],
        'age': np.random.randint(21, 60, num_records),
        'annual_income': np.random.uniform(300000, 5000000, num_records).round(0),
        'cibil_score': np.random.randint(300, 900, num_records),
        'employment_type': random.choices(['Salaried', 'Self-Employed', 'Business', 'Freelancer'], k=num_records),
        'existing_emi': np.random.uniform(0, 100000, num_records).round(0),
        'loan_amount': np.random.uniform(50000, 2000000, num_records).round(0),
        'loan_tenure_months': random.choices([12, 24, 36, 48, 60], k=num_records),
        'is_default': [0] * num_records
    }

    df = pd.DataFrame(data)

    # Risk Logic (Simulated)
    # 1. Low CIBIL Score (< 650) increases default risk significantly
    low_cibil = df['cibil_score'] < 650
    df.loc[low_cibil, 'is_default'] = np.random.choice([0, 1], size=len(df[low_cibil]), p=[0.6, 0.4])

    # 2. High Debt-to-Income Ratio (Existing EMI > 50% of monthly income)
    monthly_income = df['annual_income'] / 12
    high_debt = df['existing_emi'] > (monthly_income * 0.5)
    df.loc[high_debt, 'is_default'] = np.random.choice([0, 1], size=len(df[high_debt]), p=[0.7, 0.3])

    # 3. Very Young Applicants with low income
    young_low_inc = (df['age'] < 25) & (df['annual_income'] < 500000)
    df.loc[young_low_inc, 'is_default'] = np.random.choice([0, 1], size=len(df[young_low_inc]), p=[0.8, 0.2])

    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    df.to_csv(output_path, index=False)
    
    print(f"Generated {num_records} credit profiles and saved to {output_path}")
    print(f"Default Rate: {df['is_default'].mean():.2%}")

if __name__ == "__main__":
    generate_credit_data()
