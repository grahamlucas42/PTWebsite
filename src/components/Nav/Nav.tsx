import Box from "@mui/material/Box";
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <nav style={styles.navbar}>
      <Box
        style={styles.logo}
        component='img'
        src='src\assets\LGpersonaltraining.png'
        alt='Logo'
      />
      <Box style={styles.actions}>
        <Link style={styles.navs} to='/'>
          Home
        </Link>{" "}
        |{" "}
        <Link style={styles.navs} to='/about'>
          About
        </Link>{" "}
        |{" "}
        <Link style={styles.navs} to='/training'>
          Train with me
        </Link>
      </Box>
    </nav>
  );
};

const styles = {
  navbar: {
    padding: "12px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(248, 90, 41, 0.2)",
    backdropFilter: "saturate(180%) blur(12px)",
    WebkitBackdropFilter: "saturate(180%) blur(12px)",
    // maskImage: "linear-gradient(to top, transparent 0%, black 20%)",
    position: "fixed" as const,
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    // borderRadius: "0 0 16px 16px",
  },
  logo: {
    height: "64px",
    width: "auto",
    borderRadius: "0 0 16px 16px",
  },
  actions: {
    display: "flex",
    gap: "40px",
  },
  navs: {
    color: "#ffffff",
    fontSize: "20px",
    textDecoration: "none",
  },
};

export default Nav;
