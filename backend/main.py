import os
import joblib
import pandas as pd

os.environ["OPENBLAS_NUM_THREADS"] = "1"
os.environ["OMP_NUM_THREADS"] = "1"
os.environ["MKL_NUM_THREADS"] = "1"
os.environ["NUMEXPR_NUM_THREADS"] = "1"
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from sqlalchemy.orm import Session
from fastapi import Depends, HTTPException
from database import get_db
from db_models import TransactionDB
from sqlalchemy import func

app = FastAPI(
    title="FraudShield API",
    description="Credit card Fraud Detection System",
    version="1.0.0",
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "models", "fraud_detection_model.pkl")

SCALER_PATH = os.path.join(BASE_DIR, "models", "fraud_scaler.pkl")


model = joblib.load(MODEL_PATH)
scaler = joblib.load(SCALER_PATH)

FEATURES = ["Time", *[f"V{i}" for i in range(1, 29)], "Amount"]


class Transaction(BaseModel):
    Time: float = Field(ge=0)
    V1: float
    V2: float
    V3: float
    V4: float
    V5: float
    V6: float
    V7: float
    V8: float
    V9: float
    V10: float
    V11: float
    V12: float
    V13: float
    V14: float
    V15: float
    V16: float
    V17: float
    V18: float
    V19: float
    V20: float
    V21: float
    V22: float
    V23: float
    V24: float
    V25: float
    V26: float
    V27: float
    V28: float
    Amount: float = Field(ge=0)


@app.get("/")
def home():
    return {"message": "Welcome to FraudShield API", "status": "Running"}


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "scaler_loaded": scaler is not None,
    }


@app.post("/predict")
async def predict(transaction: Transaction, db: Session = Depends(get_db)):
    try:
        transaction_data = transaction.model_dump()
        input_data = pd.DataFrame([transaction_data], columns=FEATURES)
        input_data[["Amount", "Time"]] = scaler.transform(
            input_data[["Amount", "Time"]]
        )
        probability = float(model.predict_proba(input_data)[0][1])

        prediction = int(probability >= 0.5)

        if probability < 0.3:
            risk_level = "Low"
        elif probability < 0.70:
            risk_level = "Medium"
        else:
            risk_level = "High"
        new_transaction = TransactionDB(
            transaction_time=transaction_data["Time"],
            amount=transaction_data["Amount"],
            **{f"V{i}": transaction_data[f"V{i}"] for i in range(1, 29)},
            prediction=prediction,
            fraud_probability=probability * 100,
            risk_level=risk_level,
        )
        db.add(new_transaction)
        db.commit()
        db.refresh(new_transaction)

        return {
            "id": new_transaction.id,
            "prediction": prediction,
            "transaction_status": ("Fraudulent" if prediction == 1 else "Legitimate"),
            "fraud_probability": round(probability * 100, 2),
            "risk_level": risk_level,
            "message": "Transaction analyzed and saved successfully",
        }
    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/model-info")
def model_info():
    return {
        "model_name": type(model).__name__,
        "features": len(FEATURES),
        "algorithm": "Credit Card Fraud Detection",
    }


@app.get("/transactions")
async def get_transactions(db: Session = Depends(get_db)):
    try:
        transactions = (
            db.query(TransactionDB)
            .order_by(TransactionDB.created_at.desc())
            .limit(100)
            .all()
        )
        return [
            {
                "id": transaction.id,
                "transaction_time": transaction.transaction_time,
                "amount": transaction.amount,
                "prediction": transaction.prediction,
                "transaction_status": (
                    "Fraudulent" if transaction.prediction == 1 else "Legitimate"
                ),
                "fraud_probability": transaction.fraud_probability,
                "risk_level": transaction.risk_level,
                "created_at": (
                    transaction.created_at.isoformat()
                    if transaction.created_at
                    else None
                ),
            }
            for transaction in transactions
        ]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/dashboard-stats")
async def dashboard_stats(db: Session = Depends(get_db)):
    try:
        total = db.query(func.count(TransactionDB.id)).scalar() or 0

        fraud = (
            db.query(func.count(TransactionDB.id))
            .filter(TransactionDB.prediction == 1)
            .scalar()
            or 0
        )
        legitimate = total - fraud
        fraud_rate = (fraud / total * 100) if total else 0

        return {
            "total_transactions": total,
            "legitimate_transactions": legitimate,
            "fraud_transactions": fraud,
            "fraud_rate": round(fraud_rate, 2),
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
