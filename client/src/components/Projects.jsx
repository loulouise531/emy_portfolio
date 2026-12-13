//This page has all the project where i added an quick image of the overall projects including this one since its one of my major ones but later will update to something else.
import { useEffect, useState } from "react";
import techgearImage from "../assets/techgear.png";
import javaImage from "../assets/java.png";
import portfolioImage from "../assets/portfolio.png";

function Projects() {
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const projectImages = {
        "TechGear E-Commerce System": techgearImage,
        "Java Programming Projects": javaImage,
        "Personal Portfolio Website": portfolioImage
    };
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const response = await fetch(
                    "http://https://emy-portfolio-xeok.onrender.com/api/projects"
                );
                if (!response.ok) {
                    throw new Error("Unable to load projects.");
                }
                const data = await response.json();
                setProjects(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    return (
        <section className="page">
            <h1>My Projects</h1>
            <p className="page-intro">
                Here are some of the projects and coursework I have worked
                on throughout my software engineering studies.
            </p>
            {loading && <p>Loading projects...</p>}
            {error && <p className="error-message">{error}</p>}
            {!loading && !error && projects.length === 0 && (
                <p>No projects have been added yet.</p>
            )}
            <div className="project-grid">
                {projects.map((project) => (
                    <div className="project-card" key={project._id}>
                        <div className="project-image">
                            <img
                                src={
                                    projectImages[project.title] ||
                                    portfolioImage
                                }
                                alt={project.title}
                            />
                        </div>
                        <h2>{project.title}</h2>
                        <p>{project.description}</p>
                        <h3>Created By</h3>
                        <p>
                            {project.firstname} {project.lastname}
                        </p>
                        <h3>Contact Email</h3>
                        <p>{project.email}</p>
                        <h3>Completion Date</h3>
                        <p>
                            {project.completion
                                ? new Date(project.completion).toLocaleDateString()
                                : "Not specified"
                            }
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Projects;