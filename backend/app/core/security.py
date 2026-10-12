from datetime import datetime, timedelta, timezone

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from jose import JWTError, jwt


# =====================================================
# JWT CONFIGURATION
# =====================================================

SECRET_KEY = "geovista-demo-secret-key-change-in-production"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

security = HTTPBearer()


# =====================================================
# CREATE ACCESS TOKEN
# =====================================================

def create_access_token(
    username: str,
    role: str,
    portal: str,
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
# VERIFY TOKEN
# =====================================================

def verify_token(
    credentials: HTTPAuthorizationCredentials = Depends(
        security
    )
):
    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM],
        )

        username = payload.get("sub")
        role = payload.get("role")
        portal = payload.get("portal")

        # ---------------------------------------------
        # BASIC TOKEN VALIDATION
        # ---------------------------------------------

        if not username:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid authentication token",
            )

        if role not in {"public", "officer"}:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid user role",
            )

        if portal not in {"public", "officer"}:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid portal",
            )

        # ---------------------------------------------
        # ROLE / PORTAL CONSISTENCY
        # ---------------------------------------------

        if role != portal:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid role and portal combination",
            )

        # ---------------------------------------------
        # RETURN AUTHENTICATED USER
        # ---------------------------------------------

        return {
            "username": username,
            "role": role,
            "portal": portal,
        }

    except JWTError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired authentication token",
        )