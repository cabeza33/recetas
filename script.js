document.addEventListener('DOMContentLoaded', () => {
    const suggestRecipeBtn = document.getElementById('suggest-recipe-btn');
    const recipeDisplay = document.getElementById('recipe-display');

    suggestRecipeBtn.addEventListener('click', fetchRandomRecipe);

    async function fetchRandomRecipe() {
        recipeDisplay.innerHTML = '<p>Cargando receta...</p>';
        try {
            const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const data = await response.json();
            const recipe = data.meals ? data.meals[0] : null;

            if (recipe) {
                displayRecipe(recipe);
            } else {
                recipeDisplay.innerHTML = '<p>No se pudo encontrar una receta. Inténtalo de nuevo.</p>';
            }
        } catch (e) {
            recipeDisplay.innerHTML = `<p style="color: red;">Error al cargar la receta: ${e.message}</p>`;
            console.error("Error fetching recipe:", e);
        }
    }

    function displayRecipe(recipe) {
        let ingredientsList = '';
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== '') {
                ingredientsList += `<li>${ingredient} - ${measure}</li>`;
            }
        }

        recipeDisplay.innerHTML = `
            <h2>${recipe.strMeal}</h2>
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}">
            <h3>Ingredientes:</h3>
            <ul>${ingredientsList}</ul>
            <h3>Instrucciones:</h3>
            <p>${recipe.strInstructions}</p>
        `;
    }

    // Fetch a recipe on initial load
    fetchRandomRecipe();
});
