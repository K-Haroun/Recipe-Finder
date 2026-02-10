import { useEffect, useState } from "react";
import Spinner from "./Spinner";

function RecipeDetail({ recipe, onBack }) {
  const [recipeDetails, setRecipeDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(true);

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      setDetailsLoading(true);
      try {
        const response = await fetch(
          `https://api.spoonacular.com/recipes/${recipe.id}/information?apiKey=65a325dd790245b3945c8576336fc5a5`,
        );
        const data = await response.json();
        console.log(data);
        setRecipeDetails(data);
        setDetailsLoading(false);
      } catch (error) {
        console.error("Error:", error);
        setDetailsLoading(false);
      }
    };

    fetchRecipeDetails();
  }, []);

  return (
    <div className="relative z-10 text-black">
      <button
        onClick={() => onBack()}
        className="absolute z-10 left-10 top-5 flex justify-center items-center gap-2 border rounded-lg py-2 px-5 bg-white hover:text-black"
      >
        <i className="fa-solid fa-arrow-left pt-1"></i>
        Back
      </button>

      {detailsLoading ? (
        <Spinner />
      ) : (
        <div className="grid content-center min-h-screen px-10 py-20">
          <div className="rounded bg-[#E5E3D9] backdrop-blur-lg mx-auto pt-10 max-w-6xl px-3 sm:px-5">
            <div className="w-fit mx-auto">
              <img
                src={recipe.image}
                alt=""
                className="h-44 ml-auto rounded-md"
              />
            </div>
            <h2 className="text-2xl py-5">{recipe.title}</h2>
            <div className="flex flex-col sm:flex-row p-5 gap-3">
              <div className="flex flex-1 flex-col">
                <div className="rounded-md p-3 flex justify-start gap-5 text-xs">
                  <div className="flex flex-wrap justify-start items-start gap-3 capitalize">
                    <div className="flex gap-2 justify-center items-center bg-green-700/50 py-2 px-2 rounded">
                      <p>Health Score:</p>
                      {recipeDetails.healthScore}
                    </div>
                    <div className="flex gap-2 justify-center items-center bg-[#FFFDD0]/50 py-2 px-2 rounded">
                      <i class="fa-regular fa-clock"></i>
                      {recipeDetails.readyInMinutes} min
                    </div>
                    {recipeDetails.diets.map((diet) => {
                      return (
                        <div
                          key={diet}
                          className="bg-[#FFFDD0]/50 px-2 py-2 rounded"
                        >
                          <p>{diet}</p>
                        </div>
                      );
                    })}
                    <p className="bg-[#FFFDD0]/50 px-2 py-2 rounded">
                      Vegan:{" "}
                      {recipeDetails.vegan ? (
                        <i class="fa-solid fa-check"></i>
                      ) : (
                        <i class="fa-solid fa-x"></i>
                      )}
                    </p>
                    <p className="bg-[#FFFDD0]/50 px-2 py-2 rounded">
                      Vegetarian:{" "}
                      {recipeDetails.vegetarian ? (
                        <i class="fa-solid fa-check"></i>
                      ) : (
                        <i class="fa-solid fa-x"></i>
                      )}
                    </p>
                  </div>
                </div>
                <div className="text-sm text-start pb-3 h-80 p-3 my-2 overflow-auto custom-scrollbar">
                  <div>
                    <h2 className="font-bold border-b-2 border-b-slate-500 text-lg mb-3">
                      Instructions
                    </h2>
                    <div className="px-2">
                      {recipeDetails.analyzedInstructions[0].steps.map(
                        (step) => {
                          return (
                            <li className="list-decimal my-2">{step.step}</li>
                          );
                        },
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="rounded-md bg-[#F5F5DC]/50 py-5">
                <h3 className="text-xl font-bold">Ingredients</h3>
                <div className="py-5 flex flex-col justify-center items-start">
                  {recipeDetails.extendedIngredients.map((ingredient) => {
                    return (
                      <div key={ingredient.id} className="px-3 break-words">
                        <li className="ml-2">{ingredient.name}</li>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default RecipeDetail;
