# 📉 Churn Prediction

A full-stack customer churn prediction system with a **Python/FastAPI ML backend** and a **TypeScript frontend** dashboard. The system trains a scikit-learn model on customer data, serves predictions via a REST API, and stores results in a local SQLite database.

---

## 🗂️ Project Structure

```
churn_prediction/
├── app/                    # FastAPI backend
│   └── utils/
│       └── preprocessing.py    # Dataset loading, cleaning, feature/target splitting
├── data/                   # Raw data (churn.csv)
├── frontend/               # TypeScript UI dashboard
├── model/                  # Trained ML model artifacts (joblib)
├── test_data/
│   └── batch_test/         # Sample data for batch prediction testing
├── churn.db                # SQLite database for storing prediction results
├── churn_report.csv        # Exported prediction report
├── test_preprocessing.py   # Script to verify preprocessing pipeline
├── requirements.txt        # Python dependencies
└── .env                    # Environment variables (not committed)
```

---

## ⚙️ Tech Stack

| Layer | Technology |
|---|---|
| ML / Backend | Python, FastAPI, scikit-learn, pandas, numpy, joblib |
| API Server | Uvicorn |
| Database | SQLite (`churn.db`) |
| Frontend | TypeScript (93% of codebase) |
| Validation | Pydantic |

---

## 🚀 Getting Started

### Prerequisites
- Python 3.9+
- Node.js (for the frontend)

### 1. Clone the repo

```bash
git clone https://github.com/Shreyan0712/churn_prediction.git
cd churn_prediction
```

### 2. Set up the Python backend

```bash
pip install -r requirements.txt
```

### 3. Configure environment variables

Create a `.env` file in the root directory and add any required config (e.g. database path, API settings).

### 4. Run the FastAPI server

```bash
uvicorn app.main:app --reload
```

The API will be available at `http://localhost:8000`.

### 5. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

---

## 🔬 Preprocessing Pipeline

The preprocessing utilities in `app/utils/preprocessing.py` expose three functions:

```python
from app.utils.preprocessing import load_dataset, preprocess_dataframe, split_features_target

df = load_dataset("data/churn.csv")       # Load raw CSV
df_clean = preprocess_dataframe(df)        # Clean and encode features
X, y = split_features_target(df_clean)    # Separate features from churn label
```

You can verify the pipeline runs correctly:

```bash
python test_preprocessing.py
```

---

## 🤖 Model

The model is a **Decision Tree Classifier** (scikit-learn) with `max_depth=5` and `random_state=42`, trained on an 80/20 stratified train-test split.

**Training script:** `model/train.py`

```bash
python model/train.py
```

The trained model is saved as `model/decision_tree.pkl` via `joblib`. The FastAPI backend loads this artifact at startup and exposes prediction endpoints. Both single-record and batch prediction (via `test_data/batch_test/`) are supported.

Training prints:
- Overall accuracy score
- Full classification report (precision, recall, F1 per class)

---

## 📊 Output

Prediction results are stored in:
- **`churn.db`** — SQLite database for querying results programmatically
- **`churn_report.csv`** — flat CSV export for reporting or further analysis

---

## 👤 Author

**Shreyan Dhar** — [github.com/Shreyan0712](https://github.com/Shreyan0712)

---

## 📜 License

This project is currently unlicensed. Contact the author for usage permissions.
