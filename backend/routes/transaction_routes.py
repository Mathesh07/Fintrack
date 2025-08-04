from fastapi import APIRouter, Depends
from ..schemas.transaction_schema import TransactionCreate
from ..controllers.transaction_controller import add_transaction, get_transactions, delete_transaction
from ..core.auth import get_current_user  # This function extracts the user from JWT

router = APIRouter()

@router.post("/", response_model=dict)
async def create_transaction(
    data: TransactionCreate,
    user: dict = Depends(get_current_user)  # Secures this endpoint
):
    return await add_transaction(data, user["id"])

@router.get("/", response_model=list)
async def fetch_transactions(
    user: dict = Depends(get_current_user)  # Secures this endpoint
):
    return await get_transactions(user["id"])

@router.delete("/{trx_id}", response_model=dict)
async def remove_transaction(
    trx_id: str,
    user: dict = Depends(get_current_user)  # Secures this endpoint
):
    return await delete_transaction(trx_id, user["id"])
