import { SyntheticEvent, useEffect, useState } from "react";

// mui
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

import { useStatus } from "../../contexts/StatusContext";

const InfoBar = () => {
  const { alert } = useStatus();
  const [open, setOpen] = useState(false);

  // every new alert opens the bar again
  useEffect(() => {
    if (alert) setOpen(true);
  }, [alert]);

  const handleClose = (event?: SyntheticEvent | Event, reason?: string) => {
    if (reason !== "clickaway") setOpen(false);
  };

  if (!alert) return null;

  return (
    <Snackbar
      anchorOrigin={{ horizontal: "center", vertical: "bottom" }}
      open={open}
      autoHideDuration={6000}
      onClose={handleClose}
    >
      <Alert onClose={handleClose} severity={alert.type} sx={{ width: "100%" }}>
        {alert.message}
      </Alert>
    </Snackbar>
  );
};

export default InfoBar;
