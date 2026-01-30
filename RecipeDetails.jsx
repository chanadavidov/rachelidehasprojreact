import React, { useContext} from 'react';
import RecipeContext from '../context/RecipeContext';
import { useParams } from 'react-router-dom';

const RecipeDetails = () => {
  const { id } = useParams();
  const { recipes } = useContext(RecipeContext);
  const recipe = recipes.find(r => r.id === id);

  return (
    <div>
      {recipe ? (
        <>
          <h1>{recipe.name}</h1>
          <p>Preparation Time: {recipe.prepTime}</p>
          <p>Category: {recipe.category}</p>
          <button>Add to Favorites</button>
        </>
      ) : (
        <p>Recipe not found</p>
      )}
    </div>
  );
};

export default RecipeDetails;
