import { useState } from "react";
function Contact() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        message: ""
    });
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");
        setSuccess("");
        setLoading(true);
        try {
            const response = await fetch("http://https://emy-portfolio-xeok.onrender.com/api/contacts", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    firstname: formData.firstName,
                    lastname: formData.lastName,
                    phone: formData.phone,
                    email: formData.email,
                    message: formData.message
                })
            });
            const data = await response.json();
            if (!response.ok) {
                throw new Error(data.message || "Unable to submit contact form.");
            }
            setSuccess("Thank you for contacting me! Your message has been submitted.");
            setFormData({
                firstName: "",
                lastName: "",
                phone: "",
                email: "",
                message: ""
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <section className="page">
            <h1>Get In Contact With Me</h1>
            <div className="contact-container">
                <div className="contact-info">
                    <h2>Contact Me</h2>
                    <p>
                        If you would like to get in touch with me or talk about anything
                        even just more software chat, please use the contact form and
                        I will reach out as soon as I can.
                    </p>
                    <p>
                        <strong>Email:</strong> esanita1@my.centennialcollege.ca
                    </p>
                    <p>
                        <strong>Phone:</strong> +1 5195887071
                    </p>
                </div>
                <form className="contact-form" onSubmit={handleSubmit}>
                    {error && <p className="error-message">{error}</p>}
                    {success && <p className="success-message">{success}</p>}
                    <label>First Name</label>
                    <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                    />
                    <label>Last Name</label>
                    <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                    />
                    <label>Contact Number</label>
                    <input
                        type="tel"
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
                    <button type="submit" className="button" disabled={loading}>
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact;