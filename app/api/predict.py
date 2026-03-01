from fastapi import APIRouter
from app.schemas.customer import CustomerInput
from app.models.inference import predict_churn

router = APIRouter()

@router.post("/predict")
def predict_customer(customer: CustomerInput):
    #Predict churn for single customer

    features = [
        customer.call_failures,
        customer.complaints,
        customer.subscription_length,
        customer.charge_amount,
        customer.seconds_of_use,
        customer.frequency_of_use,
        customer.frequency_of_sms,
        customer.distinct_called_numbers,
        customer.age_group,
        customer.tariff_plan,
        customer.status,
        customer.age,
        customer.customer_value
    ]

    result = predict_churn(features)
    return result