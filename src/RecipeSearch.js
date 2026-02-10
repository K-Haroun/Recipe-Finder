import { useEffect, useRef, useState } from "react";
import RecipeCard from "./RecipeCard";
import Spinner from "./Spinner";
import RecipeShowcase from "./RecipeShowcase";
import CategoryShowcase from "./CategoryShowcase";

function RecipeSearch({
  searchQuery,
  setSearchQuery,
  recipes,
  setRecipes,
  loading,
  setLoading,
  onRecipeClick,
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCuisine, setSelectedCuisine] = useState("");
  const [selectedDiet, setSelectedDiet] = useState("");
  const [selectedCookingTime, setSelectedCookingTime] = useState("");
  const [minHealthScore, setMinHealthScore] = useState("");
  const [trendingRecipes, setTrendingRecipes] = useState([]);

  const inputRef = useRef(null);

  // Queries trending recipes on mount
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const response = await fetch(
          "https://api.spoonacular.com/recipes/complexSearch?sort=popularity&number=4&apiKey=65a325dd790245b3945c8576336fc5a5",
        );
        const data = await response.json();
        setTrendingRecipes(data.results);
      } catch (error) {
        console.error("Error fetching trending:", error);
      }
    };

    fetchTrending();
  }, []);

  // Search and filter
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length > 2) {
        setLoading(true);
        const fetchRecipes = async () => {
          try {
            let url = `https://api.spoonacular.com/recipes/complexSearch?query=${searchQuery}&apiKey=65a325dd790245b3945c8576336fc5a5&number=9`;

            if (selectedCuisine) {
              url += `&cuisine=${selectedCuisine}`;
            }
            if (selectedDiet) {
              url += `&diet=${selectedDiet}`;
            }
            if (selectedCookingTime) {
              url += `&maxReadyTime=${selectedCookingTime}`;
            }
            if (minHealthScore) {
              url += `&minHealthScore=${minHealthScore}`;
            }

            const response = await fetch(url);
            const data = await response.json();
            setRecipes(data?.results || []);
            setLoading(false);
          } catch (error) {
            console.error("Error:", error);
            setLoading(false);
          }
        };

        fetchRecipes();
      } else {
        setRecipes([]);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [
    searchQuery,
    selectedCuisine,
    selectedDiet,
    selectedCookingTime,
    minHealthScore,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCuisine("");
    setSelectedDiet("");
    setSelectedCookingTime("");
    setMinHealthScore("");
  };

  return (
    <div className={`relative z-10 grid min-h-screen text-white content-start`}>
      {/* Nav */}
      <div className="flex justify-between items-center h-12 pr-5 md:pr-10 bg-white text-black">
        <img
          className="overflow-hidden h-10"
          src="/images/App_logo.png"
          alt="Logo"
        />

        {/* Desktop menu - hidden on mobile */}
        {/* <div className="hidden md:flex justify-center items-center gap-3">
          <div>Home</div>
          <div>Popular Recipes</div>
          <div>Categories</div>
          <div>About</div>
        </div> */}

        {/* Hamburger button - only visible on mobile */}
        {/* <button
          className="md:hidden text-black text-3xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? "✕" : "☰"}
        </button> */}
      </div>

      {/* Mobile menu */}
      {/* {isMobileMenuOpen && (
        <div className="md:hidden bg-white text-black p-5 flex flex-col gap-3">
          <div onClick={() => setIsMobileMenuOpen(false)}>Home</div>
          <div onClick={() => setIsMobileMenuOpen(false)}>Popular Recipes</div>
          <div onClick={() => setIsMobileMenuOpen(false)}>Categories</div>
          <div onClick={() => setIsMobileMenuOpen(false)}>About</div>
        </div>
      )} */}

      <p className="text-4xl mt-10 mb-4">Find the Perfect Recipe</p>
      <p className="text-sm italic mb-10">
        Discover delicious recipes tailored to your taste...
      </p>

      <div className="flex flex-col justify-center w-96 mx-auto">
        <div>
          {/* Search bar */}
          <div className="flex justify-center items-center">
            <input
              ref={inputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search recipes..."
              className="py-1 px-5 w-full text-white bg-orange-100/50 placeholder-white/50"
            />
            <div
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="text-black bg-white px-2 py-1 cursor-pointer"
            >
              <button>⚙</button>
            </div>
          </div>
        </div>

        <div>
          {/* Mobile filters */}
          {isFilterOpen && (
            <div className="flex flex-wrap gap-2 p-3 rounded-b-md bg-white text-sm">
              <select
                value={selectedCuisine}
                onChange={(e) => setSelectedCuisine(e.target.value)}
                className="text-black bg-orange-100 rounded"
              >
                <option value="">All Cuisines</option>
                <option value="italian">Italian</option>
                <option value="mexican">Mexican</option>
                <option value="chinese">Chinese</option>
                <option value="japanese">Japanese</option>
                <option value="indian">Indian</option>
                <option value="thai">Thai</option>
                <option value="french">French</option>
                <option value="greek">Greek</option>
              </select>
              <select
                value={selectedDiet}
                onChange={(e) => setSelectedDiet(e.target.value)}
                className="text-black bg-orange-100 rounded p-2"
              >
                <option value="">All Diets</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="vegan">Vegan</option>
                <option value="glutenFree">Gluten Free</option>
                <option value="ketogenic">Keto</option>
                <option value="paleo">Paleo</option>
              </select>
              <select
                value={selectedCookingTime}
                onChange={(e) => setSelectedCookingTime(e.target.value)}
                className="text-black bg-orange-100 rounded p-2"
              >
                <option value="">Any Time</option>
                <option value="15">Under 15 mins</option>
                <option value="30">15-30 mins</option>
                <option value="60">30-60 mins</option>
                <option value="999">Over 60 mins</option>
              </select>

              {/* Clear filters button */}
              <button
                onClick={clearFilters}
                className="bg-red-400 text-white px-3 py-1 rounded hover:bg-red-500"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-between items-start w-fit mx-auto my-10 py-3 px-2 rounded-md bg-white text-black">
        <div
          className="flex-1 flex flex-col cursor-pointer"
          onClick={() => {
            setSearchQuery("quick");
            setSelectedCookingTime("30");
          }}
        >
          <div>
            <i class="fa-regular fa-clock"></i>
            <h3>Quick & Easy</h3>
          </div>
          <p className="text-xs">Simple meals in minutes.</p>
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-black/10"></div>

        <div
          className="flex-1 flex flex-col cursor-pointer"
          onClick={() => {
            setSearchQuery("healthy");
            setMinHealthScore("70");
          }}
        >
          <div>
            <i
              class="fa-notdog fa-solid fa-heart"
              style={{ color: "#FF0000" }}
            ></i>
            <h3>Healthy</h3>
          </div>
          <p className="text-xs">Nutritious & wholesome.</p>
        </div>

        {/* Divider */}
        <div className="w-px h-full bg-black/10"></div>

        <div
          className="flex-1 flex flex-col cursor-pointer"
          onClick={() => {
            setSearchQuery("vegetarian");
            setSelectedDiet("vegetarian");
          }}
        >
          <div>
            <i class="fa-solid fa-leaf" style={{ color: "#63E6BE" }}></i>
            <h3>Vegetarian</h3>
          </div>
          <p className="text-xs">Meat-free diets.</p>
        </div>
      </div>

      {loading && <Spinner />}

      <div className="bg-white/80 text-black">
        {/* Search results */}
        <div className="flex flex-col justify-center mx-auto">
          {!loading &&
            recipes.length > 0 &&
            recipes.map((recipe) => (
              <RecipeCard
                recipe={recipe}
                key={recipe.id}
                onRecipeClick={() => onRecipeClick(recipe)}
              />
            ))}
        </div>

        <div className="relative w-fit mx-auto px-5 pt-5">
          {/* Trending */}
          <div className="">
            <h2 className="text-start font-bold">Trending Recipes</h2>
            <div className="flex justify-center">
              <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-3 my-3">
                {/* Cards */}
                {trendingRecipes.map((recipe) => (
                  <RecipeShowcase
                    key={recipe.id}
                    recipe={recipe}
                    onRecipeClick={onRecipeClick}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Separator */}
          <div className="h-px bg-black/20 my-5"></div>

          {/* Browse by category */}
          <div>
            <h2 className="text-start font-bold">Browse by Category</h2>
            <div className="flex justify-center">
              <div className="grid grid-cols-2 md:grid-cols-4 items-center gap-3 my-3">
                {/* Cards */}
                <CategoryShowcase
                  title={"Italian"}
                  img={"category_italian"}
                  onClick={() => {
                    setSearchQuery("italian");
                    setSelectedCuisine("italian");
                  }}
                />
                <CategoryShowcase
                  title={"Desserts"}
                  img={"category_dessert"}
                  onClick={() => {
                    clearFilters();
                    setSearchQuery("dessert");
                  }}
                />
                <CategoryShowcase
                  title={"Vegan"}
                  img={"category_vegan"}
                  onClick={() => {
                    clearFilters();
                    setSearchQuery("vegan");
                    setSelectedDiet("vegan");
                  }}
                />
                <CategoryShowcase
                  title={"Grill & BBQ"}
                  img={"category_bbq"}
                  onClick={() => {
                    setSearchQuery("grilled");
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subscribe to newsletter */}
      {/* <div className="relative w-full text-black">
        <img className="absolute z-10" src="/images/Footer_img.png" alt="" />

        <div className="flex flex-col z-50 absolute top-12 left-6 text-start sm:ml-10">
          <h2 className="font-bold sm:text-2xl">Get Cooking Tips & Updates!</h2>
          <p className="text-xs sm:text-lg">
            Join our newsletter for the latest recipe and kitchen tips.
          </p>
          <div className="mt-5">
            <input
              className="text-xs sm:text-lg p-2 rounded-l-md w-60 sm:w-80 shadow-lg"
              type="text"
            />
            <button className="text-xs sm:text-lg bg-orange-400 text-white py-2 px-3 rounded-r-md shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </div> */}

      <div className="grid content-center h-28 bg-slate-800">
        <div className="">
          <i class="fa-regular fa-face-grin-wide text-xl"></i>
        </div>
        <h2>Made by Kris</h2>
      </div>
    </div>
  );
}

export default RecipeSearch;
