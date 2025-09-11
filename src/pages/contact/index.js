"use client";
import React, { useState, useRef,useEffect, useMemo } from 'react';

import { 
  Typography, 
  Paper, 
  Grid, 
  Container,
  Box,
  TextField,
  Button,
  Card,
  CardContent,
  Divider,
  Stack,
  Avatar,
 Snackbar,
  Alert,
  
} from "@mui/material";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { ToastContainer } from 'react-toastify';

// Contact related icons
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import BusinessIcon from "@mui/icons-material/Business";
import LaunchIcon from "@mui/icons-material/Launch";
import SendIcon from "@mui/icons-material/Send";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import MapIcon from "@mui/icons-material/Map";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import MathCaptcha from "../../components/MathCaptcha";
import axios from "axios";
import { API } from "../../../src/api";
import { useFormik } from 'formik';
import * as Yup from 'yup';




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
export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    address: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [captchaOk, setCaptchaOk] = useState(false);
 const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [message, setMessage] = useState(""); // message to be displayed once submitted
       const [open, setOpen] = React.useState(false); // to control snackbar
          const vertical = "top";
         const horizontal = "center";
           const [done, setDone] = useState(null);
             const [loading, setLoading] = useState(false);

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

      // Make your API call
        if (!captchaOk) {
    setSnackbar({
      open: true,
      message: "Please verify captcha",
      severity: "error",
    });
    return;
  }
  setLoading(true);
      setIsSubmitting(true);


    await axios.post(
  `${API}/contactUs/contact-us`,
  {
    ...values, // your form data
  }
);


    setOpen(true);

      // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        subject: '',
        address: '',
        message: ''
      });
    }, 2000);
      
      // Reset the form using helpers
      helpers.resetForm();
    } catch (error) {

      console.error("Submission error:", error);
      setMessage("Submission failed. Please try again.");
      setDone(-1);
    }finally {
        setLoading(false); // Hide loader after request finishes (success or error)
      }
  },
});




  const contactInfo = [
    {
      icon: <LocationOnIcon />,
      title: "Address",
      details: "Plot No. 6 & 7, Hardware Park, Sy. No. 1/1, Srisailam Highway, Keshavagiri Post, Via, Pohadi Shareef, Hyderabad - 501510, Telangana, India",
      color: "error.main"
    },
    {
      icon: <PhoneIcon />,
      title: "Phone",
      details: "020 2550 1100",
      color: "success.main"
    },
    {
      icon: <EmailIcon />,
      title: "Email",
      details: "contact@cdacbyp.in",
      color: "primary.main"
    },
    {
      icon: <AccessTimeIcon />,
      title: "Business Hours",
      details: "Monday - Friday: 9:00 AM - 6:00 PM",
      color: "warning.main"
    }
  ];

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>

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
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 4 },
          backgroundColor: "transparent",
        }}
      >
        {/* Breadcrumbs */}
        <Box mb={3}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
            sx={{
              '& .MuiBreadcrumbs-separator': {
                color: 'primary.main'
              }
            }}
          >
            <Link
              underline="hover"
              sx={{ 
                display: "flex", 
                alignItems: "center",
                '&:hover': { color: 'primary.main' }
              }}
              color="text.primary"
              href="/"
            >
              <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Home
            </Link>
            <Typography
              sx={{ display: "flex", alignItems: "center" }}
              color="text.secondary"
            >
              Contact Us
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Main Content Layout */}
        <Grid container spacing={4}>
          {/* Contact Form Section */}
          <Grid item xs={12} lg={8}>
            {/* Page Title */}
            <Box mb={4}>
              <Typography
                variant="h4"
                component="h1"
                fontWeight="bold"
                color="primary"
                gutterBottom
                sx={{
                  background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Contact Us
              </Typography>
              <Box sx={{ width: 60, height: 4, bgcolor: 'primary.main', borderRadius: 2 }} />
            </Box>

            {/* Success Message */}
            {submitSuccess && (
              <Alert 
                severity="success" 
                sx={{ mb: 3 }}
                onClose={() => setSubmitSuccess(false)}
              >
                Your message has been sent successfully! We'll get back to you soon.
              </Alert>
            )}

            {/* Contact Form */}
            <Card 
              elevation={3} 
              sx={{ 
                mb: 4, 
                borderRadius: 3,
                overflow: 'hidden'
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <ContactMailIcon sx={{ mr: 2, fontSize: 32, color: 'primary.main' }} />
                  <Typography variant="h5" fontWeight="bold" color="primary">
                    Get In Touch
                  </Typography>
                </Box>

                <Typography variant="body1" color="text.secondary" mb={4}>
                  Have questions about the Startup Challenge? We're here to help! Fill out the form below 
                  and we'll get back to you as soon as possible.
                </Typography>

                <form   onSubmit={formik.handleSubmit}>
                  <Grid container spacing={3}>
                    {/* Full Name */}
                    <Grid item xs={12} md={6}>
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

                    {/* Email */}
                    <Grid item xs={12} md={6}>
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

                    {/* Phone */}
                    <Grid item xs={12} md={6}>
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

                    {/* Subject */}
                    <Grid item xs={12} md={6}>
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

                    {/* Address */}
                    <Grid item xs={12}>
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

                    {/* Message */}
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
                        <MathCaptcha onCaptchaSolved={setCaptchaOk} />
                    
                    {/* Submit Button */}
                    <Grid item xs={12}>
                      <Box display="flex" justifyContent="center" mt={2}>
                        <Button
                          type="submit"
                          variant="contained"
                          size="large"
                          disabled={isSubmitting}
                          startIcon={<SendIcon />}
                          sx={{
                            px: 6,
                            py: 1.5,
                            borderRadius: 3,
                            fontSize: '1.1rem',
                            fontWeight: 'bold',
                            background: 'linear-gradient(45deg, #1976d2, #42a5f5)',
                            '&:hover': {
                              background: 'linear-gradient(45deg, #1565c0, #1976d2)',
                              transform: 'translateY(-2px)',
                              boxShadow: 6
                            },
                            transition: 'all 0.3s ease'
                          }}
                        >
                          {isSubmitting ? 'Sending...' : 'Send Message'}
                        </Button>
                      </Box>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>

           
          </Grid>

          {/* Enhanced Sidebar */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ position: 'sticky', top: 20 }}>
              {/* Quick References */}
              <Card elevation={3} sx={{ mb: 3, borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" mb={2}>
                    <LaunchIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography
                      variant="h6"
                      fontWeight="bold"
                      color="primary"
                    >
                      Quick References
                    </Typography>
                  </Box>
                  
                  <List sx={{ p: 0 }}>
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open("https://www.meity.gov.in/", "_blank")
                        }
                        sx={{
                          borderRadius: 2,
                          mb: 1,
                          '&:hover': {
                            bgcolor: 'primary.light',
                            color: 'white'
                          }
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="MeitY Official Website" 
                          secondary="Ministry Portal"
                        />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open("https://blockchain.meity.gov.in/", "_blank")
                        }
                        sx={{
                          borderRadius: 2,
                          mb: 1,
                          '&:hover': {
                            bgcolor: 'secondary.light',
                            color: 'white'
                          }
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="National Blockchain Framework" 
                          secondary="Blockchain Initiative"
                        />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open("https://www.cdac.in/", "_blank")
                        }
                        sx={{
                          borderRadius: 2,
                          '&:hover': {
                            bgcolor: 'success.light',
                            color: 'white'
                          }
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary="C-DAC" 
                          secondary="Technology Partner"
                        />
                      </ListItemButton>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>

              {/* Contact Information Card */}
              <Card elevation={3} sx={{ mb: 3, borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary" mb={3}>
                    Contact Information
                  </Typography>
                  
                  <Stack spacing={2}>
                    <Box display="flex" alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.main', mr: 2, width: 40, height: 40 }}>
                        <PhoneIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          Phone Support
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          020 2550 1100
                        </Typography>
                      </Box>
                    </Box>

                    <Divider />

                    <Box display="flex" alignItems="center">
                      <Avatar sx={{ bgcolor: 'secondary.main', mr: 2, width: 40, height: 40 }}>
                        <EmailIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          Email Support
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          bct-challenge@cdac.in
                        </Typography>
                      </Box>
                    </Box>

                    <Divider />

                    
                  </Stack>
                </CardContent>
              </Card>

              {/* Support Topics */}
              {/* <Card elevation={3} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h6" fontWeight="bold" color="primary" mb={2}>
                    How Can We Help?
                  </Typography>
                  
                  <Stack spacing={1}>
                    <Box sx={{ p: 2, bgcolor: 'primary.light', borderRadius: 2, color: 'white' }}>
                      <Typography variant="body2" fontWeight="bold">
                        Challenge Registration
                      </Typography>
                    </Box>
                    <Box sx={{ p: 2, bgcolor: 'secondary.light', borderRadius: 2, color: 'white' }}>
                      <Typography variant="body2" fontWeight="bold">
                        Technical Support
                      </Typography>
                    </Box>
                    <Box sx={{ p: 2, bgcolor: 'success.light', borderRadius: 2, color: 'white' }}>
                      <Typography variant="body2" fontWeight="bold">
                        Application Guidelines
                      </Typography>
                    </Box>
                    <Box sx={{ p: 2, bgcolor: 'warning.light', borderRadius: 2, color: 'white' }}>
                      <Typography variant="body2" fontWeight="bold">
                        General Inquiries
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card> */}
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
