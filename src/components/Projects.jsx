function Projects() {
  const projects = ["Portfolio", "E-Commerce", "Todo App"];

  return (
    <section id="projects" style={styles.section}>
      <h2>Projects</h2>

      <div style={styles.grid}>
        {projects.map((p, i) => (
          <div key={i} style={styles.card}>
            <h3 style={{ color: "red" }}>{p}</h3>
            <p>React Project</p>
          </div>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "60px",
    textAlign: "center"
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px"
  },
  card: {
    background: "#111",
    padding: "20px",
    width: "200px",
    border: "1px solid red",
    borderRadius: "10px"
  }
};

export default Projects;