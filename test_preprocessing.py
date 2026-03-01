from app.utils.preprocessing import (
    load_dataset,
    preprocess_dataframe,
    split_features_target
)

# Step 1: Load dataset
df = load_dataset("data/churn.csv")
print("Dataset loaded successfully")

# Step 2: Preprocess dataset
df_clean = preprocess_dataframe(df)
print("Preprocessing successful")

# Step 3: Split features and target
X, y = split_features_target(df_clean)

print("\nFeatures shape:", X.shape)
print("Target shape:", y.shape)

print("\nFirst 5 rows of features:")
print(X.head())

print("\nTarget value counts:")
print(y.value_counts())
