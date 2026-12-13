import { useCallback, useEffect, useState } from "react";
import { useAuth } from "../context/useAuth";

const API_URL = "http://https://emy-portfolio-xeok.onrender.com/api/contacts";
const emptyForm = {
    firstname: "",
    lastname: "",
    phone: "",
    email: "",
    message: ""
};

function AdminContacts() {
    const { token } = useAuth();
    const [contacts, setContacts] = useState([]);
    const [formData, setFormData] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const fetchContacts = useCallback(async () => {
        try {
            const response = await fetch(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to load contacts.");
            }
            setContacts(data);
        } catch (err) {
            setError(err.message);
        }
    }, [token]);
    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchContacts();
    }, [fetchContacts]);
    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };
    const resetForm = () => {
        setFormData(emptyForm);
        setEditingId(null);
    };
    const handleEdit = (contact) => {
        setEditingId(contact._id);
        setFormData({
            firstname: contact.firstname || "",
            lastname: contact.lastname || "",
            phone: contact.phone || "",
            email: contact.email || "",
            message: contact.message || ""
        });
        setError("");
        setMessage("");
    };
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");
        try {
            const response = await fetch(
                editingId ? `${API_URL}/${editingId}` : API_URL,
                {
                    method: editingId ? "PUT" : "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`
                    },
                    body: JSON.stringify(formData)
                }
            );
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to save contact.");
            }
            setMessage(
                editingId
                    ? "Contact updated successfully."
                    : "Contact created successfully."
            );
            resetForm();
            await fetchContacts();
        } catch (err) {
            setError(err.message);
        }
    };
    const handleDelete = async (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this contact submission?"
        );
        if (!confirmed) return;
        setError("");
        setMessage("");
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to delete contact.");
            }
            setMessage("Contact deleted successfully.");
            if (editingId === id) {
                resetForm();
            }
            await fetchContacts();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <section className="page">
            <h1>Manage Contact Submissions</h1>
            <p>View, update, and delete messages submitted through the website.</p>
            {error && <p className="error-message">{error}</p>}
            {message && <p className="success-message">{message}</p>}
            <div className="admin-form">
                <h2>{editingId ? "Edit Contact Submission" : "Add Contact Submission"}</h2>

                <form onSubmit={handleSubmit}>
                    <label>First Name</label>
                    <input
                        name="firstname"
                        value={formData.firstname}
                        onChange={handleChange}
                        required
                    />
                    <label>Last Name</label>
                    <input
                        name="lastname"
                        value={formData.lastname}
                        onChange={handleChange}
                        required
                    />
                    <label>Phone</label>
                    <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    <label>Message</label>
                    <textarea
                        name="message"
                        rows="6"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">
                        {editingId ? "Update Contact" : "Add Contact"}
                    </button>

                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel
                        </button>
                    )}
                </form>
            </div>
            <div className="admin-list">
                <h2>Contact Submissions ({contacts.length})</h2>

                {contacts.length === 0 ? (
                    <p>No contact submissions have been received yet.</p>
                ) : (
                    contacts.map((contact) => (
                        <div className="admin-card" key={contact._id}>
                            <h3>
                                {contact.firstname} {contact.lastname}
                            </h3>
                            <p><strong>Email:</strong> {contact.email}</p>
                            <p><strong>Phone:</strong> {contact.phone}</p>
                            <p><strong>Message:</strong> {contact.message}</p>
                            <button onClick={() => handleEdit(contact)}>
                                Edit
                            </button>
                            <button onClick={() => handleDelete(contact._id)}>
                                Delete
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}

export default AdminContacts;
