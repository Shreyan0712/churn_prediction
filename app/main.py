from fastapi import FastAPI
from app.api.predict import router as predict_router
from app.api.reports import router as report_router
from app.db.database import init_db

app = FastAPI(
    title="Customer Churn Prediction API",
    version="1.0"
)

#Enabling CORS for frontend
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Initialize DB
init_db()

# Register routes
app.include_router(predict_router)
app.include_router(report_router)


