import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const AdminDashboard = () => {
    const { user, signout } = useAuth();
    const navigate = useNavigate();
    const handleSignout = () => {
        signout();
        navigate("/signin");
    };
    return (
        <section className="page admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p>
                Welcome, {user?.name || "Administrator"}!
            </p>
            <p>
                Manage your portfolio content and website information here.
            </p>
            <div className="admin-dashboard-sections">
                <div className="admin-card">
                    <h2>Manage Projects</h2>
                    <p>View, create, update and delete portfolio projects.</p>
                    <Link to="/admin/projects">Manage Projects</Link>
                </div>
                <div className="admin-card">
                    <h2>Manage Education</h2>
                    <p>Manage your education and qualifications.</p>
                    <Link to="/admin/qualifications">Manage Education</Link>
                </div>
                <div className="admin-card">
                    <h2>Contact Submissions</h2>
                    <p>Review messages submitted through your contact form.</p>
                    <Link to="/admin/contacts">Manage Contact Submissions</Link>
                </div>
            </div>
            <button onClick={handleSignout}>
                Sign Out
            </button>
        </section>
    );
};

export default AdminDashboard;