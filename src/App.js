import "./App.css";
import { useState, useEffect, useRef } from "react";
import RecipeCard from "./RecipeCard";
import Spinner from "./Spinner";

function App() {
  const [searchQuery, setSearchQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.length > 2) {
        setLoading(true);
        const fetchRecipes = async () => {
          try {
            const response = await fetch(
              "https://api.spoonacular.com/recipes/complexSearch?query=" +
                searchQuery +
                "&apiKey=65a325dd790245b3945c8576336fc5a5&number=9"
            );
            const data = await response.json();
            setRecipes(data.results);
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
  }, [searchQuery]);

  return (
    <div className="App">
      <div
        className="relative min-h-screen bg-cover bg-center"
        style={{ backgroundImage: "url('/images/landing-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className={`relative z-10 grid min-h-screen text-white ${recipes.length ? 'content-start' : 'content-center'}`}>
          <h1 className="text-4xl m-5">Recipe Finder</h1>
          <p className="text-sm mb-3">What are we eating tonight?</p>
          <div className="">
            <input
              ref={inputRef}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="Search recipes..."
              className="py-1 px-5 text-white bg-white/50 w-96 rounded-md placeholder-white"
            />
          </div>

          {loading && <Spinner />}

          <div className="flex flex-col justify-center mt-20 mx-auto">
            {!loading &&
              recipes.length > 0 &&
              recipes.map((recipe) => (
                <RecipeCard recipe={recipe} key={recipe.id} />
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
