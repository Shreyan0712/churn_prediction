from app.db.database import get_connection

def save_prediction(result: dict):
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("""
    INSERT INTO predictions (churn, probability, risk, recommendation)
    VALUES (?, ?, ?, ?)
    """, (
        result["churn"],
        result["probability"],
        result["risk"],
        result["recommendation"]
    ))

    conn.commit()
    conn.close()

def fetch_all_predictions():
    conn = get_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM predictions")
    rows = cursor.fetchall()

    conn.close()
    return rows
