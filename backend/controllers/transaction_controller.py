from fastapi import HTTPException
from bson import ObjectId
from ..core.database import transaction_collection
from ..models.transaction_model import transaction_helper

async def add_transaction(data, user_id):
    print(data)
    transaction = data.dict()
    transaction["user_id"] = ObjectId(user_id)
    result = await transaction_collection.insert_one(transaction)
    new_trx = await transaction_collection.find_one({"_id": result.inserted_id})
    return transaction_helper(new_trx)

async def get_transactions(user_id):
    transactions = []
    async for trx in transaction_collection.find({"user_id": ObjectId(user_id)}):
        transactions.append(transaction_helper(trx))
    return transactions

async def delete_transaction(trx_id, user_id):
    result = await transaction_collection.delete_one({
        "_id": ObjectId(trx_id),
        "user_id": ObjectId(user_id)
    })
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Transaction not found")
    return {"msg": "Transaction deleted"}
