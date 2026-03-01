print(">>> train.py FILE EXECUTED <<<")

import os
from joblib import dump
from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report

from app.utils.preprocessing import (
    load_dataset,
    preprocess_dataframe,
    split_features_target
)

DATASET_PATH = "data/churn.csv"
MODEL_PATH = "model/decision_tree.pkl"


def train_decision_tree():
    # Load and preprocess dataset
    df = load_dataset(DATASET_PATH)
    df = preprocess_dataframe(df)

    # Split features and target
    X, y = split_features_target(df)

    # Train-test split
    X_train, X_test, y_train, y_test = train_test_split(
        X, y,
        test_size=0.2,
        random_state=42,
        stratify=y
    )

    # Initialize Decision Tree
    model = DecisionTreeClassifier(
        max_depth=5,
        random_state=42
    )

    # Train model
    model.fit(X_train, y_train)

    # Evaluate model
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)

    print("\nModel trained successfully!")
    print(f"Accuracy: {accuracy:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred))

    # Save model
    os.makedirs("model", exist_ok=True)
    dump(model, MODEL_PATH)

    print(f"\nModel saved at: {MODEL_PATH}")

    return accuracy


print("DEBUG __name__ =", repr(__name__))

if __name__ == "__main__":
    print(">>> __main__ BLOCK EXECUTED <<<")
    train_decision_tree()
