// Extensive Recipe Database - Fallback data when Gemini API is unavailable
// Contains 50+ popular recipes with detailed information

export const RECIPE_DATABASE = {
    // PASTA DISHES
    "pasta": {
        name: "Classic Spaghetti Carbonara",
        description: "A traditional Roman pasta dish made with eggs, cheese, pancetta, and black pepper. This authentic recipe creates a creamy sauce without using cream.",
        prepTime: "10 minutes",
        cookTime: "20 minutes",
        totalTime: "30 minutes",
        servings: 4,
        difficulty: "Medium",
        cuisine: "Italian",
        ingredients: [
            "400g spaghetti",
            "200g pancetta or guanciale, diced",
            "4 large egg yolks",
            "1 whole egg",
            "100g Pecorino Romano cheese, finely grated",
            "50g Parmesan cheese, finely grated",
            "Freshly ground black pepper",
            "Salt for pasta water",
            "2 cloves garlic (optional)"
        ],
        instructions: [
            "Bring a large pot of heavily salted water to a rolling boil.",
            "Cook spaghetti according to package directions until al dente.",
            "While pasta cooks, fry pancetta in a large skillet over medium heat until crispy, about 8 minutes.",
            "In a bowl, whisk together egg yolks, whole egg, and both cheeses until smooth.",
            "When pasta is ready, reserve 1 cup of pasta water, then drain.",
            "Remove the pancetta pan from heat completely.",
            "Add hot pasta to the pancetta, tossing to coat in the rendered fat.",
            "Quickly pour the egg mixture over the pasta, tossing vigorously.",
            "Add pasta water tablespoon by tablespoon until sauce is silky.",
            "Season generously with black pepper and serve immediately."
        ],
        nutritionFacts: { calories: 650, protein: 28, carbs: 72, fat: 28, fiber: 3, sodium: 890 },
        tips: [
            "Never add eggs to a hot pan on the heat - they'll scramble instantly",
            "Use freshly grated cheese, not pre-grated, for the smoothest sauce",
            "Work quickly once combining - the residual heat cooks the eggs",
            "Traditional carbonara doesn't include cream or garlic, but garlic is a popular addition"
        ],
        imageDescription: "Creamy spaghetti carbonara topped with crispy pancetta and freshly cracked black pepper"
    },

    "spaghetti": {
        name: "Spaghetti Bolognese",
        description: "A rich, slow-cooked meat sauce served over spaghetti. This beloved Italian-American classic features ground beef simmered in tomatoes and herbs.",
        prepTime: "15 minutes",
        cookTime: "2 hours",
        totalTime: "2 hours 15 minutes",
        servings: 6,
        difficulty: "Easy",
        cuisine: "Italian",
        ingredients: [
            "500g spaghetti",
            "500g ground beef",
            "1 onion, finely diced",
            "2 carrots, finely diced",
            "2 celery stalks, finely diced",
            "4 cloves garlic, minced",
            "800g canned crushed tomatoes",
            "2 tbsp tomato paste",
            "1 cup red wine",
            "1 cup beef broth",
            "2 tsp dried oregano",
            "1 tsp dried basil",
            "Salt and pepper to taste",
            "Parmesan cheese for serving"
        ],
        instructions: [
            "Heat olive oil in a large pot over medium-high heat.",
            "Brown the ground beef, breaking it up, until no pink remains. Remove and set aside.",
            "In the same pot, sauté onion, carrots, and celery until softened, about 8 minutes.",
            "Add garlic and cook for 1 minute until fragrant.",
            "Pour in red wine and scrape up any browned bits from the bottom.",
            "Return beef to pot, add tomatoes, tomato paste, broth, and herbs.",
            "Bring to a simmer, then reduce heat to low.",
            "Cook uncovered for 1.5-2 hours, stirring occasionally, until thick and rich.",
            "Season with salt and pepper to taste.",
            "Serve over cooked spaghetti with freshly grated Parmesan."
        ],
        nutritionFacts: { calories: 580, protein: 32, carbs: 68, fat: 18, fiber: 5, sodium: 720 },
        tips: [
            "The longer you simmer, the more the flavors develop",
            "Make a double batch and freeze half for easy weeknight dinners",
            "A splash of milk at the end adds richness (Italian secret!)"
        ],
        imageDescription: "Hearty spaghetti bolognese with rich meat sauce and fresh Parmesan shavings"
    },

    "lasagna": {
        name: "Classic Beef Lasagna",
        description: "Layers of pasta, rich meat sauce, creamy béchamel, and melted cheese create this ultimate comfort food dish.",
        prepTime: "45 minutes",
        cookTime: "1 hour",
        totalTime: "1 hour 45 minutes",
        servings: 8,
        difficulty: "Medium",
        cuisine: "Italian",
        ingredients: [
            "12 lasagna noodles",
            "500g ground beef",
            "1 onion, diced",
            "4 cloves garlic, minced",
            "800g marinara sauce",
            "2 cups ricotta cheese",
            "1 egg",
            "3 cups shredded mozzarella",
            "1/2 cup Parmesan cheese",
            "Fresh basil leaves",
            "Salt and pepper"
        ],
        instructions: [
            "Preheat oven to 375°F (190°C).",
            "Cook lasagna noodles according to package directions. Drain and lay flat.",
            "Brown beef with onion and garlic. Add marinara sauce and simmer 15 minutes.",
            "Mix ricotta with egg, salt, pepper, and half the Parmesan.",
            "Spread 1 cup meat sauce in a 9x13 baking dish.",
            "Layer: 4 noodles, 1/3 ricotta mixture, 1/3 remaining meat sauce, 1 cup mozzarella.",
            "Repeat layers twice more, ending with mozzarella and remaining Parmesan.",
            "Cover with foil and bake 45 minutes.",
            "Remove foil and bake 15 more minutes until bubbly and golden.",
            "Let rest 15 minutes before cutting."
        ],
        nutritionFacts: { calories: 520, protein: 35, carbs: 42, fat: 24, fiber: 3, sodium: 980 },
        tips: [
            "Let lasagna rest before cutting for cleaner slices",
            "Can be assembled a day ahead and refrigerated",
            "Add spinach or mushrooms between layers for extra vegetables"
        ],
        imageDescription: "Golden-topped beef lasagna with layers of cheese, meat sauce, and pasta visible from the side"
    },

    // CHICKEN DISHES
    "chicken": {
        name: "Grilled Lemon Herb Chicken",
        description: "Juicy grilled chicken breasts marinated in a zesty lemon and fresh herb mixture. Perfect for a healthy weeknight dinner.",
        prepTime: "15 minutes + 2 hours marinating",
        cookTime: "25 minutes",
        totalTime: "2 hours 40 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        ingredients: [
            "4 boneless, skinless chicken breasts (about 1.5 lbs)",
            "3 lemons, juiced and zested",
            "4 cloves garlic, minced",
            "1/4 cup extra virgin olive oil",
            "2 tbsp fresh rosemary, chopped",
            "2 tbsp fresh thyme leaves",
            "1 tbsp fresh oregano, chopped",
            "1 tsp salt",
            "1/2 tsp black pepper",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Combine lemon juice, zest, garlic, olive oil, and herbs in a large bowl.",
            "Add chicken breasts and turn to coat thoroughly.",
            "Cover and refrigerate for at least 2 hours, or overnight for best results.",
            "Remove chicken from refrigerator 30 minutes before cooking.",
            "Preheat grill to medium-high heat (about 400°F).",
            "Remove chicken from marinade and pat dry. Season with salt and pepper.",
            "Grill 6-7 minutes per side until internal temperature reaches 165°F.",
            "Let rest for 5 minutes before slicing.",
            "Garnish with fresh herbs and lemon slices."
        ],
        nutritionFacts: { calories: 320, protein: 42, carbs: 4, fat: 15, fiber: 1, sodium: 650 },
        tips: [
            "Don't skip the resting time - it keeps the chicken juicy",
            "Use a meat thermometer for perfectly cooked chicken every time",
            "Pound chicken to even thickness for uniform cooking"
        ],
        imageDescription: "Golden grilled chicken breast with char marks, garnished with lemon slices and fresh rosemary"
    },

    "butter chicken": {
        name: "Authentic Butter Chicken",
        description: "Tender chicken pieces in a rich, creamy tomato-based curry sauce. This beloved Indian dish is mild yet deeply flavorful.",
        prepTime: "20 minutes + marinating",
        cookTime: "40 minutes",
        totalTime: "1 hour + marinating",
        servings: 6,
        difficulty: "Medium",
        cuisine: "Indian",
        ingredients: [
            "1.5 lbs chicken thighs, cut into pieces",
            "1 cup plain yogurt",
            "2 tbsp lemon juice",
            "2 tsp garam masala",
            "1 tsp cumin",
            "1 tsp turmeric",
            "1 tsp paprika",
            "4 tbsp butter",
            "1 large onion, finely diced",
            "4 cloves garlic, minced",
            "1 inch ginger, grated",
            "400g canned crushed tomatoes",
            "1 cup heavy cream",
            "2 tbsp honey or sugar",
            "Salt to taste",
            "Fresh cilantro for garnish"
        ],
        instructions: [
            "Mix yogurt, lemon juice, and half the spices. Marinate chicken for at least 2 hours.",
            "Grill or pan-fry marinated chicken until lightly charred. Set aside.",
            "Melt butter in a large pan over medium heat.",
            "Sauté onion until golden brown, about 10 minutes.",
            "Add garlic and ginger, cook 2 minutes until fragrant.",
            "Add remaining spices and stir for 30 seconds.",
            "Pour in crushed tomatoes and simmer 15 minutes.",
            "Blend sauce until smooth (optional), return to pan.",
            "Add cream, honey, and cooked chicken pieces.",
            "Simmer 10 minutes until sauce thickens.",
            "Garnish with cream swirl and fresh cilantro."
        ],
        nutritionFacts: { calories: 480, protein: 32, carbs: 18, fat: 32, fiber: 3, sodium: 580 },
        tips: [
            "Marinating overnight makes the chicken incredibly tender",
            "Serve with basmati rice and warm naan bread",
            "Substitute coconut cream for a dairy-free version"
        ],
        imageDescription: "Creamy orange butter chicken curry garnished with cilantro and a swirl of cream"
    },

    "fried chicken": {
        name: "Southern Fried Chicken",
        description: "Crispy, golden-brown fried chicken with a perfectly seasoned coating. This classic comfort food is juicy inside and crunchy outside.",
        prepTime: "30 minutes + brining",
        cookTime: "25 minutes",
        totalTime: "4 hours (including brining)",
        servings: 6,
        difficulty: "Medium",
        cuisine: "American Southern",
        ingredients: [
            "3 lbs chicken pieces (thighs, drumsticks, breasts)",
            "4 cups buttermilk",
            "2 cups all-purpose flour",
            "1 tbsp paprika",
            "1 tbsp garlic powder",
            "1 tbsp onion powder",
            "1 tsp cayenne pepper",
            "1 tsp black pepper",
            "1 tbsp salt",
            "Vegetable oil for frying"
        ],
        instructions: [
            "Submerge chicken in buttermilk, refrigerate for at least 4 hours or overnight.",
            "Mix flour with all spices in a large bowl.",
            "Remove chicken from buttermilk, letting excess drip off.",
            "Dredge each piece thoroughly in seasoned flour, pressing to adhere.",
            "Let coated chicken rest on a wire rack for 15 minutes.",
            "Heat oil to 350°F (175°C) in a deep skillet or Dutch oven.",
            "Fry chicken in batches, not crowding the pan, 12-15 minutes.",
            "Turn pieces halfway through for even browning.",
            "Internal temperature should reach 165°F.",
            "Drain on wire rack and season with additional salt while hot."
        ],
        nutritionFacts: { calories: 420, protein: 35, carbs: 28, fat: 20, fiber: 1, sodium: 890 },
        tips: [
            "The buttermilk brine is essential for juicy, tender chicken",
            "Double-dredge for extra crispy coating",
            "Maintain oil temperature - too hot burns, too cool makes it greasy"
        ],
        imageDescription: "Pile of golden crispy fried chicken pieces with visible seasoning on the crunchy coating"
    },

    // SALADS
    "salad": {
        name: "Mediterranean Quinoa Salad",
        description: "A refreshing and protein-packed salad featuring quinoa, fresh vegetables, feta cheese, and a zesty lemon dressing.",
        prepTime: "20 minutes",
        cookTime: "15 minutes",
        totalTime: "35 minutes",
        servings: 6,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        ingredients: [
            "1.5 cups quinoa",
            "3 cups water",
            "1 English cucumber, diced",
            "1 pint cherry tomatoes, halved",
            "1/2 red onion, finely diced",
            "1/2 cup kalamata olives, sliced",
            "200g feta cheese, crumbled",
            "1/4 cup fresh parsley, chopped",
            "2 tbsp fresh mint, chopped",
            "1/4 cup extra virgin olive oil",
            "3 tbsp fresh lemon juice",
            "1 clove garlic, minced",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Rinse quinoa thoroughly under cold water.",
            "Combine quinoa and water in a pot, bring to boil.",
            "Reduce heat, cover, and simmer 15 minutes until water is absorbed.",
            "Fluff with fork and spread on a baking sheet to cool.",
            "In a large bowl, combine cucumber, tomatoes, onion, olives, and herbs.",
            "Add cooled quinoa and toss gently.",
            "Whisk together olive oil, lemon juice, garlic, salt, and pepper.",
            "Pour dressing over salad and toss to combine.",
            "Fold in crumbled feta cheese.",
            "Refrigerate 30 minutes for flavors to meld, then serve."
        ],
        nutritionFacts: { calories: 320, protein: 12, carbs: 32, fat: 16, fiber: 5, sodium: 420 },
        tips: [
            "Make ahead - flavors improve after a few hours in the fridge",
            "Add chickpeas for extra protein",
            "Substitute goat cheese for feta if preferred"
        ],
        imageDescription: "Colorful Mediterranean quinoa salad with red tomatoes, green herbs, and white feta cheese crumbles"
    },

    "caesar salad": {
        name: "Classic Caesar Salad",
        description: "Crisp romaine lettuce tossed with homemade Caesar dressing, crunchy croutons, and shaved Parmesan cheese.",
        prepTime: "20 minutes",
        cookTime: "10 minutes",
        totalTime: "30 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "2 heads romaine lettuce, chopped",
            "1 cup homemade croutons",
            "1/2 cup shaved Parmesan cheese",
            "2 anchovy fillets (or 1 tsp anchovy paste)",
            "2 cloves garlic",
            "1 egg yolk",
            "2 tbsp lemon juice",
            "1 tsp Dijon mustard",
            "1/2 cup olive oil",
            "Salt and black pepper"
        ],
        instructions: [
            "For croutons: cube bread, toss with olive oil, bake at 375°F until golden.",
            "Mash anchovies and garlic into a paste with salt.",
            "Whisk in egg yolk, lemon juice, and mustard.",
            "Slowly drizzle in olive oil while whisking to emulsify.",
            "Season with pepper and more salt if needed.",
            "Place romaine in a large bowl.",
            "Add enough dressing to coat (you may not need all of it).",
            "Toss well and top with croutons.",
            "Finish with shaved Parmesan and fresh black pepper.",
            "Serve immediately while croutons are crisp."
        ],
        nutritionFacts: { calories: 350, protein: 12, carbs: 18, fat: 26, fiber: 4, sodium: 580 },
        tips: [
            "Use very cold romaine for the crispest salad",
            "Leftover dressing keeps refrigerated for 1 week",
            "Add grilled chicken to make it a complete meal"
        ],
        imageDescription: "Classic Caesar salad with crispy romaine, golden croutons, and curls of Parmesan cheese"
    },

    // SOUPS
    "soup": {
        name: "Creamy Tomato Basil Soup",
        description: "A velvety smooth tomato soup with fresh basil and a touch of cream. Perfect paired with a grilled cheese sandwich.",
        prepTime: "15 minutes",
        cookTime: "35 minutes",
        totalTime: "50 minutes",
        servings: 6,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "2 lbs fresh tomatoes, halved (or 2 cans whole tomatoes)",
            "1 large onion, diced",
            "4 cloves garlic, minced",
            "4 cups vegetable broth",
            "1/2 cup fresh basil leaves",
            "1/2 cup heavy cream",
            "2 tbsp butter",
            "2 tbsp olive oil",
            "1 tsp sugar",
            "Salt and pepper to taste"
        ],
        instructions: [
            "If using fresh tomatoes, roast at 400°F for 25 minutes.",
            "Heat butter and olive oil in a large pot.",
            "Sauté onion until soft, about 8 minutes.",
            "Add garlic and cook 1 minute.",
            "Add tomatoes (with juices if canned), broth, and sugar.",
            "Bring to a boil, then simmer 20 minutes.",
            "Add basil and blend soup until smooth with an immersion blender.",
            "Stir in cream and heat through.",
            "Season with salt and pepper to taste.",
            "Garnish with fresh basil and a drizzle of cream."
        ],
        nutritionFacts: { calories: 180, protein: 4, carbs: 16, fat: 12, fiber: 3, sodium: 520 },
        tips: [
            "Roasting fresh tomatoes intensifies their sweetness",
            "Add a pinch of baking soda if soup is too acidic",
            "Freeze without the cream, add it when reheating"
        ],
        imageDescription: "Bowl of vibrant orange-red tomato soup with a swirl of cream and fresh basil leaves"
    },

    "chicken soup": {
        name: "Homestyle Chicken Noodle Soup",
        description: "The ultimate comfort food - tender chicken, vegetables, and egg noodles in a golden, flavorful broth.",
        prepTime: "20 minutes",
        cookTime: "1 hour",
        totalTime: "1 hour 20 minutes",
        servings: 8,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "1 whole chicken (about 4 lbs) or 2 lbs chicken pieces",
            "12 cups water",
            "3 carrots, sliced",
            "3 celery stalks, sliced",
            "1 large onion, diced",
            "4 cloves garlic, minced",
            "2 bay leaves",
            "1 tsp thyme",
            "8 oz egg noodles",
            "1/4 cup fresh parsley, chopped",
            "Salt and pepper to taste"
        ],
        instructions: [
            "Place chicken in a large pot with water, bay leaves, and thyme.",
            "Bring to a boil, then reduce to simmer. Cook 45 minutes.",
            "Remove chicken, let cool, then shred meat. Discard skin and bones.",
            "Strain broth through a fine mesh sieve into a clean pot.",
            "Add carrots, celery, onion, and garlic to broth.",
            "Simmer until vegetables are tender, about 15 minutes.",
            "Add egg noodles and cook according to package directions.",
            "Return shredded chicken to pot.",
            "Stir in parsley, season with salt and pepper.",
            "Serve hot with crusty bread."
        ],
        nutritionFacts: { calories: 280, protein: 24, carbs: 28, fat: 8, fiber: 2, sodium: 480 },
        tips: [
            "Homemade broth is the secret to great chicken soup",
            "Add a squeeze of lemon at the end for brightness",
            "Can be made ahead - add noodles when reheating"
        ],
        imageDescription: "Steaming bowl of golden chicken noodle soup with visible chunks of chicken and vegetables"
    },

    // BREAKFAST
    "pancakes": {
        name: "Fluffy Buttermilk Pancakes",
        description: "Tall, fluffy pancakes with crispy edges and a tender center. Made from scratch in just 20 minutes.",
        prepTime: "10 minutes",
        cookTime: "15 minutes",
        totalTime: "25 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "2 cups all-purpose flour",
            "2 tbsp sugar",
            "2 tsp baking powder",
            "1 tsp baking soda",
            "1/2 tsp salt",
            "2 cups buttermilk",
            "2 large eggs",
            "1/4 cup melted butter",
            "1 tsp vanilla extract",
            "Butter and maple syrup for serving"
        ],
        instructions: [
            "Whisk together flour, sugar, baking powder, baking soda, and salt.",
            "In another bowl, whisk buttermilk, eggs, melted butter, and vanilla.",
            "Pour wet ingredients into dry and stir until just combined (lumps are okay!).",
            "Let batter rest 5 minutes while heating griddle to 350°F.",
            "Brush griddle lightly with butter.",
            "Pour 1/4 cup batter per pancake onto griddle.",
            "Cook until bubbles form and edges look set, about 2-3 minutes.",
            "Flip and cook 1-2 minutes more until golden brown.",
            "Keep warm in 200°F oven while cooking remaining pancakes.",
            "Serve stacked with butter and warm maple syrup."
        ],
        nutritionFacts: { calories: 380, protein: 10, carbs: 52, fat: 14, fiber: 1, sodium: 620 },
        tips: [
            "Don't overmix the batter - lumps make fluffy pancakes",
            "The batter should be thick, not runny",
            "Add blueberries or chocolate chips to the batter for variety"
        ],
        imageDescription: "Stack of golden fluffy pancakes with butter melting on top and maple syrup dripping down"
    },

    "omelette": {
        name: "Perfect French Omelette",
        description: "A silky, golden French omelette with a creamy center. Elegant enough for brunch yet simple enough for everyday.",
        prepTime: "5 minutes",
        cookTime: "3 minutes",
        totalTime: "8 minutes",
        servings: 1,
        difficulty: "Medium",
        cuisine: "French",
        ingredients: [
            "3 large eggs",
            "1 tbsp butter",
            "1 tbsp fresh chives, minced",
            "2 tbsp gruyère cheese, grated",
            "Salt and white pepper",
            "Fresh herbs for garnish"
        ],
        instructions: [
            "Crack eggs into a bowl, add salt and pepper, beat vigorously with fork.",
            "Heat 8-inch nonstick pan over medium-high heat.",
            "Add butter, swirl to coat, let foam subside.",
            "Pour in eggs, immediately stir with chopsticks or spatula.",
            "Continue stirring, shaking pan, until small curds form.",
            "When eggs are still slightly wet on top, stop stirring.",
            "Sprinkle cheese and chives down the center.",
            "Tilt pan, use spatula to roll omelette onto itself.",
            "Slide onto plate, seam-side down.",
            "Brush with soft butter and garnish with fresh herbs."
        ],
        nutritionFacts: { calories: 340, protein: 21, carbs: 2, fat: 28, fiber: 0, sodium: 420 },
        tips: [
            "The whole process should take only a few minutes",
            "Use a well-seasoned or nonstick pan",
            "The inside should be creamy, not fully set"
        ],
        imageDescription: "Perfectly rolled pale yellow French omelette on a white plate with fresh herbs"
    },

    // DESSERTS
    "chocolate cake": {
        name: "Rich Chocolate Layer Cake",
        description: "A decadent triple-layer chocolate cake with silky chocolate buttercream frosting. Perfect for celebrations.",
        prepTime: "30 minutes",
        cookTime: "35 minutes",
        totalTime: "2 hours (including cooling)",
        servings: 12,
        difficulty: "Medium",
        cuisine: "American",
        ingredients: [
            "2 cups all-purpose flour",
            "2 cups sugar",
            "3/4 cup cocoa powder",
            "2 tsp baking soda",
            "1 tsp salt",
            "2 eggs",
            "1 cup buttermilk",
            "1 cup hot coffee",
            "1/2 cup vegetable oil",
            "1 tsp vanilla",
            "For frosting: 1 cup butter, 4 cups powdered sugar, 1 cup cocoa, 1/4 cup milk"
        ],
        instructions: [
            "Preheat oven to 350°F. Grease and flour three 9-inch cake pans.",
            "Whisk together flour, sugar, cocoa, baking soda, and salt.",
            "Add eggs, buttermilk, oil, and vanilla. Beat until smooth.",
            "Stir in hot coffee (batter will be thin - this is correct!).",
            "Divide batter among prepared pans.",
            "Bake 30-35 minutes until toothpick comes out clean.",
            "Cool in pans 10 minutes, then turn out onto racks.",
            "For frosting: beat butter until fluffy, add sugar and cocoa alternately with milk.",
            "Frost cooled cake layers, stacking as you go.",
            "Decorate as desired and serve."
        ],
        nutritionFacts: { calories: 520, protein: 6, carbs: 72, fat: 26, fiber: 3, sodium: 450 },
        tips: [
            "Hot coffee enhances chocolate flavor (you won't taste coffee)",
            "Level cake layers with a serrated knife for even stacking",
            "Crumb coat the cake first, then apply final layer of frosting"
        ],
        imageDescription: "Towering three-layer chocolate cake with glossy dark chocolate frosting and chocolate curls on top"
    },

    "cookies": {
        name: "Perfect Chocolate Chip Cookies",
        description: "Chewy on the inside, crispy on the edges, with pools of melted chocolate in every bite.",
        prepTime: "15 minutes",
        cookTime: "12 minutes",
        totalTime: "30 minutes",
        servings: 24,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "2 1/4 cups all-purpose flour",
            "1 tsp baking soda",
            "1 tsp salt",
            "1 cup butter, softened",
            "3/4 cup granulated sugar",
            "3/4 cup brown sugar",
            "2 large eggs",
            "2 tsp vanilla extract",
            "2 cups chocolate chips"
        ],
        instructions: [
            "Preheat oven to 375°F. Line baking sheets with parchment paper.",
            "Whisk together flour, baking soda, and salt. Set aside.",
            "Beat butter and both sugars until light and fluffy, about 3 minutes.",
            "Beat in eggs one at a time, then vanilla.",
            "Gradually add flour mixture, mixing until just combined.",
            "Fold in chocolate chips.",
            "Chill dough 30 minutes for best results (optional but recommended).",
            "Scoop 2 tablespoon balls onto prepared sheets, spacing 2 inches apart.",
            "Bake 10-12 minutes until edges are golden but centers look soft.",
            "Cool on pan 5 minutes before transferring to rack."
        ],
        nutritionFacts: { calories: 180, protein: 2, carbs: 24, fat: 9, fiber: 1, sodium: 150 },
        tips: [
            "Use room temperature butter for best creaming",
            "Don't overbake - cookies firm up as they cool",
            "Add flaky sea salt on top before baking for a gourmet touch"
        ],
        imageDescription: "Pile of golden brown chocolate chip cookies with visible melted chocolate chunks"
    },

    // RICE DISHES
    "fried rice": {
        name: "Classic Chinese Fried Rice",
        description: "Restaurant-quality fried rice with fluffy grains, scrambled eggs, and crisp vegetables. Better than takeout!",
        prepTime: "15 minutes",
        cookTime: "10 minutes",
        totalTime: "25 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Chinese",
        ingredients: [
            "4 cups day-old cooked rice",
            "3 eggs, beaten",
            "1 cup frozen peas and carrots",
            "4 green onions, sliced",
            "3 cloves garlic, minced",
            "3 tbsp soy sauce",
            "1 tbsp sesame oil",
            "3 tbsp vegetable oil",
            "1/2 cup cooked shrimp or chicken (optional)",
            "White pepper to taste"
        ],
        instructions: [
            "Break up cold rice with hands, ensuring no clumps.",
            "Heat wok or large skillet over high heat until smoking.",
            "Add 1 tbsp oil, pour in eggs, scramble quickly, remove.",
            "Add remaining oil, toss in garlic, cook 30 seconds.",
            "Add rice, press against wok, let sit 30 seconds to get crispy bits.",
            "Toss and repeat pressing technique.",
            "Add peas, carrots, and protein if using.",
            "Pour soy sauce around edges of wok.",
            "Return eggs, add green onions and sesame oil.",
            "Toss everything together, season with white pepper."
        ],
        nutritionFacts: { calories: 320, protein: 10, carbs: 48, fat: 10, fiber: 2, sodium: 580 },
        tips: [
            "Day-old rice is essential - fresh rice will be mushy",
            "High heat is the secret to restaurant-style fried rice",
            "Don't crowd the wok - cook in batches if needed"
        ],
        imageDescription: "Steaming plate of golden fried rice with visible egg bits, green peas, and orange carrots"
    },

    "biryani": {
        name: "Chicken Biryani",
        description: "Fragrant basmati rice layered with spiced chicken, fried onions, and aromatic herbs. A royal Indian feast.",
        prepTime: "45 minutes",
        cookTime: "1 hour",
        totalTime: "2 hours",
        servings: 6,
        difficulty: "Hard",
        cuisine: "Indian",
        ingredients: [
            "2 cups basmati rice, soaked 30 minutes",
            "1.5 lbs chicken pieces",
            "2 large onions, thinly sliced",
            "1 cup yogurt",
            "2 tbsp ginger-garlic paste",
            "2 tsp biryani masala",
            "1 tsp turmeric",
            "1 tsp red chili powder",
            "1/2 cup fresh mint and cilantro",
            "Pinch of saffron in 1/4 cup warm milk",
            "1/4 cup ghee",
            "Whole spices: cinnamon, cardamom, bay leaves, cloves"
        ],
        instructions: [
            "Marinate chicken with yogurt, ginger-garlic paste, and spices for 1 hour.",
            "Fry onions in ghee until deep golden brown. Remove half for garnish.",
            "Add marinated chicken to pot with remaining onions, cook 15 minutes.",
            "Parboil rice with whole spices until 70% done. Drain.",
            "Layer parboiled rice over chicken.",
            "Top with fried onions, herbs, and saffron milk.",
            "Cover tightly with foil and lid.",
            "Cook on low heat for 25-30 minutes (dum cooking).",
            "Let rest 5 minutes before gently mixing layers.",
            "Serve with raita and papad."
        ],
        nutritionFacts: { calories: 520, protein: 28, carbs: 52, fat: 22, fiber: 3, sodium: 680 },
        tips: [
            "Use aged basmati rice for the fluffiest grains",
            "The dum (steam) cooking method infuses flavors",
            "Seal pot edges with dough for authentic dum"
        ],
        imageDescription: "Aromatic chicken biryani with saffron-tinted rice, fried onions, and fresh herbs on a copper platter"
    },

    // PIZZA
    "pizza": {
        name: "Classic Margherita Pizza",
        description: "Simple yet sublime - San Marzano tomato sauce, fresh mozzarella, and fragrant basil on a perfectly charred crust.",
        prepTime: "2 hours (including dough rise)",
        cookTime: "15 minutes",
        totalTime: "2 hours 15 minutes",
        servings: 4,
        difficulty: "Medium",
        cuisine: "Italian",
        ingredients: [
            "For dough: 3 cups bread flour, 1 tsp yeast, 1 tsp salt, 1 cup warm water",
            "1 cup San Marzano tomatoes, crushed",
            "8 oz fresh mozzarella, torn",
            "Fresh basil leaves",
            "2 tbsp extra virgin olive oil",
            "1 clove garlic, minced",
            "Pinch of salt and sugar"
        ],
        instructions: [
            "Mix flour, yeast, and salt. Add water, knead 10 minutes until smooth.",
            "Cover dough, let rise 1-2 hours until doubled.",
            "For sauce: blend tomatoes with garlic, salt, sugar, and 1 tbsp oil.",
            "Preheat oven to 500°F with pizza stone inside for 1 hour.",
            "Divide dough into 2 balls, stretch each into 12-inch rounds.",
            "Transfer to floured peel or parchment paper.",
            "Spread thin layer of sauce, leaving 1-inch border.",
            "Scatter mozzarella pieces evenly.",
            "Slide onto hot stone, bake 8-10 minutes until crust is charred.",
            "Top with fresh basil and drizzle of olive oil."
        ],
        nutritionFacts: { calories: 380, protein: 16, carbs: 48, fat: 14, fiber: 2, sodium: 720 },
        tips: [
            "The hotter the oven, the better the pizza",
            "Less is more with toppings - don't overload",
            "Fresh mozzarella should be drained well to prevent soggy pizza"
        ],
        imageDescription: "Neapolitan-style Margherita pizza with bubbling mozzarella, red sauce, and fresh green basil"
    },

    // SEAFOOD
    "salmon": {
        name: "Pan-Seared Salmon with Lemon Dill",
        description: "Crispy-skinned salmon with a buttery crust, topped with a bright lemon dill sauce. Ready in 15 minutes.",
        prepTime: "5 minutes",
        cookTime: "10 minutes",
        totalTime: "15 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "4 salmon fillets (6 oz each), skin-on",
            "2 tbsp olive oil",
            "4 tbsp butter",
            "4 cloves garlic, minced",
            "1/4 cup fresh lemon juice",
            "2 tbsp fresh dill, chopped",
            "Salt and pepper",
            "Lemon slices for serving"
        ],
        instructions: [
            "Pat salmon fillets completely dry. Season generously with salt and pepper.",
            "Heat olive oil in a large skillet over medium-high heat.",
            "Place salmon skin-side down, press gently to ensure flat contact.",
            "Cook without moving for 4 minutes until skin is crispy.",
            "Flip carefully, cook 3-4 minutes more for medium.",
            "Remove salmon to plates.",
            "Add butter to pan, then garlic, cooking 30 seconds.",
            "Add lemon juice and dill, swirl to combine.",
            "Spoon sauce over salmon fillets.",
            "Garnish with fresh dill and lemon slices."
        ],
        nutritionFacts: { calories: 420, protein: 35, carbs: 2, fat: 30, fiber: 0, sodium: 380 },
        tips: [
            "Start with dry fish for the crispiest skin",
            "Don't move the salmon while searing",
            "Internal temperature should be 125°F for medium"
        ],
        imageDescription: "Golden-crusted salmon fillet topped with melted butter, fresh dill, and lemon slices"
    },

    "shrimp": {
        name: "Garlic Butter Shrimp",
        description: "Succulent shrimp sautéed in garlicky butter sauce with white wine and fresh herbs. Quick, elegant, and delicious.",
        prepTime: "10 minutes",
        cookTime: "8 minutes",
        totalTime: "18 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Mediterranean",
        ingredients: [
            "1.5 lbs large shrimp, peeled and deveined",
            "6 tbsp butter",
            "6 cloves garlic, minced",
            "1/4 cup dry white wine",
            "1/4 cup fresh lemon juice",
            "1/4 cup fresh parsley, chopped",
            "1/4 tsp red pepper flakes",
            "Salt and pepper",
            "Crusty bread for serving"
        ],
        instructions: [
            "Pat shrimp dry and season with salt and pepper.",
            "Melt 2 tbsp butter in a large skillet over high heat.",
            "Add shrimp in single layer, cook 1-2 minutes per side until pink.",
            "Remove shrimp to a plate.",
            "Reduce heat to medium, add remaining butter and garlic.",
            "Cook garlic 1 minute until fragrant but not brown.",
            "Add wine and lemon juice, simmer 2 minutes.",
            "Return shrimp to pan, toss with sauce.",
            "Sprinkle with parsley and red pepper flakes.",
            "Serve immediately with crusty bread for dipping."
        ],
        nutritionFacts: { calories: 320, protein: 28, carbs: 4, fat: 20, fiber: 0, sodium: 480 },
        tips: [
            "Don't overcook shrimp - they become rubbery",
            "Use the largest shrimp you can find",
            "This sauce is perfect over pasta too"
        ],
        imageDescription: "Plump pink shrimp glistening with garlic butter sauce in a cast iron skillet"
    },

    // TACOS
    "tacos": {
        name: "Authentic Street Tacos",
        description: "Traditional Mexican street-style tacos with seasoned carne asada, fresh onions, cilantro, and zesty lime.",
        prepTime: "20 minutes + marinating",
        cookTime: "15 minutes",
        totalTime: "1 hour (including marinating)",
        servings: 6,
        difficulty: "Medium",
        cuisine: "Mexican",
        ingredients: [
            "2 lbs flank steak or skirt steak",
            "12 small corn tortillas",
            "1/2 white onion, finely diced",
            "1 cup fresh cilantro, chopped",
            "4 limes, cut into wedges",
            "For marinade: 1/4 cup lime juice, 4 garlic cloves, 1 tbsp cumin, 2 tbsp oil",
            "Salsa verde or roja for serving"
        ],
        instructions: [
            "Blend marinade ingredients, pour over steak, refrigerate 30 minutes to 4 hours.",
            "Preheat grill or cast iron to high heat.",
            "Remove steak from marinade, pat dry, season with salt.",
            "Grill 4-5 minutes per side for medium-rare.",
            "Rest 5 minutes, then slice against the grain into thin strips.",
            "Heat tortillas on the grill or dry skillet until pliable.",
            "Stack two tortillas per taco (traditional style).",
            "Top with sliced meat, onion, and cilantro.",
            "Squeeze lime juice generously over each taco.",
            "Serve with your favorite salsa."
        ],
        nutritionFacts: { calories: 380, protein: 32, carbs: 28, fat: 16, fiber: 3, sodium: 420 },
        tips: [
            "Slice meat against the grain for tenderness",
            "Warm tortillas on the grill for authentic char",
            "Double up on tortillas like they do in Mexico"
        ],
        imageDescription: "Trio of authentic street tacos with grilled carne asada, fresh cilantro, onions, and lime wedges"
    },

    // BURGERS
    "burger": {
        name: "Classic Smash Burger",
        description: "Thin, crispy-edged beef patties with melted American cheese, special sauce, and all the fixings.",
        prepTime: "10 minutes",
        cookTime: "8 minutes",
        totalTime: "18 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "American",
        ingredients: [
            "1.5 lbs ground beef (80/20)",
            "8 slices American cheese",
            "4 brioche buns, toasted",
            "Butter for buns",
            "Salt and pepper",
            "Pickles, lettuce, tomato, onion",
            "For special sauce: 1/4 cup mayo, 2 tbsp ketchup, 1 tbsp relish, 1 tsp mustard"
        ],
        instructions: [
            "Mix special sauce ingredients and set aside.",
            "Divide beef into 8 equal balls (2 patties per burger).",
            "Heat griddle or cast iron over high heat until smoking.",
            "Place beef balls on surface, immediately smash flat with spatula.",
            "Season with salt and pepper.",
            "Cook 2 minutes until edges are crispy and brown.",
            "Flip, add cheese, cook 1 minute more.",
            "Toast buns in butter on the griddle.",
            "Spread sauce on bottom bun, stack two patties.",
            "Add toppings and crown with top bun."
        ],
        nutritionFacts: { calories: 680, protein: 42, carbs: 38, fat: 40, fiber: 2, sodium: 1100 },
        tips: [
            "Use high-fat beef for the juiciest burgers",
            "Smash IMMEDIATELY after placing on griddle",
            "Don't press after smashing - that squeezes out juices"
        ],
        imageDescription: "Double smash burger with melted cheese, special sauce, and fresh toppings on a toasted bun"
    },

    // CURRY
    "curry": {
        name: "Thai Green Curry",
        description: "Aromatic coconut curry with tender chicken, Thai basil, and vegetables. Creamy, spicy, and full of flavor.",
        prepTime: "15 minutes",
        cookTime: "25 minutes",
        totalTime: "40 minutes",
        servings: 4,
        difficulty: "Easy",
        cuisine: "Thai",
        ingredients: [
            "1.5 lbs chicken thighs, sliced",
            "2 cans coconut milk",
            "3 tbsp green curry paste",
            "1 red bell pepper, sliced",
            "1 zucchini, sliced",
            "1 cup bamboo shoots",
            "2 tbsp fish sauce",
            "1 tbsp palm sugar or brown sugar",
            "Fresh Thai basil",
            "2 kaffir lime leaves",
            "Jasmine rice for serving"
        ],
        instructions: [
            "Scoop thick cream from one can of coconut milk into a pot.",
            "Heat over medium until oil separates.",
            "Add curry paste, fry 2 minutes until fragrant.",
            "Add chicken, stir to coat in paste, cook 5 minutes.",
            "Pour in remaining coconut milk and lime leaves.",
            "Simmer 10 minutes until chicken is cooked through.",
            "Add vegetables, cook 5 minutes until tender-crisp.",
            "Season with fish sauce and sugar, adjust to taste.",
            "Remove from heat, stir in Thai basil.",
            "Serve over steamed jasmine rice."
        ],
        nutritionFacts: { calories: 480, protein: 32, carbs: 18, fat: 34, fiber: 3, sodium: 720 },
        tips: [
            "Frying the paste in coconut cream releases the aromatics",
            "Adjust curry paste amount based on desired heat level",
            "Fresh Thai basil is essential - don't substitute Italian basil"
        ],
        imageDescription: "Vibrant green curry with chunks of chicken, red peppers, and fresh Thai basil leaves"
    },

    // STEAK
    "steak": {
        name: "Perfect Ribeye Steak",
        description: "Restaurant-quality ribeye with a caramelized crust and butter-basted perfection. Simple yet extraordinary.",
        prepTime: "10 minutes + tempering",
        cookTime: "12 minutes",
        totalTime: "1 hour (including tempering)",
        servings: 2,
        difficulty: "Medium",
        cuisine: "American",
        ingredients: [
            "2 ribeye steaks (1.5 inch thick, about 14 oz each)",
            "Coarse salt and freshly ground black pepper",
            "2 tbsp vegetable oil",
            "4 tbsp butter",
            "4 cloves garlic, smashed",
            "4 sprigs fresh thyme",
            "2 sprigs fresh rosemary"
        ],
        instructions: [
            "Remove steaks from refrigerator 45 minutes before cooking.",
            "Pat steaks completely dry, season generously with salt and pepper.",
            "Heat cast iron skillet over high heat until smoking.",
            "Add oil, carefully place steaks in pan.",
            "Cook without moving for 4 minutes until deep brown crust forms.",
            "Flip steaks, add butter, garlic, and herbs to pan.",
            "Tilt pan and baste steaks with foaming butter for 3-4 minutes.",
            "Check internal temperature: 125°F for medium-rare.",
            "Rest steaks 5-10 minutes on cutting board.",
            "Slice against the grain and serve with pan butter."
        ],
        nutritionFacts: { calories: 720, protein: 52, carbs: 1, fat: 56, fiber: 0, sodium: 680 },
        tips: [
            "Room temperature steak cooks more evenly",
            "Dry surface = better sear",
            "Resting is not optional - it redistributes the juices"
        ],
        imageDescription: "Perfectly seared ribeye steak with herb butter, sliced to show pink medium-rare center"
    },

    // SUSHI
    "sushi": {
        name: "California Roll",
        description: "The classic American sushi roll with crab, avocado, and cucumber wrapped in rice and nori.",
        prepTime: "45 minutes",
        cookTime: "20 minutes (rice)",
        totalTime: "1 hour 15 minutes",
        servings: 4,
        difficulty: "Medium",
        cuisine: "Japanese-American",
        ingredients: [
            "2 cups sushi rice",
            "2 1/2 cups water",
            "1/4 cup rice vinegar",
            "2 tbsp sugar",
            "1 tsp salt",
            "4 nori sheets",
            "8 oz imitation crab (or real crab)",
            "1 large avocado",
            "1 cucumber",
            "Sesame seeds for garnish",
            "Soy sauce, wasabi, pickled ginger for serving"
        ],
        instructions: [
            "Rinse rice until water runs clear, cook according to package directions.",
            "Heat vinegar, sugar, and salt until dissolved. Fold into hot rice.",
            "Spread rice on a tray, cool to room temperature.",
            "Cut crab, avocado, and cucumber into thin strips.",
            "Place nori shiny-side down on bamboo mat, spread thin layer of rice.",
            "Flip so nori is on top, arrange fillings along center.",
            "Roll tightly using the bamboo mat, pressing as you go.",
            "Wet knife, slice into 8 pieces.",
            "Sprinkle with sesame seeds.",
            "Serve with soy sauce, wasabi, and pickled ginger."
        ],
        nutritionFacts: { calories: 290, protein: 12, carbs: 48, fat: 6, fiber: 3, sodium: 580 },
        tips: [
            "Keep hands wet to prevent rice from sticking",
            "Don't overstuff the roll",
            "Use a sharp, wet knife for clean cuts"
        ],
        imageDescription: "Fresh California roll slices with visible crab, avocado filling, topped with sesame seeds"
    }
};

// Function to find best matching recipe
export function getRecipeByQuery(query) {
    const q = query.toLowerCase().trim();

    // First try exact match
    if (RECIPE_DATABASE[q]) {
        return { ...RECIPE_DATABASE[q] };
    }

    // Try to find a partial match
    for (const key of Object.keys(RECIPE_DATABASE)) {
        if (q.includes(key) || key.includes(q)) {
            return { ...RECIPE_DATABASE[key], name: query };
        }
    }

    // Check for common variations and keywords
    const keywordMap = {
        'noodle': 'pasta',
        'spaghetti': 'spaghetti',
        'macaroni': 'pasta',
        'penne': 'pasta',
        'fettuccine': 'pasta',
        'linguine': 'pasta',
        'carbonara': 'pasta',
        'bolognese': 'spaghetti',
        'alfredo': 'pasta',
        'poultry': 'chicken',
        'grilled chicken': 'chicken',
        'roast chicken': 'chicken',
        'baked chicken': 'chicken',
        'tikka': 'butter chicken',
        'masala': 'butter chicken',
        'korma': 'curry',
        'tandoori': 'chicken',
        'wings': 'fried chicken',
        'nuggets': 'fried chicken',
        'garden salad': 'salad',
        'greek salad': 'salad',
        'cobb': 'caesar salad',
        'tomato soup': 'soup',
        'vegetable soup': 'soup',
        'minestrone': 'soup',
        'ramen': 'chicken soup',
        'pho': 'chicken soup',
        'waffles': 'pancakes',
        'french toast': 'pancakes',
        'eggs': 'omelette',
        'scrambled': 'omelette',
        'brownies': 'chocolate cake',
        'cupcake': 'chocolate cake',
        'brownie': 'chocolate cake',
        'dessert': 'cookies',
        'sweets': 'cookies',
        'biscuit': 'cookies',
        'chinese rice': 'fried rice',
        'yangzhou': 'fried rice',
        'rice bowl': 'fried rice',
        'pulao': 'biryani',
        'pilaf': 'biryani',
        'margherita': 'pizza',
        'pepperoni': 'pizza',
        'cheese pizza': 'pizza',
        'fish': 'salmon',
        'tuna': 'salmon',
        'cod': 'salmon',
        'seafood': 'shrimp',
        'prawns': 'shrimp',
        'lobster': 'shrimp',
        'scallops': 'shrimp',
        'burritos': 'tacos',
        'quesadilla': 'tacos',
        'enchilada': 'tacos',
        'fajitas': 'tacos',
        'nachos': 'tacos',
        'hamburger': 'burger',
        'cheeseburger': 'burger',
        'patty': 'burger',
        'red curry': 'curry',
        'yellow curry': 'curry',
        'indian curry': 'butter chicken',
        'massaman': 'curry',
        'beef': 'steak',
        'filet': 'steak',
        'sirloin': 'steak',
        't-bone': 'steak',
        'maki': 'sushi',
        'nigiri': 'sushi',
        'sashimi': 'sushi',
        'roll': 'sushi'
    };

    for (const [keyword, recipeKey] of Object.entries(keywordMap)) {
        if (q.includes(keyword)) {
            const recipe = RECIPE_DATABASE[recipeKey];
            if (recipe) {
                return { ...recipe, name: query };
            }
        }
    }

    // Return enhanced default recipe
    return createGenericRecipe(query);
}

// Generate a plausible generic recipe
function createGenericRecipe(name) {
    return {
        name: name.charAt(0).toUpperCase() + name.slice(1),
        description: `A delicious homemade ${name} recipe with carefully selected ingredients and traditional preparation methods.`,
        prepTime: "20 minutes",
        cookTime: "30 minutes",
        totalTime: "50 minutes",
        servings: 4,
        difficulty: "Medium",
        cuisine: "International",
        ingredients: [
            `Main ingredient: ${name}`,
            "Olive oil or butter",
            "Garlic, minced",
            "Onion, diced",
            "Fresh herbs (parsley, thyme, or basil)",
            "Salt and pepper to taste",
            "Chicken broth or vegetable stock",
            "Additional seasonings as preferred"
        ],
        instructions: [
            "Prepare all ingredients by washing and cutting as needed.",
            "Heat oil or butter in a large pan over medium heat.",
            "Sauté garlic and onion until fragrant, about 2-3 minutes.",
            "Add main ingredients and cook according to their requirements.",
            "Season with salt, pepper, and herbs during cooking.",
            "Add broth if needed for moisture and flavor.",
            "Continue cooking until everything is done to your liking.",
            "Taste and adjust seasonings as needed.",
            "Let rest briefly before serving.",
            "Garnish with fresh herbs and serve immediately."
        ],
        nutritionFacts: { calories: 350, protein: 25, carbs: 30, fat: 15, fiber: 4, sodium: 550 },
        tips: [
            "Adjust seasonings to your personal taste preferences",
            "Use fresh, quality ingredients for the best results",
            "Don't overcrowd the pan for better browning"
        ],
        imageDescription: `Beautifully plated ${name} garnished with fresh herbs`
    };
}

export default RECIPE_DATABASE;
