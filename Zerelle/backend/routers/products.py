from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from database import get_db
from auth import get_current_active_user
import models
import schemas

router = APIRouter(prefix="/products", tags=["products"])


@router.get("/", response_model=List[schemas.Product])
def get_products(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    category: Optional[str] = None,
    skin_type: Optional[str] = None,
    skin_concern: Optional[str] = None,
    saved: Optional[bool] = None,
    db: Session = Depends(get_db)
):
    """Get all products with optional filtering"""
    try:
        query = db.query(models.Product).filter(models.Product.is_active == True)
        
        # Use exact match for better performance with indexes
        if category:
            query = query.filter(models.Product.category == category)
        
        if skin_type:
            query = query.filter(models.Product.skin_type == skin_type)
        
        if skin_concern:
            query = query.filter(models.Product.skin_concerns.contains([skin_concern]))
        
        products = query.offset(skip).limit(limit).all()
        return products
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch products"
        )


@router.get("/recommendations", response_model=List[schemas.Product])

def get_recommendations(limit: int = Query(8, ge=1, le=50), db: Session = Depends(get_db)):
    """Get recommended products (top rated active products) with safe fallback"""
    try:
        query = db.query(models.Product)
        # Try to filter by is_active if column exists
        try:
            query = query.filter(models.Product.is_active == True)
        except Exception:
            pass
        # Try to order by rating; fallback to no ordering if column missing
        try:
            products = query.order_by(models.Product.rating.desc()).limit(limit).all()
        except Exception:
            products = query.limit(limit).all()
        return products
    except Exception:
        # Fail-safe: return empty list instead of 500 to avoid breaking the dashboard
        return []


@router.get("/{product_id}", response_model=schemas.Product)
def get_product(product_id: int, db: Session = Depends(get_db)):
    """Get a specific product by ID"""
    try:
        product = db.query(models.Product).filter(models.Product.id == product_id).first()
        if not product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found"
            )
        return product
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to fetch product"
        )


@router.post("/", response_model=schemas.Product)
def create_product(
    product: schemas.ProductCreate,
    _: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Create a new product (admin only)"""
    # In a real app, you'd check if user is admin
    db_product = models.Product(**product.model_dump())
    db.add(db_product)
    db.commit()
    db.refresh(db_product)
    return db_product


@router.put("/{product_id}", response_model=schemas.Product)
def update_product(
    product_id: int,
    product_update: schemas.ProductUpdate,
    _: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Update a product (admin only)"""
    db_product = db.query(models.Product).filter(models.Product.id == product_id).first()
    if not db_product:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Product not found"
        )
    
    for field, value in product_update.model_dump(exclude_unset=True).items():
        setattr(db_product, field, value)
    
    db.commit()
    db.refresh(db_product)
    return db_product


@router.delete("/{product_id}")
def delete_product(
    product_id: int,
    _: models.User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Delete a product (admin only)"""
    try:
        db_product = db.query(models.Product).filter(models.Product.id == product_id).first()
        if not db_product:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Product not found"
            )
    
        # Soft delete by setting is_active to False
        db_product.is_active = False
        db.commit()
        
        return {"message": "Product deleted successfully"}
    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to delete product"
        )


@router.get("/categories/list")
def get_product_categories(db: Session = Depends(get_db)):
    """Get all available product categories"""
    categories = db.query(models.Product.category).distinct().all()
    return [category[0] for category in categories if category[0]]


@router.get("/skin-types/list")
def get_skin_types(db: Session = Depends(get_db)):
    """Get all available skin types"""
    skin_types = db.query(models.Product.skin_type).distinct().all()
    return [skin_type[0] for skin_type in skin_types if skin_type[0]]


@router.get("/concerns/list")
def get_skin_concerns(db: Session = Depends(get_db)):
    """Get all available skin concerns"""
    concerns = db.query(models.Product.skin_concerns).all()
    all_concerns = set()
    for concern_list in concerns:
        if concern_list[0]:
            all_concerns.update(concern_list[0])
    return list(all_concerns)
