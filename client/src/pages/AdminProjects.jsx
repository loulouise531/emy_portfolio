import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

function AdminProjects() {
    const { token } = useAuth();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: "",
        firstname: "",
        lastname: "",
        email: "",
        completion: "",
        description: ""
    });
    const API_URL = "http://https://emy-portfolio-xeok.onrender.com/api/projects";
    const fetchProjects = async () => {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error("Could not load projects.");
            }
            const data = await response.json();
            setProjects(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchProjects();
    }, []);
    const handleChange = (event) => {
        setFormData({
            ...formData,
            [event.target.name]: event.target.value
        });
    };
    const resetForm = () => {
        setFormData({
            title: "",
            firstname: "",
            lastname: "",
            email: "",
            completion: "",
            description: ""
        });
        setEditingId(null);
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        const projectData = { ...formData };
        if (!projectData.completion) {
            delete projectData.completion;
        }
        const isEditing = editingId !== null;
        try {
            const response = await fetch(
                isEditing ? `${API_URL}/${editingId}` : API_URL,
                {
                    method: isEditing ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(projectData)
                }
            );
            const data = await response.json();
            if (!response.ok) {
                throw new Error(
                    data.error || "Unable to save the project."
                );
            }
            resetForm();
            await fetchProjects();
        } catch (err) {
            setError(err.message);
        }
    };
    const handleEdit = (project) => {
        setEditingId(project._id);
        setFormData({
            title: project.title || "",
            firstname: project.firstname || "",
            lastname: project.lastname || "",
            email: project.email || "",
            completion: project.completion
                ? new Date(project.completion).toISOString().slice(0, 10)
                : "",
            description: project.description || ""
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };
    const handleDelete = async (projectId) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this project?"
        );
        if (!confirmed) return;
        try {
            const response = await fetch(`${API_URL}/${projectId}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(
                    data.error || "Unable to delete the project."
                );
            }
            await fetchProjects();
        } catch (err) {
            setError(err.message);
        }
    };
    return (
        <section className="page admin-projects">
            <h1>Manage Projects</h1>
            <p className="page-intro">
                Add, edit and delete projects displayed on your portfolio.
            </p>
            <Link to="/admin">Back to Admin Dashboard</Link>
            {error && (
                <p className="error-message">{error}</p>
            )}
            <div className="admin-card">
                <h2>
                    {editingId ? "Edit Project" : "Add New Project"}
                </h2>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="title">Project Title</label>
                    <input
                        id="title"
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="firstname">First Name</label>
                    <input
                        id="firstname"
                        type="text"
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="lastname">Last Name</label>
                    <input
                        id="lastname"
                        type="text"
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <label htmlFor="completion">Completion Date</label>
                    <input
                        id="completion"
                        type="date"
                        name="completion"
                        value={formData.completion}
                        onChange={handleChange}
                    />
                    <label htmlFor="description">Description</label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows="5"
                        required
                    />
                    <button type="submit">
                        {editingId ? "Update Project" : "Add Project"}
                    </button>
                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel Editing
                        </button>
                    )}
                </form>
            </div>
            <div className="admin-project-list">
                <h2>Existing Projects</h2>
                {loading && <p>Loading projects...</p>}
                {!loading && projects.length === 0 && (
                    <p>No projects have been added yet.</p>
                )}
                {projects.map((project) => (
                    <div className="admin-card" key={project._id}>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                        <p>
                            Created by: {project.firstname} {project.lastname}
                        </p>
                        <button
                            type="button"
                            onClick={() => handleEdit(project)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDelete(project._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
} 
export default AdminProjects;