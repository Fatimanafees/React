function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2 style={{ color: "red" }}>MyPortfolio</h2>
      <div>
        <a href="#home">Home</a>
        <a href="#about" style={styles.link}>About</a>
        <a href="#projects" style={styles.link}>Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "20px",
    background: "#111",
    position: "sticky",
    top: 0
  },
  link: {
    margin: "0 10px"
  }
};

export default Navbar;