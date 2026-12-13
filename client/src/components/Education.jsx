import { useEffect, useState } from "react";
function Education() {
    const [qualifications, setQualifications] = useState([]);
    const [error, setError] = useState("");
    useEffect(() => {
        const fetchQualifications = async () => {
            try {
                const response = await fetch(
                    "http://https://emy-portfolio-xeok.onrender.com/api/qualifications"
                );
                const data = await response.json();
                if (!response.ok) {
                    throw new Error(
                        data.message || "Unable to load education information."
                    );
                }
                setQualifications(data);
            } catch (err) {
                setError(err.message);
            }
        };
        fetchQualifications();
    }, []);

    return (
        <section className="page">
            <h1>Education</h1>
            {error && <p className="error-message">{error}</p>}
            {qualifications.map((qualification) => (
                <div className="education-card" key={qualification._id}>
                    <h2>{qualification.title}</h2>
                    <h3>
                        {qualification.firstname} {qualification.lastname}
                    </h3>
                    <p>
                        <strong>Completion:</strong>{" "}
                        {new Date(qualification.completion).toLocaleDateString()}
                    </p>
                    <p>
                        <strong>Email:</strong> {qualification.email}
                    </p>
                    <p>{qualification.description}</p>
                </div>
            ))}
            {qualifications.length === 0 && !error && (
                <p>No education information is currently available.</p>
            )}
            <div className="education-card">
                <h2>Technical Skills Developed</h2>
                <ul>
                    <li>Java Programming</li>
                    <li>Web Application Development</li>
                    <li>Database Design and SQL</li>
                    <li>Software Requirements</li>
                    <li>UML and System Design</li>
                    <li>React and JavaScript</li>
                    <li>Git and GitHub</li>
                    <li>Digital Animation and Visual Storytelling</li>
                    <li>Blender and Maya</li>
                    <li>Adobe Generalist</li>
                    <li>Simulation and Effects FX</li>
                    <li>2D and 3D Animation</li>
                </ul>
            </div>
        </section>
    );
}

export default Education;