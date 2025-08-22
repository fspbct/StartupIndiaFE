"use client";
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
  IconButton,
  Alert
} from "@mui/material";
import { useState } from "react";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { styled } from "@mui/material/styles";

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

  const handleInputChange = (field) => (event) => {
    setFormData({
      ...formData,
      [field]: event.target.value
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    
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
  };

  function handleClick(event) {
    event.preventDefault();
  }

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

                <form onSubmit={handleSubmit}>
                  <Grid container spacing={3}>
                    {/* Full Name */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Full Name"
                        variant="outlined"
                        required
                        value={formData.fullName}
                        onChange={handleInputChange('fullName')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

                    {/* Email */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Email Address"
                        type="email"
                        variant="outlined"
                        required
                        value={formData.email}
                        onChange={handleInputChange('email')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

                    {/* Phone */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Phone Number"
                        variant="outlined"
                        value={formData.phone}
                        onChange={handleInputChange('phone')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

                    {/* Subject */}
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        label="Subject"
                        variant="outlined"
                        value={formData.subject}
                        onChange={handleInputChange('subject')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

                    {/* Address */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Address"
                        variant="outlined"
                        value={formData.address}
                        onChange={handleInputChange('address')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

                    {/* Message */}
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        multiline
                        rows={4}
                        variant="outlined"
                        required
                        value={formData.message}
                        onChange={handleInputChange('message')}
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: 2,
                            '&:hover fieldset': {
                              borderColor: 'primary.main',
                            },
                          }
                        }}
                      />
                    </Grid>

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

            {/* Location Section */}
            <Card elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <MapIcon sx={{ mr: 2, fontSize: 32, color: 'error.main' }} />
                  <Typography variant="h5" fontWeight="bold" color="primary">
                    Our Location
                  </Typography>
                </Box>

                <Typography variant="h6" fontWeight="bold" color="text.primary" mb={2}>
                  CDAC HYDERABAD
                </Typography>

                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    {contactInfo.map((info, index) => (
                      <Box key={index} mb={3}>
                        <Box display="flex" alignItems="flex-start" mb={1}>
                          <Avatar sx={{ bgcolor: info.color, mr: 2, mt: 0.5 }}>
                            {info.icon}
                          </Avatar>
                          <Box>
                            <Typography variant="h6" fontWeight="bold" color="primary" gutterBottom>
                              {info.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {info.details}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>
                    ))}
                  </Grid>

                  <Grid item xs={12} md={6}>
                    {/* Map placeholder - you can integrate Google Maps here */}
                   
                        <Box sx={{ height: 300, mt: 2, borderRadius: 2, overflow: "hidden" }}>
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
                    
                  </Grid>
                </Grid>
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
                          contact@cdacbyp.in
                        </Typography>
                      </Box>
                    </Box>

                    <Divider />

                    <Box display="flex" alignItems="center">
                      <Avatar sx={{ bgcolor: 'warning.main', mr: 2, width: 40, height: 40 }}>
                        <AccessTimeIcon />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          Business Hours
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Mon - Fri: 9AM - 6PM
                        </Typography>
                      </Box>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>

              {/* Support Topics */}
              <Card elevation={3} sx={{ borderRadius: 3 }}>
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
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
