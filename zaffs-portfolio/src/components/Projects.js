// src/components/Projects.js
import React from 'react';
import '../styles/Projects.css';

function Projects() {
    const projects = [
        {
            name: 'Twitter Clone',
            description:
                'Engineered a scalable backend for a Twitter-like social media platform by designing and\n' +
                'implementing over 10 RESTful API endpoints using Java and Spring Boot',
            technologies: ['Spring', 'Java', 'Spring Data JPA', 'PostgreSQL'],
            githubLink: 'https://github.com/fasttrackd-student-work/spring-assessment-social-media-sep-2024-team-3',
            liveDemo: null,
        },
        {
            name: 'CryptoVote App',
            description:
                'An app that allows users to vote on their favorite cryptocurrencies.',
            technologies: ['Swift', 'iOS Development'],
            githubLink: 'https://github.com/sharapov0140/CryptoVote',
            liveDemo: 'https://apps.apple.com/us/app/cryptovote/id1486669068',
        },

    ];

    return (
        <section className="projects">
            <h2>My Works</h2>
            {projects.map((project) => (
                <div key={project.name} className="project">
                    <h3>
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                            {project.name}
                        </a>
                    </h3>
                    <p>{project.description}</p>
                    <p>
                        <strong>Technologies Used:</strong> {project.technologies.join(', ')}
                    </p>
                    {project.liveDemo && (
                        <p>
                            <a href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                                Live Demo
                            </a>
                        </p>
                    )}
                </div>
            ))}
        </section>
    );
}

export default Projects;
