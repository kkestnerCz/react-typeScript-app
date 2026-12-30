// mui
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";

// custom components
import Form from "../components/Form";

import { useOrderApi } from "../hooks/useOrderApi";

const FormPage = () => {
  const { load } = useOrderApi();

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h6" component="h1" gutterBottom>
          Please fill out the following form:
        </Typography>
        <Tooltip title="Load data from api" arrow>
          <IconButton
            aria-label="Load data from api"
            color="primary"
            onClick={load}
          >
            <CloudDownloadIcon />
          </IconButton>
        </Tooltip>
      </Box>
      <Paper variant="outlined" sx={{ mt: 2, px: 2 }}>
        <Form />
      </Paper>
    </>
  );
};

export default FormPage;
