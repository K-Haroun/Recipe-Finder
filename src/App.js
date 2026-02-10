import "./App.css";
import { useState } from "react";
import RecipeDetail from "./RecipeDetail";
import RecipeSearch from "./RecipeSearch";

function App() {
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <div className="App">
      {/* Background */}
      <div
        className="relative min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/images/landing-bg-resized.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        {selectedRecipe ? (
          <RecipeDetail
            recipe={selectedRecipe}
            onBack={() => setSelectedRecipe(null)}
          />
        ) : (
          <RecipeSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            recipes={recipes}
            setRecipes={setRecipes}
            loading={loading}
            setLoading={setLoading}
            onRecipeClick={setSelectedRecipe}
          />
        )}
      </div>
    </div>
  );
}

export default App;
