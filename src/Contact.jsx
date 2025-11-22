import "./App.css";

export default function Contact() {
  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p>
        Have questions or suggestions? Reach out to us — we’d love to hear from you!
      </p>

      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you for reaching out! We'll get back to you soon. 😊");
        }}
      >
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="5" required></textarea>
        <button type="submit">Send Message</button>
      </form>

      <div className="contact-info">
        <p>📧 placementprephub@gmail.com</p>
        <p>📍 Pune, Maharashtra, India</p>
      </div>
    </div>
  );
}
