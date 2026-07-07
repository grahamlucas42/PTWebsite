import { Box } from "@mui/material";
import aboutBackground from "../../assets/AboutBackground.png";

const About = () => {
  return (
    <Box
      sx={{
        backgroundImage:
          "linear-gradient(to right, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.1)), url('" +
          aboutBackground +
          "')",
        width: "100%",
        minHeight: "100vh",
        marginTop: "-88px",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      ABOUT PLACE HOLDER
    </Box>
  );
};

export default About;
