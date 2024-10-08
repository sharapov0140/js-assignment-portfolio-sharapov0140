// src/components/Skills.js
import React from 'react';
import '../styles/Skills.css';

function Skills() {
    const skills = [
        'JavaScript',
        'React',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Swift',
        'iOS Development',
        'HTML',
        'CSS',
        'Git',

    ];

    return (
        <section className="skills">
            <h2>Technical Skills</h2>
            <ul>
                {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                ))}
            </ul>
        </section>
    );
}

export default Skills;
