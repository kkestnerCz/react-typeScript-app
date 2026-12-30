// mui
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";

// icons
import EditLocationAltIcon from "@mui/icons-material/EditLocationAlt";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";

// routing
import { useNavigate } from "react-router-dom";

// custom components
import BasicModal from "../BasicModal";
import Package3dPreview from "../Package3dPreview";

import { useOrder } from "../../contexts/OrderContext";
import { useOrderApi } from "../../hooks/useOrderApi";

type Props = {
  open: boolean;
  handleClose: () => void;
};

const PreviewModal = ({ open, handleClose }: Props) => {
  const { order, clearOrder } = useOrder();
  const { send } = useOrderApi();
  const navigate = useNavigate();

  const handleSend = async () => {
    const sent = await send();
    if (!sent) return; // stay open with the data, so the user can try again

    clearOrder();
    handleClose();
    navigate("/success");
  };

  return (
    <BasicModal open={open} handleClose={handleClose} labelledBy="preview-title">
      <Typography id="preview-title" variant="h3" component="h2" gutterBottom>
        Preview
      </Typography>
      <Package3dPreview
        senderLine1={`${order.name} ${order.surname}`}
        senderLine2={`${order.street} ${order.houseNr}`}
        senderLine3={order.city}
        senderLine4={order.zipCode}
        phone={order.phone}
      />

      <Grid container sx={{ background: "aliceblue" }}>
        <Grid
          item
          xs={6}
          sx={{ my: 2, justifyContent: "center", display: "flex" }}
        >
          <Button
            variant="outlined"
            startIcon={<EditLocationAltIcon />}
            onClick={handleClose}
          >
            Change address
          </Button>
        </Grid>
        <Grid
          item
          xs={6}
          sx={{ my: 2, justifyContent: "center", display: "flex" }}
        >
          <Button
            variant="contained"
            endIcon={<LocalShippingIcon />}
            onClick={handleSend}
          >
            Send package
          </Button>
        </Grid>
      </Grid>
    </BasicModal>
  );
};

export default PreviewModal;
