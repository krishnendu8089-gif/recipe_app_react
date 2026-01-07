import "../RecipeCard.css";

const RecipeCard = ({ recipe }) => {
    return (
        <div className="card">
            <img src={recipe.image} alt={recipe.name} className="recipe-image"/>
            <h3>{recipe.name}</h3>
            <p className="meta">
                {recipe.cuisine} {recipe.difficulty}
            </p>
            <p className="meta">
                Prep: {recipe.prepTimeMinutes}m | Cook: {recipe.cookTimeMinutes}m
            </p>
        </div>
    );
};

export default RecipeCard;