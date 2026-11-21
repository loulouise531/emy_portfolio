import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Signin from "./components/Signin";
import Signup from "./components/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import AdminProjects from "./pages/AdminProjects";
import AdminQualifications from "./pages/AdminQualifications";
import AdminContacts from "./pages/AdminContacts";
function MainRouter() {
    return (
        <>
            <Navbar />
            <Routes>
                {/* Existing portfolio pages */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/education" element={<Education />} />
                <Route path="/services" element={<Services />} />
                <Route path="/contact" element={<Contact />} />
                {/* Authentication pages */}
                <Route path="/signin" element={<Signin />} />
                <Route path="/signup" element={<Signup />} />

                {/* Admin only page */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminDashboard />
                        </ProtectedRoute>
                    }
                />
                {/* Admin project management page */}
                <Route
                    path="/admin/projects"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminProjects />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/qualifications"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminQualifications />
                        </ProtectedRoute>
                    }
                />
                <Route
                    path="/admin/contacts"
                    element={
                        <ProtectedRoute adminOnly={true}>
                            <AdminContacts />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </>
    );
}

export default MainRouter;