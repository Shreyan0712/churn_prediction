from joblib import load
import numpy as np

from app.models.risk import classify_risk
from app.models.recommendation import get_recommendation

MODEL_PATH = "model/decision_tree.pkl"

#Load model once
model = load(MODEL_PATH)

def predict_churn(features: list):
    features_array = np.array(features).reshape(1, -1)

    # Predict class (extract scalar)
    churn_prediction = model.predict(features_array)[0]

    # Predict probability (extract scalar)
    churn_probability = model.predict_proba(features_array)[0][1]

    risk = classify_risk(churn_probability)
    recommendation = get_recommendation(risk)

    return {
        "churn": int(churn_prediction),
        "probability": round(float(churn_probability), 4),
        "risk": risk,
        "recommendation": recommendation
    }
