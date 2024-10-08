// src/components/About.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/About.css';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

function About() {
    const [profile, setProfile] = useState({});

    useEffect(() => {
        axios
            .get('https://api.github.com/users/sharapov0140')
            .then((response) => {
                const { avatar_url, bio } = response.data;
                setProfile({ avatar_url, bio });
            })
            .catch((error) => console.error('Error fetching GitHub data:', error));
    }, []);

    return (
        <section className="about">
            <div className="about-container">
                <div className="about-text">
                    <h1>About Me</h1>
                    <p>
                        Hello, everyone. My name is Muzaffar Sharapov, people call me Zaff. I live in Santa Clara
                        County, which is part of the San Francisco Bay Area. Originally, I'm from Central Asia. I
                        completed a Russian High School in Almaty, Kazakhstan.
                    </p>
                    <p>
                        This year in 2024, I graduated from San Francisco State University with a Bachelor of Science in
                        Computer Science.
                    </p>
                    <p>
                        While I was a student at SFSU, I worked as a full-stack development contractor for a small
                        company in Kazakhstan called MERS Farrukh. They specialize in selling refurbished Mercedes
                        parts...
                    </p>
                    {/* Continue with the story */}
                </div>
                <div className="about-image">
                    <img src={profile.avatar_url} alt="Profile" className="profile-pic"/>
                    <a href="/resume.pdf" download className="resume-button">
                        Download Resume
                    </a>
                </div>
            </div>

            {/* Social Media Links */}
            <div className="social-media">
                <a
                    href="https://www.linkedin.com/in/muzaffar-sharapov-690655139/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label="LinkedIn"
                >
                    <FaLinkedin size={30}/>
                </a>
                <a
                    href="https://github.com/sharapov0140"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label="GitHub"
                >
                    <FaGithub size={30}/>
                </a>
                {/* Add more links if you have them */}
            </div>
        </section>
    );
}

export default About;
