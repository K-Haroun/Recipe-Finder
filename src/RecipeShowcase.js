function RecipeShowcase({ recipe, onRecipeClick }) {
  return (
    <div
      className="flex flex-col w-44 h-44 sm:w-48 sm:h-48 bg-white rounded-md text-start cursor-pointer hover:shadow-lg transition-shadow"
      onClick={() => onRecipeClick(recipe)}
    >
      <div className="overflow-hidden h-24 sm:h-28">
        <img
          className="rounded-t-md w-full h-full object-cover"
          src={recipe.image}
          alt={recipe.title}
        />
      </div>

      <div className="p-2 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold line-clamp-2">{recipe.title}</h3>
        </div>
        <div className="flex text-xs py-2">
          {recipe.readyInMinutes && (
            <p className="mr-3">{recipe.readyInMinutes} min</p>
          )}
          <>
            <span className="text-orange-300 mr-1">★</span>
            <span className="text-orange-300 mr-1">★</span>
            <span className="text-orange-300 mr-1">★</span>
            <span className="text-orange-300 mr-1">★</span>
          </>
        </div>
      </div>
    </div>
  );
}

export default RecipeShowcase;
