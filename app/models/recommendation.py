def get_recommendation(risk_level: str) -> str:
    #Get retention recommendation based on risk e=level
    #param: risk_level: Low,Medium,High
    #return: Recommended retention action

    if risk_level == "High":
        return "Offer discount, priority support, and retention call"
    elif risk_level == "Medium":
        return "Provide engagement offers and loyalty benefits"
    else:
        return "Regular engagement and customer satisfaction follow-up"