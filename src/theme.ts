import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    background: {
      default: "#fff",
      paper: "#26399B0D",
    },
    primary: {
      main: "#45D2B0",
      dark: "#707070",
    },
  },
  typography: {
    fontFamily: "Roboto, Arial",
  },
});

export default theme;
