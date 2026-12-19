var meals = [
  {
    name: "Mediterranean Quinoa Bowl",
    description: "Healthy bowl with quinoa, vegetables, and tahini dressing",
    image: "images/meal1.png",
    rating: "4.5",
    reviews: "(156 reviews)",
    difficulty: "Easy",
    cuisine: "Mediterranean",
    prepTime: "20 min",
    cookTime: "35 min",
    servings: "2 people",
    isExtendedTime: true,
    ingredients: [
      "1 cup quinoa",
      "Cherry tomatoes, halved",
      "Cucumber, diced",
      "Red onion, sliced",
      "Kalamata olives",
      "Feta cheese, crumbled",
      "Fresh parsley",
      "Tahini dressing"
    ],
    instructions: [
      "Rinse quinoa thoroughly. Cook according to package directions, usually 15 minutes.",
      "While quinoa cooks, prepare all vegetables and set aside.",
      "For tahini dressing: mix tahini, lemon juice, garlic, and water until smooth.",
      "Fluff cooked quinoa with a fork and let cool slightly.",
      "Arrange quinoa in bowls. Top with tomatoes, cucumber, onion, and olives.",
      "Sprinkle with feta cheese and fresh parsley. Drizzle with tahini dressing."
    ],
    nutrition: {
      calories: "480 kcal",
      protein: "18g",
      carbs: "58g",
      fat: "20g",
      fiber: "10g",
      sodium: "540mg"
    },
    tips: [
      "Rinse quinoa well to remove bitter coating",
      "Let quinoa cool before adding fresh ingredients",
      "Make extra tahini dressing - it keeps well in the fridge",
      "Add grilled chicken or chickpeas for extra protein"
    ]
  },
  {
    name: "Creamy Garlic Tuscan Chicken",
    description: "Juicy pan-seared chicken breasts in a rich sun-dried tomato and spinach cream sauce",
    image: "images/meal2.png",
    rating: "4.8",
    reviews: "(240 reviews)",
    difficulty: "Medium",
    cuisine: "Italian",
    prepTime: "15 min",
    cookTime: "25 min",
    servings: "4 people",
    isExtendedTime: false,
    ingredients: [
      "4 boneless skinless chicken breasts",
      "1 cup heavy cooking cream",
      "1/2 cup chicken broth",
      "1 tsp garlic powder & Italian seasoning",
      "1 cup fresh spinach",
      "1/2 cup sun-dried tomatoes",
      "1/2 cup grated Parmesan cheese"
    ],
    instructions: [
      "Season chicken breasts with salt, pepper, garlic powder, and Italian seasoning.",
      "Sear chicken in olive oil over medium-high heat for 5 minutes per side until golden.",
      "Remove chicken and set aside. In the same pan, add broth, cream, and Parmesan.",
      "Simmer sauce for 3 minutes, then stir in spinach and sun-dried tomatoes.",
      "Return chicken to the pan and simmer for another 5 minutes until cooked through."
    ],
    nutrition: {
      calories: "560 kcal",
      protein: "42g",
      carbs: "9g",
      fat: "38g",
      fiber: "2g",
      sodium: "680mg"
    },
    tips: [
      "Pound chicken to an even thickness so it cooks uniformly",
      "Use freshly grated Parmesan for a smoother, non-grainy sauce",
      "Serve over pasta, mashed potatoes, or steamed rice"
    ]
  },
  {
    name: "Classic Beef Tacos",
    description: "Crispy taco shells loaded with spiced ground beef, fresh salsa, and cheddar cheese",
    image: "images/meal3.png",
    rating: "4.7",
    reviews: "(312 reviews)",
    difficulty: "Easy",
    cuisine: "Mexican",
    prepTime: "15 min",
    cookTime: "15 min",
    servings: "3 people",
    isExtendedTime: false,
    ingredients: [
      "500g ground beef",
      "1 packet taco seasoning",
      "8 crunchy taco shells",
      "1 cup shredded lettuce",
      "1 cup diced tomatoes",
      "1 cup shredded cheddar cheese",
      "Sour cream & fresh cilantro"
    ],
    instructions: [
      "Brown ground beef in a skillet over medium heat, draining excess fat.",
      "Stir in taco seasoning and 1/2 cup water; simmer for 5 minutes.",
      "Warm taco shells in the oven according to package instructions.",
      "Fill each shell with seasoned beef, lettuce, tomatoes, and cheese.",
      "Top with sour cream and cilantro before serving."
    ],
    nutrition: {
      calories: "490 kcal",
      protein: "28g",
      carbs: "34g",
      fat: "26g",
      fiber: "4g",
      sodium: "710mg"
    },
    tips: [
      "Bake empty shells for 3 minutes for extra crunch",
      "Add a squeeze of fresh lime juice right before serving",
      "Swap beef for black beans for a vegetarian version"
    ]
  }
];

var currentIndex = -1;

function displayMeal(index) {
  var meal = meals[index];


  document.getElementById("mealImage").src = meal.image;
  document.getElementById("mealRating").innerText = meal.rating;
  document.getElementById("mealReviews").innerText = meal.reviews;
  document.getElementById("mealPrepTime").innerText = meal.prepTime;
  document.getElementById("mealCookTime").innerText = meal.cookTime;
  document.getElementById("mealServings").innerText = meal.servings;
  document.getElementById("mealDifficulty").innerText = meal.difficulty;
  document.getElementById("mealCuisine").innerText = meal.cuisine;
  document.getElementById("mealName").innerText = meal.name;
  document.getElementById("mealDescription").innerText = meal.description;


  var alertBox = document.getElementById("extendedTimeAlert");
  if (meal.isExtendedTime) {
    alertBox.classList.remove("d-none");
    alertBox.classList.add("d-flex");
  } else {
    alertBox.classList.remove("d-flex");
    alertBox.classList.add("d-none");
  }


  var ingredientsHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingredientsHTML += `
      <div class="d-flex align-items-center gap-3 mb-2">
        <span class="ingredient-circle">${i + 1}</span>
        <span class="text-dark small">${meal.ingredients[i]}</span>
      </div>`;
  }
  document.getElementById("ingredientsList").innerHTML = ingredientsHTML;


  var instructionsHTML = "";
  for (var j = 0; j < meal.instructions.length; j++) {
    instructionsHTML += `
      <div class="d-flex align-items-start gap-3">
        <span class="instruction-square">${j + 1}</span>
        <p class="mb-0 text-dark small pt-1">${meal.instructions[j]}</p>
      </div>`;
  }
  document.getElementById("instructionsList").innerHTML = instructionsHTML;


  document.getElementById("nutritionGrid").innerHTML = `
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-fire text-danger me-2"></i> Calories</span>
        <strong>${meal.nutrition.calories}</strong>
      </div>
    </div>
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-dumbbell text-primary me-2"></i> Protein</span>
        <strong>${meal.nutrition.protein}</strong>
      </div>
    </div>
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-wheat-awn text-warning me-2"></i> Carbohydrates</span>
        <strong>${meal.nutrition.carbs}</strong>
      </div>
    </div>
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-droplet text-danger me-2"></i> Fat</span>
        <strong>${meal.nutrition.fat}</strong>
      </div>
    </div>
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-seedling text-success me-2"></i> Fiber</span>
        <strong>${meal.nutrition.fiber}</strong>
      </div>
    </div>
    <div class="col-md-6">
      <div class="nutrition-card d-flex justify-content-between align-items-center">
        <span><i class="fa-solid fa-cube text-info me-2"></i> Sodium</span>
        <strong>${meal.nutrition.sodium}</strong>
      </div>
    </div>`;


  var tipsHTML = "";
  for (var k = 0; k < meal.tips.length; k++) {
    tipsHTML += `
      <div class="tip-card d-flex align-items-center gap-3">
        <span class="tip-icon"><i class="fa-solid fa-check"></i></span>
        <span class="text-dark small">${meal.tips[k]}</span>
      </div>`;
  }
  document.getElementById("tipsList").innerHTML = tipsHTML;
}

function getRandomMeal() {
  var randomIndex;
  do {
    randomIndex = Math.floor(Math.random() * meals.length);
  } while (randomIndex === currentIndex && meals.length > 1);

  currentIndex = randomIndex;
  displayMeal(currentIndex);
}


displayMeal(0);
currentIndex = 0;

document.querySelectorAll('#recipeTabs .nav-link').forEach(function (btn) {
  btn.style.cursor = "pointer";
  btn.addEventListener('click', function () {
    document.querySelectorAll('#recipeTabs .nav-link').forEach(function (b) {
      b.classList.remove('active');
    });
    this.classList.add('active');

    document.querySelectorAll('#recipeTabsContent .tab-pane').forEach(function (pane) {
      pane.classList.remove('show', 'active');
    });

    var targetId = this.getAttribute('data-bs-target');
    document.querySelector(targetId).classList.add('show', 'active');
  });
});