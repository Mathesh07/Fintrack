from pydantic import BaseModel, Field
from typing import Literal
from datetime import datetime

class TransactionCreate(BaseModel):
    amount: float
    type: Literal["income", "expense"]
    category: str
    description: str = ""
    date: datetime

class Transaction(TransactionCreate):
    id: str
    user_id: str
