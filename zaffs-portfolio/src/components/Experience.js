// src/components/Experience.js
import React from 'react';
import '../styles/Experience.css';

function Experience() {
    return (
        <section className="experience">
            <h2>Professional Experience</h2>
            <div className="job">
                <h3>iOS Developer at Evolution Networks</h3>
                <p>March 2018 – August 2018</p>
                <ul>
                    <li>Collaborated with the backend developer to accomplish client requirements.</li>
                    <li>
                        Worked on Evolution.do, a social media app that helps people achieve their goals by connecting,
                        sharing, and setting up their to-do lists.
                    </li>
                    <li>
                        Designed user experience frameworks capable of adapting to multiple screen sizes by implementing
                        Programmatic UI.
                    </li>
                    <li>Ensured compatibility across both iPad and iPhone devices.</li>
                    <li>
                        Worked with the quality assurance team to confirm app compatibility with analogous solutions on
                        other platforms.
                    </li>
                </ul>
            </div>
            {/* Add here more experiences if any */}
        </section>
    );
}

export default Experience;
