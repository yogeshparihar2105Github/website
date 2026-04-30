import React, { useState } from 'react';
import { Mail, Camera, Hash, Briefcase } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    // Web3Forms submission
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "d8370815-9be3-45c9-b4de-e6a281698480", // We will tell the user how to get this
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("Message sent successfully!");
        setFormData({ name: '', email: '', message: '' }); // Clear form
        setTimeout(() => setStatus(''), 5000); // Clear success message after 5 seconds
      } else {
        setStatus("Failed to send message. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      setStatus("An error occurred. Please try again later.");
    }
  };

  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Let's Collaborate</h2>
      <div className="contact-container">
        <div className="contact-info glass">
          <h3>Get in Touch</h3>
          <p>Ready to bring your vision to life? Let's talk about your next project.</p>
          <div className="contact-links">
            <a href="mailto:aanchalparihar1501@gmail.com" className="contact-link">
              <Mail className="icon" /> aanchalparihar1501@gmail.com
            </a>
            {/* <div className="social-links">
              <a href="#" className="social-btn"><Camera /></a>
              <a href="#" className="social-btn"><Hash /></a>
              <a href="#" className="social-btn"><Briefcase /></a>
            </div> */}
          </div>
        </div>
        <form className="contact-form glass" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              id="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="5"
              placeholder="Tell me about your project..."
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary btn-block" disabled={status === 'Sending...'}>
            {status === 'Sending...' ? 'Sending...' : 'Send Message'}
          </button>
          {status && status !== 'Sending...' && (
            <p className={`status-message ${status.includes('success') ? 'success' : 'error'}`}>
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
