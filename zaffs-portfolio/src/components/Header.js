// src/components/Header.js
import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Header.css';

function Header() {
    return (
        <header>
            <nav>
                <h1>Muzaffar's Portfolio</h1>
                <ul>
                    <li>
                        <NavLink to="/" exact="true" activeclassname="active">
                            About
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/projects" activeclassname="active">
                            Projects
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" activeclassname="active">
                            Contact
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/resume" activeclassname="active">
                            Resume
                        </NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;
