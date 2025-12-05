import base64
import json
import os
import uuid
from typing import List, Tuple
from openai import OpenAI

from ..models.grocery import GroceryItem, GroceryCategory, ConfidenceLevel


# Mapping of common grocery items to categories
CATEGORY_KEYWORDS = {
    GroceryCategory.PRODUCE: [
        "apple", "banana", "orange", "lemon", "lime", "grape", "strawberry", "blueberry",
        "raspberry", "avocado", "tomato", "potato", "onion", "garlic", "carrot", "celery",
        "broccoli", "spinach", "lettuce", "kale", "cucumber", "pepper", "zucchini",
        "squash", "corn", "mushroom", "asparagus", "cabbage", "cauliflower", "eggplant",
        "fruit", "vegetable", "salad", "herb", "basil", "cilantro", "parsley", "mint",
        "ginger", "radish", "beet", "turnip", "pear", "peach", "plum", "mango", "pineapple",
        "watermelon", "cantaloupe", "honeydew", "kiwi", "pomegranate", "fig", "date",
        "jalapeño", "jalapeno", "scallion", "leek", "shallot", "arugula", "romaine"
    ],
    GroceryCategory.DAIRY: [
        "milk", "cheese", "yogurt", "butter", "cream", "sour cream", "cottage cheese",
        "cream cheese", "half and half", "half & half", "whipping cream", "egg", "eggs",
        "mozzarella", "cheddar", "parmesan", "feta", "gouda", "brie", "swiss", "provolone",
        "ricotta", "mascarpone", "goat cheese", "blue cheese", "oat milk", "almond milk",
        "soy milk", "coconut milk", "lactose", "dairy"
    ],
    GroceryCategory.MEAT_SEAFOOD: [
        "chicken", "beef", "pork", "turkey", "lamb", "steak", "ground beef", "bacon",
        "sausage", "ham", "salami", "pepperoni", "fish", "salmon", "tuna", "shrimp",
        "crab", "lobster", "scallop", "mussel", "clam", "oyster", "tilapia", "cod",
        "halibut", "trout", "sardine", "anchovy", "meat", "seafood", "ribs", "chop",
        "wing", "breast", "thigh", "drumstick", "ground turkey", "hot dog", "bratwurst",
        "prosciutto", "chorizo", "duck", "veal", "bison", "venison"
    ],
    GroceryCategory.BAKERY: [
        "bread", "bagel", "croissant", "muffin", "donut", "doughnut", "cake", "pie",
        "cookie", "brownie", "pastry", "roll", "bun", "baguette", "sourdough", "rye",
        "wheat bread", "white bread", "tortilla", "pita", "naan", "ciabatta", "focaccia",
        "english muffin", "danish", "scone", "cupcake", "loaf"
    ],
    GroceryCategory.FROZEN: [
        "frozen", "ice cream", "popsicle", "frozen pizza", "frozen dinner", "frozen vegetable",
        "frozen fruit", "frozen meal", "tv dinner", "ice", "sorbet", "gelato", "frozen yogurt",
        "freezer", "frozen waffle", "frozen breakfast", "frozen fish", "frozen shrimp"
    ],
    GroceryCategory.PANTRY: [
        "flour", "sugar", "salt", "oil", "olive oil", "vegetable oil", "coconut oil",
        "vinegar", "baking soda", "baking powder", "yeast", "vanilla", "extract",
        "spice", "seasoning", "pepper", "paprika", "cumin", "oregano", "thyme",
        "rosemary", "cinnamon", "nutmeg", "curry", "chili powder", "garlic powder",
        "onion powder", "bay leaf", "stock", "broth", "bouillon"
    ],
    GroceryCategory.BEVERAGES: [
        "water", "juice", "soda", "pop", "cola", "sprite", "fanta", "coffee", "tea",
        "beer", "wine", "liquor", "vodka", "whiskey", "rum", "gin", "tequila",
        "lemonade", "iced tea", "energy drink", "sports drink", "gatorade", "powerade",
        "sparkling water", "seltzer", "tonic", "kombucha", "smoothie", "shake",
        "hot chocolate", "cocoa", "espresso", "latte", "cappuccino", "drink", "beverage"
    ],
    GroceryCategory.SNACKS: [
        "chip", "chips", "pretzel", "popcorn", "cracker", "nut", "peanut", "almond",
        "cashew", "walnut", "pistachio", "trail mix", "granola bar", "protein bar",
        "candy", "chocolate", "gummy", "licorice", "m&m", "skittles", "snack",
        "cheese puff", "cheeto", "dorito", "tostito", "frito", "ritz", "goldfish",
        "fruit snack", "dried fruit", "jerky", "beef jerky"
    ],
    GroceryCategory.CONDIMENTS: [
        "ketchup", "mustard", "mayonnaise", "mayo", "relish", "hot sauce", "bbq sauce",
        "barbecue sauce", "soy sauce", "teriyaki", "worcestershire", "salsa", "guacamole",
        "hummus", "dressing", "ranch", "italian dressing", "vinaigrette", "honey",
        "maple syrup", "jam", "jelly", "peanut butter", "nutella", "marinade", "sauce",
        "sriracha", "tabasco", "aioli", "tahini", "tzatziki"
    ],
    GroceryCategory.BREAKFAST: [
        "cereal", "oatmeal", "oat", "granola", "pancake", "waffle", "syrup", "bacon",
        "breakfast", "muesli", "bran", "cheerios", "frosted flakes", "corn flakes",
        "special k", "raisin bran", "life cereal", "lucky charms", "froot loops",
        "pop tart", "toaster pastry", "breakfast bar", "instant oatmeal"
    ],
    GroceryCategory.CANNED_GOODS: [
        "canned", "can of", "tomato sauce", "tomato paste", "diced tomato", "crushed tomato",
        "bean", "black bean", "kidney bean", "pinto bean", "chickpea", "garbanzo",
        "lentil", "soup", "canned soup", "broth", "stock", "tuna can", "canned tuna",
        "corn can", "green bean", "pea", "canned fruit", "coconut milk can", "condensed"
    ],
    GroceryCategory.PASTA_GRAINS: [
        "pasta", "spaghetti", "penne", "rigatoni", "fusilli", "farfalle", "linguine",
        "fettuccine", "lasagna", "macaroni", "mac and cheese", "noodle", "rice",
        "brown rice", "white rice", "jasmine rice", "basmati", "quinoa", "couscous",
        "barley", "bulgur", "farro", "orzo", "gnocchi", "tortellini", "ravioli",
        "ramen", "udon", "soba", "rice noodle", "grain", "wheat"
    ],
    GroceryCategory.INTERNATIONAL: [
        "salsa verde", "taco", "burrito", "enchilada", "tortilla chip", "refried bean",
        "curry paste", "coconut cream", "fish sauce", "hoisin", "miso", "wasabi",
        "nori", "seaweed", "kimchi", "gochujang", "sambal", "tandoori", "tikka",
        "paneer", "ghee", "chapati", "injera", "hummus", "falafel", "shawarma",
        "tahini", "harissa", "za'atar", "sumac", "tofu", "tempeh", "edamame",
        "dumpling", "wonton", "spring roll", "pad thai", "pho", "sriracha"
    ],
    GroceryCategory.HEALTH_BEAUTY: [
        "shampoo", "conditioner", "soap", "body wash", "lotion", "moisturizer",
        "deodorant", "toothpaste", "toothbrush", "floss", "mouthwash", "razor",
        "shaving cream", "sunscreen", "makeup", "mascara", "lipstick", "foundation",
        "concealer", "eyeshadow", "nail polish", "perfume", "cologne", "vitamin",
        "supplement", "medicine", "aspirin", "ibuprofen", "tylenol", "band-aid",
        "bandage", "cotton ball", "q-tip", "cotton swab", "tissue", "facial tissue",
        "hand sanitizer", "hair gel", "hair spray", "face wash", "cleanser"
    ],
    GroceryCategory.HOUSEHOLD: [
        "paper towel", "toilet paper", "napkin", "tissue", "trash bag", "garbage bag",
        "cleaning", "cleaner", "dish soap", "dishwasher", "laundry", "detergent",
        "fabric softener", "dryer sheet", "bleach", "disinfectant", "wipe", "sponge",
        "mop", "broom", "dustpan", "vacuum", "air freshener", "candle", "light bulb",
        "battery", "aluminum foil", "plastic wrap", "ziplock", "storage bag", "container",
        "trash", "garbage", "recycle", "paper plate", "plastic cup", "straw"
    ],
    GroceryCategory.BABY: [
        "diaper", "baby wipe", "baby food", "formula", "baby formula", "pacifier",
        "bottle", "baby bottle", "sippy cup", "bib", "baby powder", "baby lotion",
        "baby shampoo", "baby wash", "teething", "baby cereal", "baby snack",
        "nursery", "infant", "toddler"
    ],
    GroceryCategory.PET: [
        "dog food", "cat food", "pet food", "kibble", "pet treat", "dog treat",
        "cat treat", "cat litter", "litter box", "pet toy", "dog toy", "cat toy",
        "leash", "collar", "pet bed", "fish food", "bird food", "hamster food",
        "pet shampoo", "flea", "tick", "heartworm"
    ],
    GroceryCategory.DELI: [
        "deli", "sliced", "turkey breast", "ham slice", "roast beef", "pastrami",
        "corned beef", "salami slice", "bologna", "liverwurst", "olive loaf",
        "deli cheese", "american cheese", "swiss cheese slice", "provolone slice",
        "rotisserie", "prepared food", "potato salad", "coleslaw", "macaroni salad",
        "sub", "sandwich", "hoagie", "wrap"
    ]
}


def categorize_item(item_name: str) -> GroceryCategory:
    """Categorize a grocery item based on keywords."""
    item_lower = item_name.lower()
    
    for category, keywords in CATEGORY_KEYWORDS.items():
        for keyword in keywords:
            if keyword in item_lower:
                return category
    
    return GroceryCategory.OTHER


def determine_confidence(confidence_score: float) -> ConfidenceLevel:
    """Convert a numeric confidence score to a confidence level."""
    if confidence_score >= 0.8:
        return ConfidenceLevel.HIGH
    elif confidence_score >= 0.5:
        return ConfidenceLevel.MEDIUM
    else:
        return ConfidenceLevel.LOW


async def process_image(image_data: bytes, filename: str) -> List[GroceryItem]:
    """
    Process an image using OpenAI Vision API to extract grocery items.
    """
    client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))
    
    # Encode image to base64
    base64_image = base64.b64encode(image_data).decode("utf-8")
    
    # Determine image type from filename
    ext = filename.lower().split(".")[-1] if "." in filename else "jpeg"
    media_type = f"image/{ext}" if ext in ["png", "gif", "webp"] else "image/jpeg"
    
    # Create the prompt for OCR and extraction
    prompt = """Analyze this image of a handwritten grocery list. Extract each grocery item from the list.

For each item, provide:
1. The item name (cleaned up and normalized)
2. A confidence score from 0.0 to 1.0 indicating how confident you are in reading the handwriting
3. The original text as you read it (before cleanup)

Return the results as a JSON array with objects containing:
- "name": the cleaned/normalized item name
- "confidence": number between 0.0 and 1.0
- "original_text": the raw text as read

Only include actual grocery items. Ignore any non-grocery text, decorations, or unclear marks.

Example output format:
[
  {"name": "Milk", "confidence": 0.95, "original_text": "milk"},
  {"name": "Bread", "confidence": 0.7, "original_text": "brd"},
  {"name": "Eggs", "confidence": 0.85, "original_text": "eggs (dozen)"}
]

Return ONLY the JSON array, no other text."""

    try:
        response = client.chat.completions.create(
            model="gpt-4o",
            messages=[
                {
                    "role": "user",
                    "content": [
                        {"type": "text", "text": prompt},
                        {
                            "type": "image_url",
                            "image_url": {
                                "url": f"data:{media_type};base64,{base64_image}",
                                "detail": "high"
                            }
                        }
                    ]
                }
            ],
            max_tokens=2000,
            temperature=0.1
        )
        
        # Parse the response
        content = response.choices[0].message.content.strip()
        
        # Try to extract JSON from the response
        if content.startswith("```"):
            # Remove markdown code blocks if present
            lines = content.split("\n")
            content = "\n".join(lines[1:-1] if lines[-1] == "```" else lines[1:])
        
        items_data = json.loads(content)
        
        # Convert to GroceryItem objects
        grocery_items = []
        for item in items_data:
            item_id = str(uuid.uuid4())
            name = item.get("name", "Unknown Item")
            confidence_score = item.get("confidence", 0.5)
            original_text = item.get("original_text", name)
            
            grocery_item = GroceryItem(
                id=item_id,
                name=name,
                category=categorize_item(name),
                confidence=determine_confidence(confidence_score),
                checked=False,
                original_text=original_text
            )
            grocery_items.append(grocery_item)
        
        return grocery_items
        
    except json.JSONDecodeError as e:
        # If JSON parsing fails, try to extract items line by line
        content = response.choices[0].message.content.strip()
        lines = [line.strip() for line in content.split("\n") if line.strip()]
        
        grocery_items = []
        for line in lines:
            if line and not line.startswith(("[", "]", "{", "}")):
                item_id = str(uuid.uuid4())
                grocery_item = GroceryItem(
                    id=item_id,
                    name=line,
                    category=categorize_item(line),
                    confidence=ConfidenceLevel.MEDIUM,
                    checked=False,
                    original_text=line
                )
                grocery_items.append(grocery_item)
        
        return grocery_items
        
    except Exception as e:
        raise Exception(f"Failed to process image: {str(e)}")
