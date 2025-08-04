from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routes import auth_routes
from .routes import transaction_routes 


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to FinTrack API"}

app.include_router(auth_routes.router, prefix="/api/auth")
app.include_router(transaction_routes.router, prefix="/api/transactions")
#Syntax of include_router: