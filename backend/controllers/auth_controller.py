from fastapi import HTTPException
from ..core.database import user_collection
from ..models.user_model import user_helper
from ..core.security import hash_password, verify_password, create_access_token
from bson import ObjectId

from ..core.security import create_access_token

async def signup_user(data):
    existing = await user_collection.find_one({"email": data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    hashed = hash_password(data.password)
    new_user = {"name": data.name, "email": data.email, "password": hashed}
    result = await user_collection.insert_one(new_user)

    token = create_access_token({"sub": str(result.inserted_id)})
    return {"access_token": token, "token_type": "bearer"}


async def login_user(data):
    found = await user_collection.find_one({"email": data.email})
    if not found or not verify_password(data.password, found["password"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": str(found["_id"])})
    return {"access_token": token, "token_type": "bearer"}
