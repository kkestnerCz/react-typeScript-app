import Typography from "@mui/material/Typography";
import MuiLink from "@mui/material/Link";
import { Link } from "react-router-dom";

const ErrorPage = () => (
  <>
    <Typography variant="h4" component="h1" gutterBottom>
      Page not found
    </Typography>
    <MuiLink component={Link} to="/">
      Back to the form
    </MuiLink>
  </>
);

export default ErrorPage;
