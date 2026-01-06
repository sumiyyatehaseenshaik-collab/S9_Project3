import React from "react";
import { Link } from "react-router-dom";
import "./styles/contact.css";
import profilePic from "../assets/photo1.png";

function Contact() {
  return (
    <div className="center">
      <div className="header">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="contact-box">
        <img src={profilePic} alt="Profile" className="contact-image" />
        <h2 className="contact-name">Shaik Sumiyya Tehaseen</h2>
        <p className="contact-info"><strong>Age:</strong> 18</p>
        <p className="contact-info"><strong>ID:</strong> 2500031106</p>
        <p className="contact-info"><strong>Branch:</strong> CSE</p>
        <p className="contact-info">
          <strong>GitHub:</strong>{" "}
          <a
            href="https://github.com/sumiyyatehaseenshaik-collab"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sumi123
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
