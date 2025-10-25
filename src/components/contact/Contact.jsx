import React, { useState } from "react";
import logo_1 from "../../assets/menu-line.png";
import "./contact.css";

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending...");
    const formData = new FormData(event.target);

    // 🔑 Replace this with your actual Web3Forms access key
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form submitted successfully!");
      event.target.reset();
    } else {
      console.error("Error:", data);
      setResult(data.message || "Submission failed!");
    }
  };

  return (
    <div className="contact">
      {/* Left Column */}
      <div className="contact-col">
        <h3>Send us a message</h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Ab reiciendis
          reprehenderit ex, nostrum dignissimos maiores eum sunt iure!
        </p>
        <ul>
          <li>
            <img src={logo_1} alt="email" /> contact@mekdistackdev
          </li>
          <li>
            <img src={logo_1} alt="phone" /> 09 53 41 9361
          </li>
          <li>
            <img src={logo_1} alt="address" /> 77 Massachusetts Ave, Cambridge
            <br /> MA 02139, Ethiopia
          </li>
        </ul>
      </div>

      {/* Right Column */}
      <div className="contact-col">
        <form onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />

          <label>Phone Number</label>
          <input
            type="text"
            name="phone"
            placeholder="Enter your mobile number"
            required
          />

          <label>Write your message here</label>
          <textarea
            name="message"
            rows="6"
            placeholder="Enter your message"
            required
          ></textarea>

          <button type="submit" className="btn dark-btn">
            Submit Now
          </button>
        </form>
        <span>{result}</span>
      </div>
    </div>
  );
};

export default Contact;
