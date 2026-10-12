from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.security import verify_token

from app.api import (
    parcels,
    buildings,
    properties,
    reviews,
    reports,
    lidar,
    ai,
    search,
    simulation,
    audit,
    infrastructures,
    auth,
)


# =====================================================
# APPLICATION
# =====================================================

app = FastAPI(
    title=settings.PROJECT_NAME,
    description=(
        f"Official Backend API for {settings.PROJECT_NAME} "
        f"({settings.PROBLEM_STATEMENT_ID})."
    ),
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
    openapi_url="/openapi.json",
)


# =====================================================
# CORS
# =====================================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================================
# PROTECTED ROUTERS
# =====================================================

PROTECTED_ROUTERS = [
    parcels.router,
    buildings.router,
    properties.router,
    infrastructures.router,
    reviews.router,
    reports.router,
    lidar.router,
    ai.router,
    search.router,
    simulation.router,
    audit.router,
]


# =====================================================
# REGISTER PROTECTED ROUTERS
# =====================================================

for router in PROTECTED_ROUTERS:
    app.include_router(
        router,
        dependencies=[
            Depends(verify_token)
        ],
    )


# =====================================================
# PUBLIC AUTH ROUTES
# =====================================================

app.include_router(
    auth.router
)


# =====================================================
# HEALTH CHECK
# =====================================================

@app.get(
    "/health",
    tags=["System"]
)
def health_check():

    return {
        "status": "HEALTHY",
        "project": settings.PROJECT_NAME,
        "problem_statement": settings.PROBLEM_STATEMENT_ID,
        "title": settings.PROBLEM_STATEMENT_TITLE,
        "organization": settings.ORGANIZATION,
        "department": settings.DEPARTMENT,
        "privacy": (
            "This prototype processes only project/demo data "
            "and files explicitly selected by the user."
        ),
    }