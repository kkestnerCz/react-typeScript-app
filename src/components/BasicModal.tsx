import { ReactNode } from "react";

// mui
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import Fade from "@mui/material/Fade";

type Props = {
  open: boolean;
  handleClose: () => void;
  labelledBy: string;
  children?: ReactNode;
};

const modalStyle = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "95%", md: "75%" },
  maxHeight: "95vh",
  overflow: "auto",
  bgcolor: "#fff",
  border: "1px solid",
  borderColor: "primary.main",
  borderRadius: "8px",
  boxShadow: 24,
  p: { xs: 2, md: 4 },
};

const BasicModal = ({ open, handleClose, labelledBy, children }: Props) => (
  <Modal
    aria-labelledby={labelledBy}
    open={open}
    onClose={handleClose}
    closeAfterTransition
  >
    <Fade in={open}>
      <Box sx={modalStyle}>{children}</Box>
    </Fade>
  </Modal>
);

export default BasicModal;
