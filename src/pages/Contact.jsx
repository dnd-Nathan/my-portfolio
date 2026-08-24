import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="page">
      <h1>Contact</h1>
      <p>Feel free to reach out.</p>
      <p className="contact-info">
        Email: <a href="nathanboco16@gmail.com">nathanboco16@gmail.com</a><br />
        GitHub: <a href="https://github.com/" target="_blank" rel="noreferrer">dnd-Nathan</a>
      </p>

      {submitted ? (
        <p className="success">Thanks! Your message was noted (this form doesn't send anywhere real yet).</p>
      ) : (
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input type="text" required />
          </label>
          <label>
            Email
            <input type="email" required />
          </label>
          <label>
            Message
            <textarea rows="4" required />
          </label>
          <button type="submit" className="button">Send</button>
        </form>
      )}
    </section>
  );
}
