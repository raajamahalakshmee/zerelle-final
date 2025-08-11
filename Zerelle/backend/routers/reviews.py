from datetime import datetime
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from pydantic import BaseModel, conint, constr
from sqlalchemy.orm import Session

import models
from database import get_db
from auth import get_current_active_user

router = APIRouter(
    prefix="/api/v1/reviews",
    tags=["Reviews"]
)


# Pydantic models (kept local to avoid broad schema changes)
class ReviewCreate(BaseModel):
    rating: conint(ge=1, le=5)
    title: Optional[constr(strip_whitespace=True, max_length=120)] = None
    content: constr(strip_whitespace=True, min_length=10, max_length=2000)


class ReviewOut(BaseModel):
    id: int
    user_name: str
    rating: int
    title: Optional[str]
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


class ReviewStats(BaseModel):
    total: int
    average_rating: float


def _display_name(user: models.User) -> str:
    if not user:
        return "Anonymous"
    if user.full_name and user.full_name.strip():
        return user.full_name.strip()
    # fall back to email local part
    try:
        return user.email.split("@")[0]
    except Exception:
        return user.username


@router.post("/", response_model=ReviewOut, status_code=status.HTTP_201_CREATED)
def create_review(
    payload: ReviewCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(get_current_active_user)
):
    """Create a new review by an authenticated user"""
    review = models.Review(
        user_id=current_user.id,
        rating=int(payload.rating),
        title=(payload.title or "").strip() or None,
        content=payload.content.strip(),
        is_active=True,
    )
    db.add(review)
    db.commit()
    db.refresh(review)

    return ReviewOut(
        id=review.id,
        user_name=_display_name(current_user),
        rating=review.rating,
        title=review.title,
        content=review.content,
        created_at=review.created_at,
    )


@router.get("/", response_model=List[ReviewOut])
def list_reviews(
    limit: int = Query(10, ge=1, le=50),
    offset: int = Query(0, ge=0),
    db: Session = Depends(get_db)
):
    """List recent public reviews"""
    q = (
        db.query(models.Review)
        .filter(models.Review.is_active == True)
        .order_by(models.Review.created_at.desc())
        .offset(offset)
        .limit(limit)
        .all()
    )

    results: List[ReviewOut] = []
    for r in q:
        # lazy load user relationship
        user = r.user
        results.append(
            ReviewOut(
                id=r.id,
                user_name=_display_name(user),
                rating=r.rating,
                title=r.title,
                content=r.content,
                created_at=r.created_at,
            )
        )
    return results


@router.get("/stats", response_model=ReviewStats)
def review_stats(db: Session = Depends(get_db)):
    """Return total count and average rating of active reviews"""
    from sqlalchemy import func as sa_func

    total = db.query(sa_func.count(models.Review.id)).filter(models.Review.is_active == True).scalar() or 0
    avg = db.query(sa_func.avg(models.Review.rating)).filter(models.Review.is_active == True).scalar()
    average_rating = float(avg or 0.0)
    return ReviewStats(total=total, average_rating=round(average_rating, 2))
