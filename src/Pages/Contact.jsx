import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import '../styles/Contact.css'


const Contact = () => {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleMessage = (e) => {
    e.preventDefault();
    console.log(message);
    navigate("/");
  };
  return (
    <div className="contact">
      <form action="mesgae-form">
        <input
          type="text"
          className="message"
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your message here ..."
        />
        <button className="message-btn" onClick={handleMessage}>
          Send
        </button>
      </form>
    </div>
  );
};

export default Contact;
