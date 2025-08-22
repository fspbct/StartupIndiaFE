// components/AdminExpiryDate.js
import React, { useEffect, useState } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Typography } from '@mui/material';
import axios from "axios";
import { API } from '../api';
import { useAuth } from '../context/AuthContext';
import Snackbar from "@mui/material/Snackbar";
import MuiAlert from "@mui/material/Alert";
export default function AddExpiryDate() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
    const admin = useAuth();
 const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success", // "error" | "warning" | "info" | "success"
  });

  const handleClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const formik = useFormik({
    initialValues: {
      expiryDate: '',
    },
    validationSchema: Yup.object({
      expiryDate: Yup.date()
        .required('Expiry date is required')
        .min(new Date(), 'Expiry date cannot be in the past'),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);
  try {
  const response = await axios.post(
    `${API}/expiry-date`,
    {
      expiryDate: values.expiryDate,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${admin?.accessToken}`,
      },
    }
  );

  if (response.status !== 200) {
    throw new Error("Failed to save expiry date");
  }

  setSnackbar({
        open: true,
        message: "Expiry date set successfully",
        severity: "success",
      });
} catch (err) {
  setError(err.response?.data?.message || err.message);
    setSnackbar({
        open: true,
        message: err.response?.data?.message || "Failed to save expiry date",
        severity: "error",
      });
}
 finally {
        setSubmitting(false);
      }
    },
  });

  useEffect(() => {
    async function fetchExpiry() {
      try {
  const res = await axios.get(`${API}/expiry-date`, {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${admin?.accessToken}`, // optional if needed
    },
  });

  const data = res.data;

  if (data.expiryDate) {
    formik.setFieldValue(
      "expiryDate",
      new Date(data.expiryDate).toISOString().slice(0, 16)
    );
  }
} catch (err) {
  setError(err.response?.data?.message || "Failed to load expiry date");
}finally {
        setLoading(false);
      }
    }
    fetchExpiry();
  }, [admin]);

  if (loading) return <div>Loading...</div>;

  return (
    <Box sx={{ maxWidth: 400, mx: 'auto', mt: 4, p: 3, border: '1px solid #ccc' }}>
      <Typography variant="h6" mb={2}>
        Set Startup Registration Expiry Date
      </Typography>
      <form onSubmit={formik.handleSubmit}>
        <TextField
          fullWidth
          id="expiryDate"
          name="expiryDate"
          label="Expiry Date and Time"
          type="datetime-local"
          value={formik.values.expiryDate}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.expiryDate && Boolean(formik.errors.expiryDate)}
          helperText={formik.touched.expiryDate && formik.errors.expiryDate}
          InputLabelProps={{ shrink: true }}
          margin="normal"
        />
        {error && <Typography color="error">{error}</Typography>}
        <Button 
          color="primary" 
          variant="contained" 
          fullWidth 
          type="submit" 
          disabled={formik.isSubmitting}
        >
          Save Expiry Date
        </Button>
      </form>
       {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          severity={snackbar.severity}
          onClose={handleClose}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Box>
  );
}
