function About() {
  return (
    <section id="about" style={styles.section}>
      <h2>About Me</h2>
      <p>
        I am a React developer who builds modern and responsive web apps.
      </p>
    </section>
  );
}

const styles = {
  section: {
    padding: "60px",
    textAlign: "center",
    background: "#111"
  }
};

export default About;