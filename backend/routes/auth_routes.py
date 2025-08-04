from fastapi import APIRouter
from ..schemas.user_schema import UserSignup, UserLogin, Token
from ..controllers.auth_controller import signup_user, login_user

router = APIRouter()

@router.post("/signup", response_model=dict)
async def signup(user: UserSignup):
    print(f"Received signup request for user: {user.name}")
    return await signup_user(user)

@router.post("/login", response_model=Token)
async def login(user: UserLogin):
    return await login_user(user)
