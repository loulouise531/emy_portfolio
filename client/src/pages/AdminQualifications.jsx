import { useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";

const API_URL = "http://https://emy-portfolio-xeok.onrender.com/api/qualifications";
const emptyForm = {
    title: "",
    firstname: "",
    lastname: "",
    email: "",
    completion: "",
    description: "",
};

function AdminQualifications() {
    const { token } = useAuth();
    const [qualifications, setQualifications] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const fetchQualifications = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to load qualifications.");
            }
            setQualifications(data);
        } catch (err) {
            setError(err.message);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchQualifications();
    }, []);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };
    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");
        const isEditing = Boolean(editingId);
        const url = isEditing ? `${API_URL}/${editingId}` : API_URL;

        try {
            const response = await fetch(url, {
                method: isEditing ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(formData),
            });
            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Unable to save qualification.");
            }
            setMessage(
                isEditing
                    ? "Qualification updated successfully."
                    : "Qualification created successfully."
            );
            resetForm();
            await fetchQualifications();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEdit = (qualification) => {
        setEditingId(qualification._id);
        setFormData({
            title: qualification.title || "",
            firstname: qualification.firstname || "",
            lastname: qualification.lastname || "",
            email: qualification.email || "",
            completion: qualification.completion
                ? qualification.completion.substring(0, 10)
                : "",
            description: qualification.description || "",
        });
        setError("");
        setMessage("");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this qualification?"
        );

        if (!confirmed) return;
        setError("");
        setMessage("");

        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to delete qualification.");
            }
            setMessage("Qualification deleted successfully.");
            if (editingId === id) {
                resetForm();
            }
            await fetchQualifications();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="page">
            <h1>Manage Education</h1>
            <p>Create, update, and delete education and qualification entries.</p>
            <div className="admin-form">
                <h2>{editingId ? "Edit Qualification" : "Add Qualification"}</h2>
                {error && <p className="error-message">{error}</p>}
                {message && <p className="success-message">{message}</p>}
                <form onSubmit={handleSubmit}>
                    <div>
                        <label htmlFor="title">Qualification Title</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="firstname">First Name</label>
                        <input
                            id="firstname"
                            name="firstname"
                            type="text"
                            value={formData.firstname}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="lastname">Last Name</label>
                        <input
                            id="lastname"
                            name="lastname"
                            type="text"
                            value={formData.lastname}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="completion">Completion Date</label>
                        <input
                            id="completion"
                            name="completion"
                            type="date"
                            value={formData.completion}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit">
                        {editingId ? "Update Qualification" : "Add Qualification"}
                    </button>
                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>
            <div className="admin-list">
                <h2>Existing Qualifications</h2>
                {qualifications.length === 0 ? (
                    <p>No qualifications have been added yet.</p>
                ) : (
                    qualifications.map((qualification) => (
                        <div className="admin-card" key={qualification._id}>
                            <h3>{qualification.title}</h3>
                            <p>
                                {qualification.firstname} {qualification.lastname}
                            </p>
                            <p>{qualification.email}</p>
                            <p>
                                Completion:{" "}
                                {new Date(qualification.completion).toLocaleDateString()}
                            </p>
                            <p>{qualification.description}</p>
                            <button onClick={() => handleEdit(qualification)}>
                                Edit
                            </button>
                            <button onClick={() => handleDelete(qualification._id)}>
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}

export default AdminQualifications;