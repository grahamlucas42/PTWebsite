import { Box, Button, Typography } from "@mui/material";
import homeBackground from "../../assets/HomeBackground.png";

const Home = () => {
  return (
    <Box sx={styles.heroSection}>
      {/* <Box sx={styles.gradientOverlay}> */}
      <Box sx={styles.overlay}>
        <Typography variant='h2' component='h1' sx={styles.title}>
          LUCAS
        </Typography>
        <Typography variant='h2' component='h1' sx={styles.title}>
          GRAHAM
        </Typography>
        <Typography variant='h3' component='h2' sx={styles.subtitle}>
          PERSONAL TRAINER
        </Typography>
        <Typography variant='h6' component='h4' sx={styles.subtitle}>
          FRIENDLY, KNOWLEDGEABLE, AND DEDICATED TO <br />
          HELPING YOU ACHIEVE YOUR FITNESS GOALS.
        </Typography>
        <Button
          variant='contained'
          color='primary'
          sx={styles.button}
          onClick={() => (window.location.href = "/training")}
        >
          Train with me
        </Button>
        {/* </Box> */}
      </Box>
    </Box>
  );
};

const styles = {
  heroSection: {
    width: "100%",
    minHeight: "100vh",
    marginTop: "-88px",
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    backgroundImage:
      "linear-gradient(to right, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.1)), url('" +
      homeBackground +
      "')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative",
  },
  gradientOverlay: {
    display: "flex",
    minWidth: "100%",
    minHeight: "100%",
  },
  overlay: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    maxWidth: "fit-content",
    padding: "40px 24px",
    margin: "-20vh 10vw 0 0",
    textAlign: "start",
    textShadow: "0 4px 20px rgba(0,0,0,.8)",
    // backgroundColor: "rgba(15, 12, 12, 0.3)",
    borderRadius: "16px",
  },
  title: {
    color: "#ffffff",
    fontWeight: 700,
    fontSize: "4.5rem",
    fontFamily: "Bebas Neue",
    mb: 2,
  },
  subtitle: {
    color: "#f3f4f6",
    fontWeight: 550,
    letterSpacing: "0.1em",
    fontFamily: "Bebas Neue",
    mb: 4,
  },
  button: {
    background: "linear-gradient(135deg,#d96b2b, #f08b3e)",
    transition: "all .25s ease",
    // "#d96b2b",
    px: 4,
    py: 1.5,
    boxShadow: 8,
    fontSize: "1rem",
    fontFamily: "Montserrat",
    "&:hover": {
      transform: "translateY(-2px)",
      boxShadow: "5 10px 30px rgba(240,139,62,.35)",
    },
  },
};

export default Home;
