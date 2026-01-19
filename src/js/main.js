// const links = document.querySelectorAll(".nav-link");
// const allSections = document.querySelectorAll("section");

// links.forEach((link) => {
//   link.addEventListener("click", function () {
//     allSections.forEach((sec)=>{
//         sec.classList.add("hidden")
//     })
//     document.getElementById(link.getAttribute("data-section")).classList.remove("hidden")
//   });
// });

//toggle sidebar page

const links = document.querySelectorAll(".nav-link");
const allSections = document.querySelectorAll("section");

links.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    allSections.forEach((sec) => {
      sec.classList.add("hidden");
    });

    const sectionsAttr = link.getAttribute("data-section");
    if (sectionsAttr) {
      const sectionId = sectionsAttr.split(",").map((sec) => sec.trim());
      sectionId.forEach((id) => {
        const section = document.getElementById(id);
        if (section) section.classList.remove("hidden");
      });
    }
  });
});

// areas function
const areasGrid = document.getElementById("search-filters-section");
document.getElementById("all-btn").addEventListener("click", () => {
  getRecipes();
});

getareas();
async function getareas() {
  try {
    let res = await fetch("https://nutriplan-api.vercel.app/api/meals/areas");
    let data = await res.json();
    console.log(data.results);
    const first11area = data.results.slice(0, 10);
    displayAreas(first11area);
  } catch (error) {
    console.error("error areas data ", error);
  }
}

//display areas function
function displayAreas(areas) {
  let cartona = ``;
  for (let i = 0; i < areas.length; i++) {
    cartona += `
        <button
              class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >

              ${areas[i].name}
            </button>
        `;
  }

  document.getElementById("meals-areas").innerHTML = cartona;

  document.querySelectorAll(".area-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const area = btn.dataset.area;
      getMealByArea(area);
    });
  });
}

//function getMealByArea
async function getMealByArea(area) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?area=${area}&page=1&limit=25`,
    );
    let data = await res.json();

    displayRecipes(data.results);
  } catch (error) {
    console.error("error area api", error);
  }
}

// categories function
const categoiesGrid = document.getElementById("meal-categories-section");

getCategoies();
async function getCategoies() {
  try {
    let res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/categories",
    );
    let data = await res.json();
    console.log(data.results);
    const first12Categoie = data.results.slice(0, 12);
    displayCategories(first12Categoie);
  } catch (error) {
    console.error("error categories data ", error);
  }
}

// display categories function
const categoryIcons = {
  Beef: "fa-drumstick-bite",
  Chicken: "fa-drumstick-bite",
  Seafood: "fa-fish",
  Pasta: "fa-bowl-food",
  Dessert: "fa-ice-cream",
  Breakfast: "fa-mug-hot",
  Vegetarian: "fa-leaf",
  Vegan: "fa-seedling",
};

function displayCategories(categories) {
  let cartona = "";

  for (let i = 0; i < categories.length; i++) {
    const icon = categoryIcons[categories[i].name] || "fa-utensils";

    cartona += `
      <div
        class="category-card bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
        data-category="${categories[i].name}"
      >
        <div class="flex items-center gap-2.5">
          <div
            class="text-white w-9 h-9 bg-gradient-to-br from-emerald-400 to-green-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
          >
            <i class="fa-solid ${icon}"></i>
          </div>
          <div>
            <h3 class="text-sm font-bold text-gray-900">
              ${categories[i].name}
            </h3>
          </div>
        </div>
      </div>
    `;
  }

  document.getElementById("categories-grid").innerHTML = cartona;

  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.dataset.category;
      getMealsByCategory(category);
    });
  });
}

// function getMealsByCategory
async function getMealsByCategory(category) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${category}&page=1&limit=25`,
    );
    let data = await res.json();

    displayRecipes(data.results);
  } catch (error) {
    console.error("error meals by category", error);
  }
}

// All Recipes
const allRecipes = document.getElementById("all-recipes-section");
const resGrid = document.getElementById("recipes-grid");
// loading after show recipes
resGrid.innerHTML = `
  <div class="flex items-center justify-center py-12 col-span-full">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
  </div>
`;

getRecipes();
async function getRecipes() {
  try {
    let res = await fetch(
      "https://nutriplan-api.vercel.app/api/meals/search?q=chicken&page=1&limit=25",
    );
    let data = await res.json();
    console.log(data.results);
    displayRecipes(data.results);
  } catch (error) {
    console.error("error recipes data ", error);
  }
}

//display recipes
function displayRecipes(recipes) {
  let cartona = "";

  for (let i = 0; i < recipes.length; i++) {
    let ingredientsHTML = recipes[i].ingredients
      .map((item) => {
        return `${item.ingredient} - ${item.measure}`;
      })
      .join(", ");
    cartona += `
   <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${recipes[i].id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${recipes[i].thumbnail}"
                  alt="${recipes[i].name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                    ${recipes[i].category}
                  </span>
                  <span
                    class="px-2 py-1 bg-emerald-500 text-xs font-semibold rounded-full text-white"
                  >
                    ${recipes[i].area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${recipes[i].name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                 ${ingredientsHTML}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${recipes[i].category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${recipes[i].area}
                  </span>
                </div>
              </div>
            </div>
  `;
  }
  document.getElementById("recipes-grid").innerHTML = cartona;
}

// search
let searchInput = document.getElementById("search-input");
searchInput.addEventListener("input", () => {
  const word = searchInput.value.trim();

  if (word.length > 0) {
    searchRecipes(word);
  }
});

// noResultsMessage
const noResultsMessage = `
<div class="flex flex-col items-center justify-center py-12 text-center">
  <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
  </div>
  <p class="text-gray-500 text-lg">No recipes found</p>
  <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
`;

// function get searchAPI
async function searchRecipes(word) {
  try {
    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/meals/search?q=${word}&page=1&limit=25`,
    );
    let data = await res.json();

    //noResultsMessage
    if (!data.results || data.results.length === 0) {
      document.getElementById("recipes-grid").innerHTML = noResultsMessage;
    }
    displayRecipes(data.results);
  } catch (error) {
    console.error("search error", error);
  } finally {
    if (word.length === 0) {
      getRecipes();
    }
  }
}

// meals details
resGrid.addEventListener("click", function (e) {
  let card = e.target.closest(".recipe-card");
  if (!card) return;

  const meal = card.dataset.mealId;
  openMealDetails(meal);
});

//function openMealDetails
function openMealDetails(mealId) {
  allRecipes.classList.add("hidden");
  areasGrid.classList.add("hidden");
  categoiesGrid.classList.add("hidden");
  document.getElementById("meal-details").classList.remove("hidden");

  getMealDetails(mealId);
}

async function getMealDetails(id) {
  let res = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`);
  let data = await res.json();
  console.log("dta", data.result);
  displayMealDetails(data.result);
}

//display MealDedails
function displayMealDetails(mealdetails) {
  let cartona = `
    <div class="max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div  class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${mealdetails.thumbnail}"
                alt="Teriyaki Chicken Casserole"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${mealdetails.category}</span
                  >
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${mealdetails.area}</span
                  >
                  <span
                    class="px-3 py-1 bg-purple-500 text-white text-sm font-semibold rounded-full"
                    >Casserole</span
                  >
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${mealdetails.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${mealdetails.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${mealdetails.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                  ${mealdetails.ingredients
                    .map((item) => {
                      return `
        <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
          <input type="checkbox" class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300" />
          <span class="text-gray-700">
            <span class="font-medium text-gray-900">${item.measure}</span> ${item.ingredient}
          </span>
        </div>
      `;
                    })
                    .join("")}
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
  ${mealdetails.instructions
    .map((instructionText, index) => {
      return `
        <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
          <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
            ${index + 1}
          </div>
          <p class="text-gray-700 leading-relaxed pt-2">
            ${instructionText}
          </p>
        </div>
      `;
    })
    .join("")}
</div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  $Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${mealdetails.youtube}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
             <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                  <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">458
</p>
                    <p class="text-xs text-gray-500 mt-1">Total: 1940 cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900">42g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: 84%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">52g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: 17%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">8g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width: 12%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">4g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: 14%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">12g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: 24%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
                    <h3 class="text-sm font-semibold text-gray-900 mb-3">
                      Vitamins & Minerals (% Daily Value)
                    </h3>
                    <div class="grid grid-cols-2 gap-3 text-sm">
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin A</span>
                        <span class="font-medium">15%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Vitamin C</span>
                        <span class="font-medium">25%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Calcium</span>
                        <span class="font-medium">4%</span>
                      </div>
                      <div class="flex justify-between">
                        <span class="text-gray-600">Iron</span>
                        <span class="font-medium">12%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    `;

  document.getElementById("meal-details").innerHTML = cartona;

  // log this meal button
  let logBtn = document.getElementById("log-meal-btn");
  logBtn.addEventListener("click", function () {});
}

// analyzeMeal
analyzeMeal();
async function analyzeMeal() {
  try {
    const res = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "SFWxDwIdnMGg9OXiwo2VCyjxAU8XN6FRXZJeRZ9L",
        },
        body: JSON.stringify({
          recipeName: "Chicken and Rice",
          ingredients: ["200g Chicken", "1 cup Rice"],
        }),
      },
    );

    const data = await res.json();
    console.log(data.data);
    displayanalyzeMeal(data.data);
  } catch (error) {
    console.log(error);
  }
}



// back-to-meals-btn button
document.addEventListener("click", (e) => {
  if (e.target.closest("#back-to-meals-btn")) {
    document.getElementById("meal-details").classList.add("hidden");
    allRecipes.classList.remove("hidden");
    areasGrid.classList.remove("hidden");
    categoiesGrid.classList.remove("hidden");
  }
});

// search BTn
let searchProductbtn= document.getElementById("search-product-btn")
 searchProductbtn.addEventListener("click", searchProducts);

async function searchProducts() {
  const word = document.getElementById("product-search-input").value.trim();

  if (!word) return;

  await getProducts(word);
}

let productSearchInput =document.getElementById("product-search-input")
  productSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchProducts();
  });


  async function getProducts(word) {
  try {
    document.getElementById("products-grid").innerHTML = ` <div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
    </div>`;

    let res = await fetch(
      `https://nutriplan-api.vercel.app/api/products/search?q=${word}&page=1&limit=24`,
    );

    let data = await res.json();
    console.log(data.results);
  
    displayProducts(data.results);
    document.getElementById("products-count").innerText =
      `Found ${data.results.length} products for ${word}`;
  } catch (error) {
    console.error(error);
  }
}


display
function displayProducts(products) {
  let cartona = "";

  if (!products.length) {
    cartona = `
    <div class="flex flex-col items-center justify-center py-12 text-center">
  <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
    <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
  </div>
  <p class="text-gray-500 text-lg">No recipes found</p>
  <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
    `;
  }

  products.forEach((product) => {
    cartona += `
      <div
        class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
        data-barcode="${product.barcode}"
      >
        <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
          <img
            class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
            src="${product.image}"
            alt="${product.name}"
          />

          ${
            product.nutriScore
              ? `<div class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase">
                  Nutri-Score ${product.nutriScore}
                </div>`
              : ""
          }

          ${
            product.nova
              ? `<div class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  ${product.nova}
                </div>`
              : ""
          }
        </div>

        <div class="p-4">
          <p class="text-xs text-emerald-600 font-semibold mb-1 truncate">
            ${product.brand}
          </p>

          <h3 class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
            ${product.name}
          </h3>

          <div class="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span>
              <i class="fa-solid fa-weight-scale mr-1"></i>
              ${product.quantity}
            </span>
            <span>
              <i class="fa-solid fa-fire mr-1"></i>
              ${product.nutrients.calories} kcal/100g
            </span>
          </div>

          <div class="grid grid-cols-4 gap-1 text-center">
  <div class="bg-emerald-50 rounded p-1.5">
    <p class="text-xs font-bold text-emerald-700">
      ${product.nutrients.protein}g
    </p>
    <p class="text-[10px] text-gray-500">Protein</p>
  </div>

  <div class="bg-blue-50 rounded p-1.5">
    <p class="text-xs font-bold text-blue-700">
      ${product.nutrients.carbs}g
    </p>
    <p class="text-[10px] text-gray-500">Carbs</p>
  </div>

  <div class="bg-purple-50 rounded p-1.5">
    <p class="text-xs font-bold text-purple-700">
      ${product.nutrients.fat}g
    </p>
    <p class="text-[10px] text-gray-500">Fat</p>
  </div>

  <div class="bg-orange-50 rounded p-1.5">
    <p class="text-xs font-bold text-orange-700">
      ${product.nutrients.sugar}g
    </p>
    <p class="text-[10px] text-gray-500">Sugar</p>
  </div>
</div>


        </div>
      </div>
    `;
  });

  document.getElementById("products-grid").innerHTML = cartona;
}



getproductby()
async function getproductby() {
  try {
    let res = await fetch(`https://nutriplan-api.vercel.app/api/products/category/snacks`);
    let data = await res.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}




