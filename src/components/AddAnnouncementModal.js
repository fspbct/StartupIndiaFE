import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Select,
  MenuItem,
  FormControlLabel,
  Switch,
  FormControl,
  InputLabel,
} from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";
import { API } from "../api";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const locations = ["header", "footer", "main"];

const validationSchema = yup.object({
  announcement: yup.string().required("Announcement is required"),
  location: yup.string().required("Location is required"),
});

export default function AddAnnouncementModal({ onSuccess }) {
  const [open, setOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const admin = useAuth();

  const formik = useFormik({
    initialValues: {
      announcement: "",
      active: true,
      location: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await axios.post(
          `${API}/announcements`,
          values, // Axios automatically stringifies JSON
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${admin?.accessToken}`,
            },
          }
        );

        setSnackbar({
          open: true,
          message: "Announcement added!",
          severity: "success",
        });
        setOpen(false);
        resetForm();
        if (onSuccess) onSuccess(); // Call parent to refresh list
      } catch (err) {
        // Axios errors store message in err.response?.data or err.message
        const errorMsg = err.response?.data?.message || err.message || "Error";
        setSnackbar({ open: true, message: errorMsg, severity: "error" });
      }
    },
  });

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        sx={{ mb: 2 }}
        onClick={() => setOpen(true)}
      >
        + Add Announcement
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add Announcement</DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Announcement"
              name="announcement"
              fullWidth
              value={formik.values.announcement}
              onChange={formik.handleChange}
              error={Boolean(
                formik.touched.announcement && formik.errors.announcement
              )}
              helperText={
                formik.touched.announcement && formik.errors.announcement
              }
            />
            <FormControl fullWidth>
              <InputLabel>Location</InputLabel>
              <Select
                label="Location"
                name="location"
                value={formik.values.location}
                onChange={formik.handleChange}
                error={Boolean(
                  formik.touched.location && formik.errors.location
                )}
              >
                {locations.map((loc) => (
                  <MenuItem key={loc} value={loc}>
                    {loc}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControlLabel
              control={
                <Switch
                  name="active"
                  checked={formik.values.active}
                  onChange={(e) =>
                    formik.setFieldValue("active", e.target.checked)
                  }
                  color="primary"
                />
              }
              label="Active"
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button color="primary" variant="contained" type="submit">
              Submit
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <Snackbar
        open={snackbar.open}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        autoHideDuration={3000}
        message={snackbar.message}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        ContentProps={{
          sx: {
            background: snackbar.severity === "error" ? "#d32f2f" : "#43a047",
            color: "#fff",
          },
        }}
      />
    </>
  );
}
