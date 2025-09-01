import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const styles = {
    footer: {
      background: "#222",
      color: "#f8f9fa",
      textAlign: "center",
      padding: "20px 0",
      marginTop: "50px",
      position: "relative",
      width: "100%",
    },
    container: {
      maxWidth: "800px",
      margin: "0 auto",
      padding: "10px",
    },
    heading: {
      fontSize: "22px",
      fontWeight: "bold",
      marginBottom: "5px",
      color: "#28a745",
    },
    text: {
      fontSize: "14px",
      margin: "5px 0",
      color: "#ccc",
    },
    links: {
      display: "flex",
      justifyContent: "center",
      gap: "15px",
      marginTop: "10px",
    },
    link: {
      color: "#ddd",
      textDecoration: "none",
      fontSize: "14px",
      transition: "color 0.3s ease-in-out",
    },
    linkHover: {
      color: "#28a745",
    },
    copy: {
      fontSize: "12px",
      marginTop: "15px",
      color: "#bbb",
    },
  };

  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <h3 style={styles.heading}>Panda Store</h3>
        <p style={styles.text}>Quality products at the best prices.</p>
        <div style={styles.links}>
          <Link
            to="/about"
            style={styles.link}
            onMouseOver={(e) => (e.target.style.color = styles.linkHover.color)}
            onMouseOut={(e) => (e.target.style.color = styles.link.color)}
          >
            About
          </Link>
          <Link
            to="/contact"
            style={styles.link}
            onMouseOver={(e) => (e.target.style.color = styles.linkHover.color)}
            onMouseOut={(e) => (e.target.style.color = styles.link.color)}
          >
            Contact
          </Link>
        </div>
        <p style={styles.copy}>
          &copy; {new Date().getFullYear()} Panda Store. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
