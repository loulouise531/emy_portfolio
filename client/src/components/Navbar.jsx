//This page is the overall navigation bar where it has all the nessesary sections to each page as well added the unique logo I made with Adobe.
import { Link, useNavigate } from "react-router-dom";
import logoImage from "../assets/logo.png";
import { useAuth } from "../context/useAuth";

function Navbar() {
    const { user, signout } = useAuth();
    const navigate = useNavigate();
    const handleSignout = () => {
        signout();
        navigate("/signin");
    };

    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                <img src={logoImage} alt="ES Logo" />
            </Link>

            <div className="nav-links">
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/education">Education</Link>
                <Link to="/services">Services</Link>
                <Link to="/contact">Contact</Link>

                {!user ? (
                    <>
                        <Link to="/signin">Sign In</Link>
                        <Link to="/signup">Sign Up</Link>
                    </>
                ) : (
                    <>
                        {user.role === "admin" && (
                            <Link to="/admin">Admin Dashboard</Link>
                        )}

                        {user.role === "user" && (
                            <span>Welcome, {user.name}</span>
                        )}

                        <button onClick={handleSignout}>
                            Sign Out
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;