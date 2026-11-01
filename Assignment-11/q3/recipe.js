
const API_URL = "https://dummyjson.com/recipes";

const container = document.getElementById("recipeContainer");
const status = document.getElementById("status");


async function getRecipes() {

    try {

        status.textContent = "Loading recipes...";

        // Send GET request
        const response = await fetch(API_URL);

        console.log("Status Code:", response.status);

        // Check response
        if (!response.ok) {
            throw new Error("Something went wrong!");
        }

        // Convert response into JSON
        const data = await response.json();

        const recipes = data.recipes;

        // Display first six recipes
        const sixRecipes = recipes.slice(0, 6);

        status.textContent = "Recipes loaded successfully!";

        sixRecipes.forEach((recipe) => {

            const card = document.createElement("div");
            card.className = "recipe-card";

            card.innerHTML = `
                <img src="${recipe.image}" alt="${recipe.name}">

                <h3>${recipe.name}</h3>

                <p>Cuisine: ${recipe.cuisine}</p>

                <p>Preparation Time: ${recipe.prepTimeMinutes} minutes</p>

                <button>Show Ingredients</button>

                <div class="ingredients" style="display:none;">
                    <h4>Ingredients:</h4>
                    <ul>
                        ${recipe.ingredients.map(item => `<li>${item}</li>`).join("")}
                    </ul>
                </div>
            `;

            // Get button and ingredients section
            const button = card.querySelector("button");
            const ingredients = card.querySelector(".ingredients");

            // Show ingredients when button is clicked
            button.addEventListener("click", function() {

                if (ingredients.style.display === "none") {
                    ingredients.style.display = "block";
                    button.textContent = "Hide Ingredients";
                }
                else {
                    ingredients.style.display = "none";
                    button.textContent = "Show Ingredients";
                }

            });

            container.appendChild(card);

        });

    }
    catch (error) {

        console.log(error);
        status.textContent = "Error loading recipes!";

    }
}

// Call function
getRecipes();
