import pandas as pd
from fastapi import APIRouter, UploadFile, File

from app.models.inference import predict_churn
from app.db.crud import save_prediction

router = APIRouter()

@router.post("/batch-predict")
def batch_predict(file: UploadFile = File(...)):
    df = pd.read_csv(file.file)

    results = []

    for _, row in df.iterrows():
        features = row.values.tolist()  
        result = predict_churn(features)

        save_prediction(result)
        results.append(result)

    return {
        "message": "Batch prediction completed",
        "total_records": len(results),
        "results": results
    }


#CSV Report Generation

from fastapi.responses import FileResponse
from app.db.crud import fetch_all_predictions

@router.get("/report")
def generate_report():
    rows = fetch_all_predictions()

    df = pd.DataFrame(rows, columns = [
        "id", "churn", "probablity", "risk", "recommendation", "created_at"
    ])

    report_path = "churn_report.csv"
    df.to_csv(report_path, index = False)

    return FileResponse(
        report_path,
        media_type="text/csv",
        filename="churn_report.csv"
    )