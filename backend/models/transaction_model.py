def transaction_helper(transaction) -> dict:
    return {
        "_id": str(transaction["_id"]),
        "user_id": str(transaction["user_id"]),
        "amount": transaction["amount"],
        "type": transaction["type"],
        "category": transaction["category"],
        "description": transaction["description"],
        "date": transaction["date"],
    }
