from pydantic import BaseModel

class CustomerInput(BaseModel):
    call_failures: int
    complaints: int
    subscription_length: int
    charge_amount: float
    seconds_of_use: int
    frequency_of_use: int
    frequency_of_sms: int
    distinct_called_numbers: int
    age_group: int
    tariff_plan: int
    status: int
    age: int
    customer_value: float