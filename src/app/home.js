"use client"
import React, { useState } from 'react'

function Page() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, message } = formData;
    const subject = encodeURIComponent(`Support Request from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:${process.env.NEXT_PUBLIC_EMAIL}?subject=${subject}&body=${body}`;
    
    window.location.href = mailtoLink;
  };

  return (
    <div>
      <h1 style={titleStyle}>SurePlan</h1>

      <div style={contactStyle}>
        <p style={questionTitleStyle}>Have Questions?</p>
        <p style={questionTextStyle}>Our support team is here to help.</p>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input 
            style={inputStyle} 
            type="text" 
            name="name"
            placeholder="Name" 
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input 
            style={inputStyle} 
            type="email" 
            name="email"
            placeholder="Email" 
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea 
            style={textareaStyle} 
            name="message"
            placeholder="Message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit" style={contactButtonStyle}>Contact Support</button>
        </form>
      </div>
    </div>
  )
}

const titleStyle = {
  textAlign: "center",
  fontSize: "30px",
  color: "Black", 
  fontWeight: "semibold"
}

const contactStyle = {
  textAlign: "center",
  backgroundColor: "Black",
  color: "white",
  padding: "20px"
}

const questionTitleStyle = {
  fontSize: "25px",
  margin: 0
}

const questionTextStyle = {
  fontSize: "18px",
  marginTop: 5,
  marginBottom: 10
}

const contactButtonStyle = {
  backgroundColor: "white",
  color: "black",
  padding: "10px 20px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginTop: "10px"
}

const formStyle = {
  display: "flex",
  flexDirection: "column", 
  alignItems: "center", 
  justifyContent: "center",
  textAlign: "center",
  width: "100%",
  gap: "10px",
  marginTop: "20px"
}

const inputStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  height: "15px",
  width: "50%"
}

const textareaStyle = {
  padding: "10px",
  border: "1px solid #ccc",
  borderRadius: "5px",
  height: "40px",
  width: "50%"
}

export default Page