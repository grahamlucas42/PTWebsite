import Button from "@mui/material/Button";
import PriceTable from "./PriceTable";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import trainBackground from "../../assets/TrainWithMeBackground.png";

const Train = () => {
  const isNarrow = useMediaQuery("(max-width: 1080px)");
  const handleTrainWithMeClick = () => {
    window.open(
      "https://www.dmymca.org/programs/health-fitness/personal-training",
      "_blank",
    );
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        alignItems: "center",
        fontFamily: "Bebas Neue",
        width: "100%",
        minHeight: "100vh",
        marginTop: "-88px",
        backgroundImage:
          "linear-gradient(to right, rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.1)), url('" +
          trainBackground +
          "')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        position: "relative",
      }}
    >
      <Typography
        sx={{ marginTop: "88px", color: "white", fontFamily: "Bebas Neue" }}
        variant='h2'
      >
        Personal Training With Lucas
      </Typography>
      <Typography
        sx={{ color: "white", fontFamily: "Bebas Neue" }}
        variant='h4'
      >
        What to expect when training with me...
      </Typography>
      <Box
        sx={{
          padding: "24px",
          margin: "0 128px",
          background: "rgba(255, 255, 255, 0.1)",
          boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",
          backdropFilter: "blur(5px)",
          WebkitBackdropFilter: "blur(5px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
          borderRadius: "16px",
        }}
      >
        <Typography
          sx={{
            color: "white",
            fontFamily: "Bebas Neue",
            fontSize: "1.125rem",
          }}
          variant='subtitle1'
        >
          Training with me starts with an initial consultation where we'll
          discuss your goals, fitness history, current lifestyle, and any
          challenges you've faced in the past. Together, we'll identify what
          success looks like for you and create a personalized, adaptable plan
          designed around your individual needs, preferences, and objectives.
          From there, each session is built to support that plan through
          structured workouts, education, and ongoing guidance. My coaching
          style is patient, adaptable, and focused on helping you understand not
          only what to do, but why you're doing it. As you progress, we'll
          regularly evaluate what's working, adjust the plan when needed, and
          continue moving toward your goals in a way that fits your lifestyle
          and experience level. Whether you're brand new to fitness or looking
          to take your training to the next level, my goal is to provide the
          support, knowledge, and personalized coaching you need to build
          confidence, develop sustainable habits, and achieve lasting results.
        </Typography>
      </Box>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: isNarrow ? "column" : "row",
          gap: "64px",
          minWidth: "100%",
        }}
      >
        <Button
          sx={{
            background: "linear-gradient(135deg,#d96b2b, #f08b3e)",
            transition: "all .25s ease",
            px: 4,
            py: 1.5,
            maxHeight: "fit-content",
            boxShadow: 8,
            fontSize: "1rem",
            fontFamily: "Montserrat",
            "&:hover": {
              transform: "translateY(-2px)",
              boxShadow: "5 10px 30px rgba(240,139,62,.35)",
            },
          }}
          variant='contained'
          onClick={handleTrainWithMeClick}
        >
          Connect with me at Waukee YMCA
        </Button>
        <PriceTable />
      </Box>
    </Box>
  );
};

export default Train;
