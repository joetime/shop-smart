from pydantic import BaseModel
from typing import List, Optional
from enum import Enum


class GroceryCategory(str, Enum):
    PRODUCE = "Produce"
    DAIRY = "Dairy"
    MEAT_SEAFOOD = "Meat & Seafood"
    BAKERY = "Bakery"
    FROZEN = "Frozen"
    PANTRY = "Pantry"
    BEVERAGES = "Beverages"
    SNACKS = "Snacks"
    CONDIMENTS = "Condiments"
    BREAKFAST = "Breakfast"
    CANNED_GOODS = "Canned Goods"
    PASTA_GRAINS = "Pasta & Grains"
    INTERNATIONAL = "International"
    HEALTH_BEAUTY = "Health & Beauty"
    HOUSEHOLD = "Household"
    BABY = "Baby"
    PET = "Pet"
    DELI = "Deli"
    OTHER = "Other"


class ConfidenceLevel(str, Enum):
    HIGH = "high"      # Green - confident reading
    MEDIUM = "medium"  # Yellow - somewhat confident
    LOW = "low"        # Red - uncertain


class GroceryItem(BaseModel):
    id: str
    name: str
    category: GroceryCategory
    confidence: ConfidenceLevel
    checked: bool = False
    original_text: Optional[str] = None  # Original OCR text before cleanup


class GroceryList(BaseModel):
    items: List[GroceryItem]
    scan_timestamp: Optional[str] = None


class ScanResponse(BaseModel):
    success: bool
    items: List[GroceryItem]
    message: Optional[str] = None
