function RecipeCard({ recipe, onRecipeClick }) {
  return (
    <div onClick={() => onRecipeClick(recipe)} className="cursor-pointer">
      <div className="flex justify-between items-center p-2 w-full backdrop-blur-md border border-gray-400 bg-white hover:bg-slate-400 gap-2">
        <div className="flex-1">
          <h3 className="text-sm text-start">{recipe.title}</h3>
        </div>
        <div className="flex-1">
          <img src={recipe.image} alt="" className="h-32 ml-auto rounded-md" />
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
