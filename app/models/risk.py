def classify_risk(churn_probablity: float) -> str:
    #Classifying customer churn risk based on probablity
    #param: churn_probablity
    #return: Risk level as string

    if churn_probablity < 0.3:
        return "Low"
    elif churn_probablity < 0.6:
        return "Medium"
    else:
        return "High"