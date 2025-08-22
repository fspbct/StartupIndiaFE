"use client";
import { Typography, Paper, Grid } from "@mui/material";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { ToastContainer } from 'react-toastify';
import React, { useState, useRef,useEffect, useMemo } from 'react';


import {

  TextField,
   Snackbar,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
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


export default function AboutPage() {

  const [message, setMessage] = useState(""); // message to be displayed once submitted
      const [open, setOpen] = React.useState(false); // to control snackbar
         const vertical = "top";
        const horizontal = "center";
          const [done, setDone] = useState(null);
            const [loading, setLoading] = useState(false);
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
      console.error("Submission error:", error);
      setMessage("Submission failed. Please try again.");
    }finally {
        setLoading(false); // Hide loader after request finishes (success or error)
      }
  },
});

  function handleClick(event) {
    event.preventDefault();
  }

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles("dark", {
      backgroundColor: "#1A2027",
    }),
  }));

  return (
    <Paper
      sx={{
        pt: { xs: 2, md: 4 },
        px: { xs: 2, md: 10 },
        pb: { xs: 2, md: 4 },
        backgroundColor: "white",
      }}
    >
      {/* Breadcrumbs */}
      <div role="presentation" onClick={handleClick}>
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
        >
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="black"
            href="/"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Home
          </Link>
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="inherit"
            href="/contact"
          >
            Contact Us
          </Link>
        </Breadcrumbs>
      </div>

      {/* Main Content wrapped in Box */}
      <Box sx={{ flexGrow: 1, marginTop: 2 }}>
        <Grid container spacing={2}>
          {/* Main Content Area */}
          <Grid item xs={12} md={9}>
            <Typography
              variant="h6"
              align="left"
              color="text.primary"
              mb={2}
              sx={{ fontWeight: "bold" }}
            >
              Contact Us{" "}
            </Typography>
            <Card sx={{ maxWidth: "100%" }}>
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
     

      {/* Contact Form Card */}
      <Card elevation={4} sx={{ mb: 4 }}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Contact Form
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
                                      options={{ theme: "light", size: "normal" }} // normal/compact/auto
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

      {/* Google Map & Address Section */}
      <Card elevation={2}>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Our Location
          </Typography>

          <Box
            sx={{
              width: '100%',
              height: 300,
              mb: 2,
              borderRadius: 2,
              overflow: 'hidden',
            }}
          >
            <iframe
              title="CDAC Hyderabad Location"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0 }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3810.5657745327703!2d78.47241262595233!3d17.23984185703737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcba57e67a2bc25%3A0xc0d5031672bc95cd!2sCentre%20for%20Development%20of%20Advanced%20Computing!5e0!3m2!1sen!2sin!4v1755773303195!5m2!1sen!2sin"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </Box>

          <Typography variant="body1" gutterBottom>
            <strong>CDAC HYDERABAD</strong>
            <br />
Plot No. 6 & 7, Hardware Park, Sy No. 1/1, Srisailam Highway, Keshavagiri Post, Via, Pahadi Shareef          <br />
            Hyderabad - 501510, Telangana, India
            <br />
            Phone: 020 2550 3100
            <br />
            Email: contact@cdachyd.in
          </Typography>
        </CardContent>
      </Card>


            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              align="center"
              color="text.secondary"
              mb={2}
                            sx={{ fontWeight: "bold" }}

            >
              Quick References
            </Typography>

            <nav aria-label="main mailbox folders">
              <List>
                <ListItem disablePadding>
                  <ListItemButton onClick={() => window.open('https://www.meity.gov.in/', '_blank')}>
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="MietY" />
                  </ListItemButton>
                </ListItem>
                <Divider />

                <ListItem disablePadding>
                  <ListItemButton onClick={() => window.open('https://blockchain.meity.gov.in/', '_blank')}>
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="National Blockchain Framework" />
                  </ListItemButton>
                </ListItem>
                <Divider />

                <ListItem disablePadding>
                  <ListItemButton onClick={() => window.open('https://www.cdac.in/', '_blank')}>
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="C-DAC" />
                  </ListItemButton>
                </ListItem>
              </List>
            </nav>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
