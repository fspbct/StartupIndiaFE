

import React, { useState, useRef,useEffect, useMemo } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  TextField,
  Button,
   Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import axios from "axios";
import { API } from "../../../src/api";
import Turnstile from "react-turnstile";


// Letters, numbers, spaces — no special characters (for general names, sectors, addresses)
const alphaNumSpace = /^[A-Za-z0-9\s\-.,()]+$/;
// Validation schema using Yup
const validationSchema = Yup.object({
  fullname: Yup.string().required('Full Name is required'),
  email: Yup.string()
    .email('Enter a valid email')
    .required('Email Address is required'),
  phoneNumber: Yup.string()
      .matches(/^\d{10}$/, "Must be a 10-digit number")
      .required("Contact Number is required"), // Optional phone number, add pattern if desired
  subject: Yup.string().optional().required('subject is required'),
  message: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Address is required"),
address: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Address is required"),
});

const ContactForm = () => {
      const [message, setMessage] = useState(""); // message to be displayed once submitted
      const [open, setOpen] = React.useState(false); // to control snackbar
         const vertical = "top";
        const horizontal = "center";
          const [done, setDone] = useState(null);
            const [loading, setLoading] = useState(false);
              const turnstileRef = useRef();

  const [captchaToken, setCaptchaToken] = useState(null); // ✅ store captcha


  const handleClose = () => {
    setOpen(false);
  };
 const formik = useFormik({
  initialValues: {
    fullname: '',
    email: '',
    phoneNumber: '',
    subject: '',
    message: '',
    address:''
  },
  validationSchema,
  onSubmit: async (values, helpers) => {
    try {
      setLoading(true);  // Show loader
      // Make your API call
    await axios.post(
  `${API}/contactUs/contact-us`,
  {
    ...values, // your form data
    "cf-turnstile-response": captchaToken, // add captcha token in body
  }
);

      console.log('Form submitted:', values);
    setOpen(true);

      setMessage("Form submitted successfully!");
      setDone(1);
      
      // Reset the form using helpers
      helpers.resetForm();
    } catch (error) {
if (window.turnstile) {
        window.turnstile.reset();
      }      setCaptchaToken(null);
      console.error("Submission error:", error);
      setMessage("Submission failed. Please try again.");
    }finally {
        setLoading(false); // Hide loader after request finishes (success or error)
      }
  },
});


  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>

         <ToastContainer />
      
          <Snackbar
                  open={open}
                  autoHideDuration={4000}
                  onClose={handleClose}
                  anchorOrigin={{ vertical, horizontal }}
                >
                  <Alert
                    onClose={handleClose}
                    severity={done == 1 ? "success" : "error"}
                    sx={{
                      width: "100%",
                      color: "white",
                      backgroundColor: done == 1 ? "success.light" : "error.light",
                    }}
                  >
                    {message}
                  </Alert>
                </Snackbar>
      <Typography variant="h4" align="center" gutterBottom>
        Contact CDAC Hyderabad
      </Typography>

      {/* Contact Form Card */}
      <Card elevation={4} sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Get in Touch
          </Typography>

          <Box
            component="form"
            noValidate
            autoComplete="off"
            onSubmit={formik.handleSubmit}
          >
            <Grid container spacing={2}>
              {/* Row 1: Name and Email */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="fullname"
                  required
                  value={formik.values.fullname}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.fullname && Boolean(formik.errors.fullname)}
                  helperText={formik.touched.fullname && formik.errors.fullname}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Email Address"
                  name="email"
                  type="email"
                  required
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                />
              </Grid>

              {/* Row 2: Phone and Subject */}
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  name="phoneNumber"
                  type="tel"
                  value={formik.values.phoneNumber}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.phoneNumber && Boolean(formik.errors.phoneNumber)}
                  helperText={formik.touched.phoneNumber && formik.errors.phoneNumber}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formik.values.subject}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.subject && Boolean(formik.errors.subject)}
                  helperText={formik.touched.subject && formik.errors.subject}
                />
              </Grid>

              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  label="Address"
                  name="address"
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.address && Boolean(formik.errors.address)}
                  helperText={formik.touched.address && formik.errors.address}
                />
              </Grid>

              {/* Row 3: Message */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  minRows={2}
                  label="Message"
                  name="message"
                  variant="outlined"
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.message && Boolean(formik.errors.message)}
                  helperText={formik.touched.message && formik.errors.message}
                />
              </Grid>
 <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 2 }}>
                                  <Turnstile
                                         sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
                                         onVerify={(token) => setCaptchaToken(token)}
                                         options={{ theme: "light", size: "normal" }}
                                       />
                                  </Box>
              {/* Submit Button */}
              <Grid item xs={12}>
                <Box display="flex" justifyContent="center" mt={2}>
                  {/* <Button variant="contained" size="large" type="submit">
                    Submit
                  </Button> */}
                  
                   <Button
          variant="contained"
          size="large"
          type="submit"
          disabled={loading} // Disable button when loading
        >
          {loading ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            'Submit'
          )}
        </Button>
                </Box>
              </Grid>
            </Grid>
          </Box>
        </CardContent>
      </Card>

      
    </Container>
  );
};

export default ContactForm;
