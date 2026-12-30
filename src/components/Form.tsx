import { useEffect, useState } from "react";

// mui
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";

// form
import { useForm, Controller } from "react-hook-form";

// custom components
import PreviewModal from "./predefinedModals/PreviewModal";

import { emptyOrder, Order, useOrder } from "../contexts/OrderContext";

type Field = {
  name: keyof Order;
  label: string;
  minLength: number;
};

const fields: Field[] = [
  { name: "name", label: "Name", minLength: 2 },
  { name: "surname", label: "Surname", minLength: 2 },
  { name: "street", label: "Street", minLength: 2 },
  { name: "houseNr", label: "House number", minLength: 1 },
  { name: "city", label: "City", minLength: 2 },
  { name: "zipCode", label: "Zip code", minLength: 2 },
  { name: "phone", label: "Phone", minLength: 2 },
];

const Form = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { order, setOrder } = useOrder();
  const { handleSubmit, control, reset } = useForm<Order>({
    defaultValues: order,
  });

  // shows data loaded from the API
  useEffect(() => {
    reset(order);
  }, [order, reset]);

  const submit = handleSubmit((data) => {
    setOrder(data);
    setModalOpen(true);
  });

  return (
    <>
      <form onSubmit={submit} noValidate>
        <Grid container columnSpacing={3}>
          {fields.map(({ name, label, minLength }) => (
            <Grid item xs={12} md={6} key={name} sx={{ mt: 2 }}>
              <Controller
                control={control}
                name={name}
                rules={{
                  required: "This field is required",
                  minLength: {
                    value: minLength,
                    message: `Min length is ${minLength}`,
                  },
                }}
                render={({ field: { ref, ...field }, fieldState: { error } }) => (
                  <TextField
                    {...field}
                    id={name}
                    label={label}
                    fullWidth
                    inputRef={ref}
                    error={Boolean(error)}
                    helperText={error?.message}
                  />
                )}
              />
            </Grid>
          ))}
        </Grid>

        <Grid container>
          <Grid
            item
            xs={6}
            sx={{ my: 2, justifyContent: "center", display: "flex" }}
          >
            <Button variant="outlined" onClick={() => reset(emptyOrder)}>
              Reset
            </Button>
          </Grid>
          <Grid
            item
            xs={6}
            sx={{ my: 2, justifyContent: "center", display: "flex" }}
          >
            <Button type="submit" variant="contained">
              Submit
            </Button>
          </Grid>
        </Grid>
      </form>
      <PreviewModal open={modalOpen} handleClose={() => setModalOpen(false)} />
    </>
  );
};

export default Form;
