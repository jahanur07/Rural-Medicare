import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  
  const handleLogoClick = () => {
    navigate('/');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.logo} onClick={handleLogoClick}>
        <h2 style={{cursor: 'pointer'}}>🏥 Rural Medicare</h2>
      </div>

      <div style={styles.links}>
        <Link to="/" style={styles.link}>Home</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/emergency" style={styles.link}>Emergency</Link>
        <Link to="/health" style={styles.link}>Health Reports</Link>
        <Link to="/pharmacy" style={styles.link}>Pharmacy</Link>
      </div>

      <div style={styles.contact}>
        <span>📞 +1-800-MEDICARE</span>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 50px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    position: "sticky",
    top: 0,
    zIndex: 100
  },
  logo: {
    fontSize: "24px",
    fontWeight: "bold",
    letterSpacing: "0.5px"
  },
  links: {
    display: "flex",
    gap: "30px",
    flex: 1,
    justifyContent: "center"
  },
  link: {
    color: "white",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    padding: "8px 15px",
    borderRadius: "5px",
    transition: "all 0.3s ease",
    cursor: "pointer",
    border: "2px solid transparent"
  },
  contact: {
    fontSize: "14px",
    fontWeight: "500"
  }
};

export default Navbar;