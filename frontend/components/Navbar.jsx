import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="navbar">
            <h2>Drone Mission Portal</h2>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/search">Search Mission</Link>
            </div>
        </nav>
    );
}

export default Navbar;