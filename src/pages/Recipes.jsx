import {useEffect, useState} from "react";
import RecipeCard from "../components/RecipeCard";

function Recipes() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect (() => {
        fetch("https://dummyjson.com/recipes")
        .then(res => res.json())
        .then(data => {
            setRecipes(data.recipes);
            setLoading(false);
        })
        .catch(err =>{
            console.error(err);
            setLoading(false);
        });
        
    }, []);
    if (loading) return <h2 className="loading">Loading recipes...</h2>

    return (
        <div className="container">
            <h1 className="title">Recipes</h1>
            <div className="grid">
                {recipes.map(recipe =>(
                <RecipeCard key={recipes.id}recipe={recipe}/>
                ))}
            </div>
        </div>
    );
}

export default Recipes;