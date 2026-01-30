import React from "react";
import { Link } from "react-router-dom";

const AppBar = () => {

    return(
        <div>
            <Link to="/">Home</Link>
            <Link to="/Login">Login</Link>
            <Link to="/RecipeList">RecipeList</Link>
        </div>
    )
}
export default AppBar;
