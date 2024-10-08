// src/components/Contact.js
import React, { useState } from 'react';
import '../styles/Contact.css';

function Contact() {
    const [formStatus, setFormStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // Implement email sending functionality here
        setFormStatus('Message sent successfully!');
    };

    return (
        <section className="contact">
            <h2>Contact Me</h2>
            {formStatus && <p className="success-message">{formStatus}</p>}
            <form onSubmit={handleSubmit}>
                <label>Name:</label>
                <input type="text" required />
                <label>Email:</label>
                <input type="email" required />
                <label>Message:</label>
                <textarea required></textarea>
                <button type="submit">Send</button>
            </form>
            <p>
                You can also reach me at:{' '}
                <a href="mailto:sharapov1e99@gmail.com">sharapov1e99@gmail.com</a>
            </p>
        </section>
    );
}

export default Contact;
