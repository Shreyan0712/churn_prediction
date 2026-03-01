import pandas as pd

REQUIRED_COLUMNS = [
    "call_failures",
    "complaints",
    "subscription_length",
    "charge_amount",
    "churn"   
]

def load_dataset(csv_path: str) -> pd.DataFrame:
    # Loading churn dataset from csv file
    
    try:
        df = pd.read_csv(csv_path)
        return df
    except Exception as e :
        raise RuntimeError(f"Error loading dataset: {e}")

def standardize_columns(df: pd.DataFrame) -> pd.DataFrame:
    #Standardizing column names to  match CSV Data

    df = df.copy()

    df.columns = (
        df.columns
        .str.strip()
        .str.lower()
        .str.replace(r"\s+", "_", regex = True)
    )
    df.rename(columns={
        "call_failure": "call_failures",
        "complains": "complaints",
        "subscription_length": "subscription_length",
        "charge_amount": "charge_amount",
        "churn": "churn"
    }, inplace=True)

    return df


def validate_columns(df: pd.DataFrame) -> None:
    #Checking if required columns are present in the dataset

    missing = [col for  col in REQUIRED_COLUMNS if col not in df.columns]
    if missing: 
        raise ValueError(f"Missing required columns: {missing}")


def preprocess_dataframe(df: pd.DataFrame) -> pd.DataFrame:
    #Clean dataset, validate schema, Handle missing values

    #Standardize data frame
    df = standardize_columns(df)

    validate_columns(df)

    #dropping duplicate rows
    df = df.drop_duplicates()

    #Handling missing values
    for col in df.columns:
        if df[col].dtype in ["int64", "float64"]:
            df[col] = df[col].fillna(df[col].median())
        else:
            df[col] = df[col].fillna(df[col].mode()[0])

    return df

def split_features_target(df: pd.DataFrame):
    #Splitting dataset in to features (X) and target (Y)

    X = df.drop("churn", axis = 1)
    y = df["churn"]
    
    return X, y
