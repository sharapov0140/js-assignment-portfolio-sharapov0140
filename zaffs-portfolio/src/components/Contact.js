// src/components/Contact.js
import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import '../styles/Contact.css';

function Contact() {
    const form = useRef();
    const [formStatus, setFormStatus] = useState('');

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
            .sendForm(
                'service_78m0aim',
                'template_qe8o4di',
                form.current,
                'W9S0Q0WjKxHGg1Gd_' //API public key
            )
            .then(
                (result) => {
                    console.log(result.text);
                    setFormStatus('Message sent successfully!');
                },
                (error) => {
                    console.log(error.text);
                    setFormStatus('An error occurred. Please try again.');
                }
            );

        e.target.reset(); // Reset the form after submission
    };

    return (
        <section className="contact">
            <h2>Contact Me</h2>
            {formStatus && <p className="status-message">{formStatus}</p>}
            <form ref={form} onSubmit={sendEmail}>
                <label>Name:</label>
                <input type="text" name="name" required />

                <label>Email:</label>
                <input type="email" name="email" required />

                <label>Message:</label>
                <textarea name="message" required></textarea>

                <button type="submit">Send</button>
            </form>
        </section>
    );
}

export default Contact;
