/**
 * Categorizes grocery items into store sections
 */

const CATEGORY_KEYWORDS = {
  'Produce': [
    'apple', 'banana', 'orange', 'grape', 'strawberry', 'blueberry', 'lettuce',
    'tomato', 'onion', 'carrot', 'potato', 'broccoli', 'spinach', 'cucumber',
    'pepper', 'avocado', 'lemon', 'lime', 'celery', 'mushroom', 'corn',
    'peach', 'pear', 'plum', 'cherry', 'melon', 'watermelon', 'pineapple',
    'mango', 'kiwi', 'berry', 'fruit', 'vegetable', 'produce', 'organic'
  ],
  'Dairy': [
    'milk', 'cheese', 'yogurt', 'butter', 'cream', 'sour cream', 'cottage cheese',
    'mozzarella', 'cheddar', 'swiss', 'parmesan', 'eggs', 'egg', 'dairy',
    'greek yogurt', 'cream cheese', 'ricotta', 'half and half', 'heavy cream'
  ],
  'Meat & Seafood': [
    'chicken', 'beef', 'pork', 'turkey', 'ham', 'bacon', 'sausage', 'steak',
    'ground beef', 'salmon', 'tuna', 'shrimp', 'fish', 'crab', 'lobster',
    'tilapia', 'cod', 'meat', 'seafood', 'poultry', 'ribs', 'chops'
  ],
  'Bakery': [
    'bread', 'bagel', 'muffin', 'croissant', 'donut', 'cake', 'cookie',
    'roll', 'bun', 'pastry', 'pie', 'tart', 'bakery', 'fresh bread'
  ],
  'Frozen': [
    'frozen', 'ice cream', 'frozen vegetables', 'frozen fruit', 'frozen pizza',
    'frozen dinner', 'frozen meal', 'ice', 'popsicle', 'frozen yogurt'
  ],
  'Pantry': [
    'flour', 'sugar', 'salt', 'pepper', 'spice', 'spices', 'oil', 'vinegar',
    'baking soda', 'baking powder', 'yeast', 'cocoa', 'vanilla', 'extract'
  ],
  'Beverages': [
    'water', 'juice', 'soda', 'coffee', 'tea', 'beer', 'wine', 'sports drink',
    'energy drink', 'lemonade', 'iced tea', 'beverage', 'drink', 'coke',
    'pepsi', 'sprite', 'gatorade'
  ],
  'Snacks': [
    'chips', 'crackers', 'pretzel', 'nuts', 'almond', 'peanut', 'trail mix',
    'popcorn', 'granola bar', 'candy', 'chocolate', 'cookie', 'snack',
    'doritos', 'cheetos', 'pringles'
  ],
  'Condiments': [
    'ketchup', 'mustard', 'mayonnaise', 'mayo', 'relish', 'sauce', 'dressing',
    'ranch', 'italian dressing', 'bbq sauce', 'hot sauce', 'soy sauce',
    'worcestershire', 'salsa', 'dip'
  ],
  'Breakfast': [
    'cereal', 'oatmeal', 'pancake', 'waffle', 'syrup', 'breakfast', 'granola',
    'breakfast bar', 'toast', 'jam', 'jelly', 'peanut butter'
  ],
  'Canned Goods': [
    'canned', 'can', 'soup', 'beans', 'corn', 'tomato', 'tuna', 'sardine',
    'chicken broth', 'vegetable broth', 'canned vegetables'
  ],
  'Pasta & Grains': [
    'pasta', 'spaghetti', 'noodle', 'rice', 'quinoa', 'couscous', 'barley',
    'macaroni', 'penne', 'linguine', 'ramen', 'mac and cheese'
  ],
  'International': [
    'sushi', 'taco', 'burrito', 'curry', 'soy', 'teriyaki', 'pad thai',
    'pho', 'ramen', 'international', 'ethnic', 'asian', 'mexican', 'indian'
  ],
  'Health & Beauty': [
    'shampoo', 'conditioner', 'soap', 'toothpaste', 'toothbrush', 'deodorant',
    'lotion', 'vitamin', 'supplement', 'medicine', 'bandage', 'cosmetic'
  ],
  'Household': [
    'paper towel', 'toilet paper', 'tissue', 'trash bag', 'laundry detergent',
    'dish soap', 'sponge', 'batteries', 'light bulb', 'cleaning', 'household'
  ],
  'Baby': [
    'baby', 'diaper', 'formula', 'baby food', 'wipes', 'pacifier', 'bottle'
  ],
  'Pet': [
    'dog food', 'cat food', 'pet food', 'treat', 'litter', 'pet', 'dog', 'cat'
  ],
  'Deli': [
    'deli', 'deli meat', 'sandwich', 'lunch meat', 'salami', 'prosciutto',
    'roast beef', 'turkey breast', 'ham slice'
  ]
}

/**
 * Categorizes a grocery item based on its text
 * @param {string} text - The item text
 * @returns {string} - The category name
 */
export function categorizeItem(text) {
  const lowerText = text.toLowerCase()
  const categoryScores = {}

  // Score each category based on keyword matches
  Object.entries(CATEGORY_KEYWORDS).forEach(([category, keywords]) => {
    let score = 0
    keywords.forEach(keyword => {
      if (lowerText.includes(keyword)) {
        // Longer keywords get higher scores
        score += keyword.length
      }
    })
    if (score > 0) {
      categoryScores[category] = score
    }
  })

  // Return the category with the highest score, or 'Other' if no match
  if (Object.keys(categoryScores).length === 0) {
    return 'Other'
  }

  const bestCategory = Object.entries(categoryScores).reduce((a, b) =>
    a[1] > b[1] ? a : b
  )[0]

  return bestCategory
}

/**
 * Processes extracted text items and categorizes them
 * @param {Array<{text: string, confidence: number}>} extractedItems
 * @returns {Array<{id: string, text: string, category: string, confidence: number, checked: boolean}>}
 */
export function processGroceryItems(extractedItems) {
  return extractedItems.map((item, index) => ({
    id: `item-${Date.now()}-${index}`,
    text: item.text,
    category: categorizeItem(item.text),
    confidence: item.confidence,
    checked: false
  }))
}
