import { memo } from "react";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import { RecipeContext } from "../context/RecipeContext";

const Navbar = memo(function Navbar() {
  const { favorites } = useContext(RecipeContext);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-brand-icon">🍳</span>
        Recipe Book
      </Link>

      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/favorites">
          Favourites
          {favorites.length > 0 && (
            <span className="navbar-fav-count">{favorites.length}</span>
          )}
        </NavLink>
        <NavLink to="/add">Add Recipe</NavLink>
      </div>
    </nav>
  );
});

export default Navbar;