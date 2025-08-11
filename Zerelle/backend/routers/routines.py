from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_active_user
import models
import schemas

router = APIRouter(prefix="/routines", tags=["routines"])


@router.get("/", response_model=List[schemas.Routine])
def get_user_routines(
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get all routines for the current user"""
    routines = db.query(models.Routine).filter(
        models.Routine.user_id == current_user.id
    ).order_by(models.Routine.created_at.desc()).all()
    
    return routines


@router.get("/{routine_id}", response_model=schemas.Routine)
def get_routine(
    routine_id: int,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get a specific routine by ID"""
    routine = db.query(models.Routine).filter(
        models.Routine.id == routine_id,
        models.Routine.user_id == current_user.id
    ).first()
    
    if not routine:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Routine not found"
        )
    
    return routine


@router.post("/", response_model=schemas.Routine)
def create_routine(
    routine: schemas.RoutineCreate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new routine"""
    try:
        db_routine = models.Routine(
            user_id=current_user.id,
            **routine.model_dump()
        )
        db.add(db_routine)
        db.commit()
        db.refresh(db_routine)
        return db_routine
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create routine"
        )
    finally:
        db.close()


@router.put("/{routine_id}", response_model=schemas.Routine)
def update_routine(
    routine_id: int,
    routine_update: schemas.RoutineUpdate,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update a routine"""
    db_routine = db.query(models.Routine).filter(
        models.Routine.id == routine_id,
        models.Routine.user_id == current_user.id
    ).first()
    
    if not db_routine:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Routine not found"
        )
    
    for field, value in routine_update.model_dump(exclude_unset=True).items():
        setattr(db_routine, field, value)
    
    db.commit()
    db.refresh(db_routine)
    return db_routine


@router.delete("/{routine_id}")
def delete_routine(
    routine_id: int,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Delete a routine"""
    db_routine = db.query(models.Routine).filter(
        models.Routine.id == routine_id,
        models.Routine.user_id == current_user.id
    ).first()
    
    if not db_routine:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Routine not found"
        )
    
    db.delete(db_routine)
    db.commit()
    
    return {"message": "Routine deleted successfully"}


@router.post("/{routine_id}/activate")
def activate_routine(
    routine_id: int,
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Activate a routine (deactivate others)"""
    try:
        # First check if routine exists
        db_routine = db.query(models.Routine).filter(
            models.Routine.id == routine_id,
            models.Routine.user_id == current_user.id
        ).first()
        
        if not db_routine:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Routine not found"
            )
        
        # Deactivate all other routines
        db.query(models.Routine).filter(
            models.Routine.user_id == current_user.id
        ).update({"is_active": False})
        
        # Activate the specified routine
        db_routine.is_active = True
        db.commit()
        
        return {"message": "Routine activated successfully"}
    except HTTPException:
        raise
    except Exception:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to activate routine"
        )



@router.get("/active", response_model=schemas.Routine)
def get_active_routine(
    current_user: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get the user's active routine"""
    routine = db.query(models.Routine).filter(
        models.Routine.user_id == current_user.id,
        models.Routine.is_active == True
    ).first()
    
    if not routine:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No active routine found"
        )
    
    return routine
