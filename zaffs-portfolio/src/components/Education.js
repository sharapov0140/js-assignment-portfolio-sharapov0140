// src/components/Education.js
import React from 'react';
import '../styles/Education.css';

function Education() {
    return (
        <section className="education">
            <h2>Education</h2>
            <div className="school">
                <h3>San Francisco State University</h3>
                <p>Bachelor of Science in Computer Science, 2024</p>
            </div>
            <div className="school">
                <h3>Russian High School, Almaty, Kazakhstan</h3>
                <p>High School Diploma</p>
            </div>
        </section>
    );
}

export default Education;
