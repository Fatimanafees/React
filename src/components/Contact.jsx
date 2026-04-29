import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <section id="contact" style={styles.section}>
      <h2>Contact</h2>

      <form style={styles.form}>
        <input placeholder="Name" style={styles.input} />
        <input placeholder="Email" style={styles.input} />
        <textarea placeholder="Message" style={styles.input} />
        <button style={styles.btn}>Send</button>
      </form>
    </section>
  );
}

const styles = {
  section: {
    padding: "60px",
    textAlign: "center",
    background: "#111"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    maxWidth: "300px",
    margin: "auto"
  },
  input: {
    padding: "10px"
  },
  btn: {
    background: "red",
    color: "white",
    padding: "10px",
    border: "none"
  }
};

export default Contact;