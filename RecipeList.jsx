import React, { useContext } from 'react';
import  RecipeContext  from '../context/RecipeContext';
import { useNavigate } from "react-router-dom";

const RecipeList =() =>{
  const {recipes}=useContext(RecipeContext)
    const navigate = useNavigate();

  return (
    <div>
      {recipes.map(recipe => (
          <div>
            <h3>{recipe.name}</h3>
            <p>Preparation Time: {recipe.prepTime}</p>
            <p>Category: {recipe.category}</p>
          </div>
      ))}
    </div>
  );
}

export default RecipeList
