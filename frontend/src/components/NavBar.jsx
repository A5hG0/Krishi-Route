export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>🌾 Krishi-Route</div>

      <ul style={styles.links}>
        <li style={styles.link}>Dashboard</li>
        <li style={styles.link}>Markets</li>
        <li style={styles.link}>About</li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    height: "60px",
    backgroundColor: "#0f172a",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 32px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
  },
  logo: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  links: {
    listStyle: "none",
    display: "flex",
    gap: "24px",
    margin: 0,
    padding: 0
  },
  link: {
    cursor: "pointer",
    opacity: 0.85
  }
};
