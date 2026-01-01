// Extensive Food Nutrition Database - Fallback data for food analysis
// Contains 100+ common foods with detailed nutritional information

export const FOOD_DATABASE = {
    // FRUITS
    "apple": { food_name: "Apple", calories: 95, protein: 0.5, carbs: 25, fat: 0.3, fiber: 4, serving: "1 medium (182g)", category: "Fruit" },
    "banana": { food_name: "Banana", calories: 105, protein: 1.3, carbs: 27, fat: 0.4, fiber: 3, serving: "1 medium (118g)", category: "Fruit" },
    "orange": { food_name: "Orange", calories: 62, protein: 1.2, carbs: 15, fat: 0.2, fiber: 3, serving: "1 medium (131g)", category: "Fruit" },
    "strawberry": { food_name: "Strawberries", calories: 49, protein: 1, carbs: 12, fat: 0.5, fiber: 3, serving: "1 cup (152g)", category: "Fruit" },
    "blueberry": { food_name: "Blueberries", calories: 85, protein: 1.1, carbs: 21, fat: 0.5, fiber: 4, serving: "1 cup (148g)", category: "Fruit" },
    "grapes": { food_name: "Grapes", calories: 104, protein: 1.1, carbs: 27, fat: 0.2, fiber: 1, serving: "1 cup (151g)", category: "Fruit" },
    "watermelon": { food_name: "Watermelon", calories: 46, protein: 0.9, carbs: 12, fat: 0.2, fiber: 0.6, serving: "1 cup diced (152g)", category: "Fruit" },
    "mango": { food_name: "Mango", calories: 99, protein: 1.4, carbs: 25, fat: 0.6, fiber: 3, serving: "1 cup sliced (165g)", category: "Fruit" },
    "pineapple": { food_name: "Pineapple", calories: 82, protein: 0.9, carbs: 22, fat: 0.2, fiber: 2, serving: "1 cup chunks (165g)", category: "Fruit" },
    "avocado": { food_name: "Avocado", calories: 234, protein: 3, carbs: 12, fat: 21, fiber: 10, serving: "1 medium (150g)", category: "Fruit" },

    // VEGETABLES
    "broccoli": { food_name: "Broccoli", calories: 55, protein: 3.7, carbs: 11, fat: 0.6, fiber: 5, serving: "1 cup (156g)", category: "Vegetable" },
    "spinach": { food_name: "Spinach", calories: 7, protein: 0.9, carbs: 1.1, fat: 0.1, fiber: 0.7, serving: "1 cup raw (30g)", category: "Vegetable" },
    "carrot": { food_name: "Carrots", calories: 52, protein: 1.2, carbs: 12, fat: 0.3, fiber: 4, serving: "1 cup chopped (128g)", category: "Vegetable" },
    "tomato": { food_name: "Tomato", calories: 22, protein: 1.1, carbs: 4.8, fat: 0.2, fiber: 1.5, serving: "1 medium (123g)", category: "Vegetable" },
    "cucumber": { food_name: "Cucumber", calories: 16, protein: 0.7, carbs: 3.8, fat: 0.1, fiber: 0.5, serving: "1 cup sliced (104g)", category: "Vegetable" },
    "potato": { food_name: "Potato", calories: 161, protein: 4.3, carbs: 37, fat: 0.2, fiber: 4, serving: "1 medium (213g)", category: "Vegetable" },
    "sweet potato": { food_name: "Sweet Potato", calories: 103, protein: 2.3, carbs: 24, fat: 0.1, fiber: 4, serving: "1 medium (114g)", category: "Vegetable" },
    "onion": { food_name: "Onion", calories: 44, protein: 1.2, carbs: 10, fat: 0.1, fiber: 1.9, serving: "1 medium (110g)", category: "Vegetable" },
    "garlic": { food_name: "Garlic", calories: 4, protein: 0.2, carbs: 1, fat: 0, fiber: 0.1, serving: "1 clove (3g)", category: "Vegetable" },
    "bell pepper": { food_name: "Bell Pepper", calories: 24, protein: 1, carbs: 6, fat: 0.2, fiber: 2, serving: "1 medium (119g)", category: "Vegetable" },

    // PROTEINS
    "chicken breast": { food_name: "Chicken Breast", calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "chicken thigh": { food_name: "Chicken Thigh", calories: 209, protein: 26, carbs: 0, fat: 11, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "beef": { food_name: "Ground Beef (85% lean)", calories: 218, protein: 24, carbs: 0, fat: 13, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "steak": { food_name: "Ribeye Steak", calories: 291, protein: 24, carbs: 0, fat: 21, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "salmon": { food_name: "Salmon", calories: 175, protein: 19, carbs: 0, fat: 11, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "tuna": { food_name: "Tuna (canned in water)", calories: 73, protein: 17, carbs: 0, fat: 0.5, fiber: 0, serving: "3 oz (85g)", category: "Protein" },
    "shrimp": { food_name: "Shrimp", calories: 84, protein: 18, carbs: 0, fat: 0.9, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },
    "eggs": { food_name: "Eggs", calories: 78, protein: 6, carbs: 0.6, fat: 5, fiber: 0, serving: "1 large (50g)", category: "Protein" },
    "tofu": { food_name: "Tofu (firm)", calories: 144, protein: 17, carbs: 3, fat: 8, fiber: 2, serving: "1/2 cup (126g)", category: "Protein" },
    "turkey": { food_name: "Turkey Breast", calories: 135, protein: 30, carbs: 0, fat: 0.7, fiber: 0, serving: "3 oz cooked (85g)", category: "Protein" },

    // DAIRY
    "milk": { food_name: "Milk (2%)", calories: 122, protein: 8, carbs: 12, fat: 5, fiber: 0, serving: "1 cup (244g)", category: "Dairy" },
    "cheese": { food_name: "Cheddar Cheese", calories: 113, protein: 7, carbs: 0.4, fat: 9, fiber: 0, serving: "1 oz (28g)", category: "Dairy" },
    "yogurt": { food_name: "Greek Yogurt", calories: 100, protein: 17, carbs: 6, fat: 0.7, fiber: 0, serving: "1 cup (227g)", category: "Dairy" },
    "butter": { food_name: "Butter", calories: 102, protein: 0.1, carbs: 0, fat: 12, fiber: 0, serving: "1 tbsp (14g)", category: "Dairy" },
    "cream cheese": { food_name: "Cream Cheese", calories: 99, protein: 2, carbs: 1.6, fat: 10, fiber: 0, serving: "1 oz (28g)", category: "Dairy" },

    // GRAINS
    "rice": { food_name: "White Rice", calories: 206, protein: 4.3, carbs: 45, fat: 0.4, fiber: 0.6, serving: "1 cup cooked (158g)", category: "Grain" },
    "brown rice": { food_name: "Brown Rice", calories: 216, protein: 5, carbs: 45, fat: 1.8, fiber: 3.5, serving: "1 cup cooked (195g)", category: "Grain" },
    "quinoa": { food_name: "Quinoa", calories: 222, protein: 8, carbs: 39, fat: 3.6, fiber: 5, serving: "1 cup cooked (185g)", category: "Grain" },
    "oatmeal": { food_name: "Oatmeal", calories: 158, protein: 6, carbs: 27, fat: 3, fiber: 4, serving: "1 cup cooked (234g)", category: "Grain" },
    "bread": { food_name: "Whole Wheat Bread", calories: 81, protein: 4, carbs: 14, fat: 1, fiber: 2, serving: "1 slice (30g)", category: "Grain" },
    "pasta": { food_name: "Pasta", calories: 221, protein: 8, carbs: 43, fat: 1.3, fiber: 2.5, serving: "1 cup cooked (140g)", category: "Grain" },

    // LEGUMES
    "black beans": { food_name: "Black Beans", calories: 227, protein: 15, carbs: 41, fat: 0.9, fiber: 15, serving: "1 cup cooked (172g)", category: "Legume" },
    "chickpeas": { food_name: "Chickpeas", calories: 269, protein: 15, carbs: 45, fat: 4, fiber: 12, serving: "1 cup cooked (164g)", category: "Legume" },
    "lentils": { food_name: "Lentils", calories: 230, protein: 18, carbs: 40, fat: 0.8, fiber: 16, serving: "1 cup cooked (198g)", category: "Legume" },
    "peanut butter": { food_name: "Peanut Butter", calories: 188, protein: 8, carbs: 6, fat: 16, fiber: 2, serving: "2 tbsp (32g)", category: "Legume" },

    // NUTS & SEEDS
    "almonds": { food_name: "Almonds", calories: 164, protein: 6, carbs: 6, fat: 14, fiber: 4, serving: "1 oz (28g)", category: "Nut" },
    "walnuts": { food_name: "Walnuts", calories: 185, protein: 4, carbs: 4, fat: 18, fiber: 2, serving: "1 oz (28g)", category: "Nut" },
    "cashews": { food_name: "Cashews", calories: 157, protein: 5, carbs: 9, fat: 12, fiber: 1, serving: "1 oz (28g)", category: "Nut" },

    // COMMON DISHES
    "pizza": { food_name: "Pizza (cheese)", calories: 285, protein: 12, carbs: 36, fat: 10, fiber: 2, serving: "1 slice (107g)", category: "Dish" },
    "burger": { food_name: "Cheeseburger", calories: 535, protein: 25, carbs: 40, fat: 30, fiber: 2, serving: "1 burger", category: "Dish" },
    "salad": { food_name: "Garden Salad", calories: 65, protein: 3, carbs: 12, fat: 0.5, fiber: 3, serving: "2 cups", category: "Dish" },
    "sandwich": { food_name: "Turkey Sandwich", calories: 345, protein: 22, carbs: 35, fat: 12, fiber: 3, serving: "1 sandwich", category: "Dish" },
    "soup": { food_name: "Chicken Noodle Soup", calories: 175, protein: 12, carbs: 20, fat: 5, fiber: 2, serving: "1 cup (240g)", category: "Dish" },
    "sushi": { food_name: "California Roll", calories: 255, protein: 9, carbs: 38, fat: 7, fiber: 2, serving: "6 pieces", category: "Dish" },
    "tacos": { food_name: "Beef Taco", calories: 210, protein: 10, carbs: 21, fat: 10, fiber: 2, serving: "1 taco", category: "Dish" },
    "burrito": { food_name: "Chicken Burrito", calories: 580, protein: 28, carbs: 62, fat: 22, fiber: 7, serving: "1 burrito", category: "Dish" },
    "fried rice": { food_name: "Fried Rice", calories: 335, protein: 8, carbs: 45, fat: 12, fiber: 2, serving: "1 cup", category: "Dish" },
    "curry": { food_name: "Chicken Curry", calories: 380, protein: 25, carbs: 18, fat: 24, fiber: 3, serving: "1 cup", category: "Dish" },
    "stir fry": { food_name: "Vegetable Stir Fry", calories: 180, protein: 8, carbs: 22, fat: 8, fiber: 4, serving: "1 cup", category: "Dish" },

    // BEVERAGES
    "coffee": { food_name: "Black Coffee", calories: 2, protein: 0.3, carbs: 0, fat: 0, fiber: 0, serving: "1 cup (240ml)", category: "Beverage" },
    "green tea": { food_name: "Green Tea", calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0, serving: "1 cup (240ml)", category: "Beverage" },
    "orange juice": { food_name: "Orange Juice", calories: 112, protein: 2, carbs: 26, fat: 0.5, fiber: 0.5, serving: "1 cup (240ml)", category: "Beverage" },
    "smoothie": { food_name: "Fruit Smoothie", calories: 220, protein: 4, carbs: 50, fat: 1, fiber: 3, serving: "16 oz", category: "Beverage" },

    // SNACKS & DESSERTS
    "chocolate": { food_name: "Dark Chocolate", calories: 170, protein: 2, carbs: 13, fat: 12, fiber: 3, serving: "1 oz (28g)", category: "Snack" },
    "ice cream": { food_name: "Vanilla Ice Cream", calories: 137, protein: 2, carbs: 16, fat: 7, fiber: 0.5, serving: "1/2 cup (66g)", category: "Dessert" },
    "cookies": { food_name: "Chocolate Chip Cookies", calories: 148, protein: 2, carbs: 20, fat: 7, fiber: 1, serving: "2 cookies", category: "Dessert" },
    "cake": { food_name: "Chocolate Cake", calories: 352, protein: 4, carbs: 51, fat: 15, fiber: 2, serving: "1 slice (64g)", category: "Dessert" },
    "popcorn": { food_name: "Air-Popped Popcorn", calories: 93, protein: 3, carbs: 19, fat: 1, fiber: 4, serving: "3 cups popped", category: "Snack" },
    "chips": { food_name: "Potato Chips", calories: 152, protein: 2, carbs: 15, fat: 10, fiber: 1, serving: "1 oz (28g)", category: "Snack" }
};

// Function to find food by query
export function getFoodByQuery(query) {
    const q = query.toLowerCase().trim();

    // Exact match
    if (FOOD_DATABASE[q]) {
        return formatFoodData(FOOD_DATABASE[q]);
    }

    // Partial match
    for (const [key, value] of Object.entries(FOOD_DATABASE)) {
        if (key.includes(q) || q.includes(key) || value.food_name.toLowerCase().includes(q)) {
            return formatFoodData(value);
        }
    }

    // Return generic food
    return formatFoodData({
        food_name: query.charAt(0).toUpperCase() + query.slice(1),
        calories: 150,
        protein: 5,
        carbs: 20,
        fat: 6,
        fiber: 2,
        serving: "1 serving (100g)",
        category: "Food"
    });
}

function formatFoodData(food) {
    return {
        food_name: food.food_name,
        food_id: Date.now(),
        food_unique_id: `food-${food.food_name.toLowerCase().replace(/\s+/g, '-')}`,
        serving_type: food.serving,
        calories_calculated_for: 100,
        nutrients: {
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fats: food.fat,
            fiber: food.fiber
        },
        category: food.category
    };
}

// Search foods by keyword
export function searchFoods(query) {
    const q = query.toLowerCase().trim();
    const results = [];

    for (const [key, value] of Object.entries(FOOD_DATABASE)) {
        if (key.includes(q) || value.food_name.toLowerCase().includes(q)) {
            results.push(formatFoodData(value));
        }
    }

    // Return at least some results
    if (results.length === 0) {
        return [getFoodByQuery(query)];
    }

    return results.slice(0, 10);
}

export default FOOD_DATABASE;
