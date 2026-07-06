from fastapi import APIRouter

from app.schemas.auth_schema import SignupRequest

from app.services.auth_service import hash_password

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/signup")
async def signup(request: SignupRequest):

    hashed = hash_password(
        request.password
    )

    return {

        "full_name": request.full_name,

        "email": request.email,

        "phone": request.phone,

        "role": request.role,

        "hashed_password": hashed

    }