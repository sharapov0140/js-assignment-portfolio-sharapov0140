// src/components/Resume.js
import React from 'react';
import '../styles/Resume.css';

function Resume() {
    return (
        <section className="resume">
            <h2>Resume</h2>
            <a href="/resume.pdf" download>
                Download My Resume
            </a>
        </section>
    );
}

export default Resume;
