// 1. Data Structure (Your JSON)
const recipeData = [
    {
        name: "Vegetable Pasta",
        diet: "Vegetarian",
        time: "20",
        servings: 2,
        ingredients: ["200g Pasta", "1 cup Veggies", "2 tbsp Sauce"],
        steps: ["Boil pasta", "Sauté veggies", "Mix together"]
    },
    // Add more recipes here...
];

// 2. Filter Function (Best for User Experience)
function filterRecipes(dietType) {
    const filtered = dietType === 'All' 
        ? recipeData 
        : recipeData.filter(r => r.diet === dietType);
    renderRecipes(filtered);
}

// 3. Serving Calculator (Pro Feature)
function updateServings(factor) {
    const currentServings = parseInt(document.getElementById('serving-count').innerText);
    const newServings = currentServings + factor;
    if(newServings < 1) return;
    
    document.getElementById('serving-count').innerText = newServings;
    // Logic to update ingredient quantities dynamically...
}