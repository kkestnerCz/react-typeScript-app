import Backdrop from "@mui/material/Backdrop";
import LinearProgress from "@mui/material/LinearProgress";
import Box from "@mui/material/Box";

import { useStatus } from "../../contexts/StatusContext";

const AppLoader = () => {
  const { loading } = useStatus();

  return (
    <Backdrop sx={{ color: "#fff", zIndex: 4000 }} open={loading}>
      <Box sx={{ width: "30%", minWidth: "200px" }}>
        <LinearProgress aria-label="Loading" />
      </Box>
    </Backdrop>
  );
};

export default AppLoader;
