// mui
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";

// routing
import { Link } from "react-router-dom";

const SuccessPage = () => (
  <Box sx={{ textAlign: "center" }}>
    <MarkEmailReadIcon sx={{ fontSize: "100px", my: 3 }} color="primary" />
    <Typography variant="h2" component="h1" mt="40px" mb="10px">
      Thank you for your order.
    </Typography>
    <MuiLink component={Link} to="/">
      Back to the form
    </MuiLink>
  </Box>
);

export default SuccessPage;
