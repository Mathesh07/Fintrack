from motor.motor_asyncio import AsyncIOMotorClient
from .config import MONGO_URL

client = AsyncIOMotorClient(MONGO_URL)
db = client.fintrack
user_collection = db.users
transaction_collection = db["transactions"]
