from datetime import datetime, timedelta, timezone

from fastapi import APIRouter, HTTPException
from jose import jwt
from pydantic import BaseModel


router = APIRouter(
    prefix="/api/auth",
    tags=["Authentication"]
)


# =====================================================
# JWT CONFIGURATION
# =====================================================

SECRET_KEY = "geovista-demo-secret-key-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60


# =====================================================
# SEPARATE DEMO USERS
# =====================================================

PUBLIC_USERNAME = "public"
PUBLIC_PASSWORD = "public123"

OFFICER_USERNAME = "officer"
OFFICER_PASSWORD = "officer123"


# =====================================================
# REQUEST / RESPONSE MODELS
# =====================================================

class LoginRequest(BaseModel):
    username: str
    password: str
    portal: str


class TokenResponse(BaseModel):
    success: bool
    message: str
    access_token: str
    token_type: str
    username: str
    role: str
    portal: str


# =====================================================
# CREATE JWT TOKEN
# =====================================================

def create_access_token(
    username: str,
    role: str,
    portal: str
):
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=ACCESS_TOKEN_EXPIRE_MINUTES
    )

    payload = {
        "sub": username,
        "role": role,
        "portal": portal,
        "exp": expire,
    }

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM,
    )


# =====================================================
# LOGIN
# =====================================================

@router.post(
    "/login",
    response_model=TokenResponse
)
def login(credentials: LoginRequest):

    portal = credentials.portal.lower().strip()

    # -------------------------------------------------
    # PUBLIC PORTAL
    # -------------------------------------------------

    if portal == "public":

        if (
            credentials.username != PUBLIC_USERNAME
            or credentials.password != PUBLIC_PASSWORD
        ):
            raise HTTPException(
                status_code=401,
                detail="Invalid public user credentials",
            )

        access_token = create_access_token(
            username=credentials.username,
            role="public",
            portal="public",
        )

        return {
            "success": True,
            "message": "Public login successful",
            "access_token": access_token,
            "token_type": "bearer",
            "username": credentials.username,
            "role": "public",
            "portal": "public",
        }

    # -------------------------------------------------
    # OFFICER PORTAL
    # -------------------------------------------------

    if portal == "officer":

        if (
            credentials.username != OFFICER_USERNAME
            or credentials.password != OFFICER_PASSWORD
        ):
            raise HTTPException(
                status_code=401,
                detail="Invalid officer credentials",
            )

        access_token = create_access_token(
            username=credentials.username,
            role="officer",
            portal="officer",
        )

        return {
            "success": True,
            "message": "Officer login successful",
            "access_token": access_token,
            "token_type": "bearer",
            "username": credentials.username,
            "role": "officer",
            "portal": "officer",
        }

    # -------------------------------------------------
    # INVALID PORTAL
    # -------------------------------------------------

    raise HTTPException(
        status_code=400,
        detail="Invalid portal. Use 'public' or 'officer'.",
    )


# =====================================================
# LOGOUT
# =====================================================

@router.post("/logout")
def logout():

    return {
        "success": True,
        "message": "Logout successful",
    }