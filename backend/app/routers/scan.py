from fastapi import APIRouter, UploadFile, File, HTTPException
from typing import Optional

from ..models.grocery import ScanResponse
from ..services.ocr_service import process_image


router = APIRouter(prefix="/api/scan", tags=["scan"])


@router.post("/", response_model=ScanResponse)
async def scan_grocery_list(file: UploadFile = File(...)):
    """
    Scan an image of a handwritten grocery list and extract items.
    
    Accepts image files (JPEG, PNG, GIF, WebP) and returns a list of
    identified grocery items with categories and confidence levels.
    """
    # Validate file type
    allowed_types = ["image/jpeg", "image/png", "image/gif", "image/webp"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Allowed types: {', '.join(allowed_types)}"
        )
    
    # Read file contents
    try:
        contents = await file.read()
    except Exception as e:
        raise HTTPException(
            status_code=400,
            detail=f"Failed to read file: {str(e)}"
        )
    
    # Check file size (max 20MB)
    max_size = 20 * 1024 * 1024  # 20MB
    if len(contents) > max_size:
        raise HTTPException(
            status_code=400,
            detail="File size too large. Maximum size is 20MB."
        )
    
    # Process the image
    try:
        items = await process_image(contents, file.filename or "image.jpg")
        return ScanResponse(
            success=True,
            items=items,
            message=f"Successfully extracted {len(items)} items"
        )
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Failed to process image: {str(e)}"
        )
