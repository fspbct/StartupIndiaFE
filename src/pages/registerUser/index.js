"use client";
import React, { useState,useRef } from "react";
import {
  Grid,
  Paper,
  TextField,
  Button,
  Typography,
  IconButton,
  InputAdornment,
  Snackbar,
  Alert,
  Link,
  Box,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  DialogActions
 
} from "@mui/material";
import {
  Security as SecurityIcon,
  Shield as ShieldIcon,
  Verified as VerifiedIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import CryptoJS from "crypto-js";
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import MathCaptcha from "../../components/MathCaptcha";
import { ToastContainer } from 'react-toastify';

const RegisterUser = () => {
   const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    contactNumber: "",
    password: "",
  });



  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const router = useRouter();

  const [captchaToken, setCaptchaToken] = useState(null); // ✅ store captcha
  const [captchaOk, setCaptchaOk] = useState(false);
const [message, setMessage] = useState(""); // message to be displayed once submitted
       const [open, setOpen] = React.useState(false); // to control snackbar
          const vertical = "top";
         const horizontal = "center";
           const [done, setDone] = useState(null);
             const [loading, setLoading] = useState(false);

     const handleClose = () => {
    setOpen(false);
  };

//   const handleChange = (e) => {
//     setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
//   };

    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const validate = () => {
  const newErrors = {};

  // ✅ First name: required, only letters (no special characters/numbers)
  if (!formData.firstName.trim()) {
    newErrors.firstName = "First name is required";
  } else if (!/^[A-Za-z]+$/.test(formData.firstName.trim())) {
    newErrors.firstName = "First name can only contain letters";
  }

  // ✅ Last name: required, only letters
  if (!formData.lastName.trim()) {
    newErrors.lastName = "Last name is required";
  } else if (!/^[A-Za-z]+$/.test(formData.lastName.trim())) {
    newErrors.lastName = "Last name can only contain letters";
  }

  // ✅ Email validation
  if (!formData.email) {
    newErrors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    newErrors.email = "Enter a valid email address";
  }

  // ✅ Phone number validation (10 digits, no alphabets)
  if (!formData.contactNumber) {
    newErrors.contactNumber = "Contact number is required";
  } else if (!/^[6-9]\d{9}$/.test(formData.contactNumber)) {
    newErrors.contactNumber = "Enter a valid 10-digit mobile number";
  }

  // ✅ Password validation
  // At least 8 chars, one uppercase, one lowercase, one number, one special character
  if (!formData.password) {
    newErrors.password = "Password is required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      formData.password
    )
  ) {
    newErrors.password =
      "Password must be at least 8 characters, include 1 uppercase, 1 lowercase, 1 number, and 1 special character";
  }
// other validations ...
  if (!formData.hasAcknowledged) {
    newErrors.hasAcknowledged = "You must confirm before continuing.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0; // ✅ true if no errors
};

 

// Add this state to your component
const [privacyDialogOpen, setPrivacyDialogOpen] = useState(false);

// Privacy Policy Dialog Component
const PrivacyPolicyDialog = ({ open, onClose }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          maxHeight: '80vh'
        }
      }}
    >
      <DialogTitle sx={{ 
        pb: 1, 
        pr: 6,
        background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
        color: 'white'
      }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <ShieldIcon />
          <Typography variant="h6" component="div">
            Data Privacy & Security Policy
          </Typography>
        </Box>
        <IconButton
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: 'white'
          }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', fontWeight: 600 }}>
            Your Data is Safe With Us
          </Typography>
          <Typography variant="body1" sx={{ color: '#666', lineHeight: 1.6 }}>
            We are committed to protecting your privacy and ensuring the security of all information you provide during the application process.
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', fontWeight: 600, mb: 2 }}>
            Our Commitments to You
          </Typography>
          
          <List sx={{ py: 0 }}>
            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <LockIcon sx={{ color: '#4caf50' }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                    Secure Data Storage
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    All submitted documents and personal information are encrypted and stored securely using industry-standard protocols.
                  </Typography>
                }
              />
            </ListItem>

            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <SecurityIcon sx={{ color: '#4caf50' }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                    Limited Access & Purpose
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Your data is accessed only by authorized personnel for evaluation purposes and will never be used for commercial gain or shared with third parties.
                  </Typography>
                }
              />
            </ListItem>

            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <VerifiedIcon sx={{ color: '#4caf50' }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                    Data Retention Policy
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    Application data is retained only for the duration necessary for evaluation and legal compliance, then securely disposed of.
                  </Typography>
                }
              />
            </ListItem>

            <ListItem sx={{ px: 0, py: 1 }}>
              <ListItemIcon sx={{ minWidth: 40 }}>
                <ShieldIcon sx={{ color: '#4caf50' }} />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#333' }}>
                    Your Rights
                  </Typography>
                }
                secondary={
                  <Typography variant="body2" sx={{ color: '#666' }}>
                    You have the right to request access to, correction of, or deletion of your personal data at any time during the process.
                  </Typography>
                }
              />
            </ListItem>
          </List>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box sx={{ 
          backgroundColor: '#f8f9fa', 
          borderRadius: 2, 
          p: 3,
          border: '1px solid #e9ecef'
        }}>
          <Typography variant="body2" sx={{ color: '#495057', fontStyle: 'italic', textAlign: 'center' }}>
            "We understand that your startup ideas and business information are valuable. 
            Rest assured that all data submitted through this application is treated with the highest level of confidentiality and security."
          </Typography>
        </Box>
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2, backgroundColor: '#f8f9fa' }}>
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            borderRadius: 2,
            px: 4,
            py: 1,
            background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #1565c0 0%, #1e88e5 100%)',
            }
          }}
        >
          I Understand
        </Button>
      </DialogActions>
    </Dialog>
  );
};
const handleRegister = async (e) => {
  e.preventDefault();
  if (!validate()) return;

  if (!captchaOk) {
    setSnackbar({
      open: true,
      message: "Please verify captcha",
      severity: "error",
    });
    return;
  }

  try {
    setLoading(true); // ✅ Start loader

    const res = await axios.post(`${API}/users/register`, {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      contactNumber: formData.contactNumber,
      password: formData.password, // ✅ No encryption needed
      role: formData.role || "user",
      hasAcknowledged: formData.hasAcknowledged
    }, {
      timeout: 15000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    // ✅ Check for 201 (Created) instead of 200
    if (res.status === 201) {
      // ✅ Show success message using your modal/dialog system
      setOpen(true);
      setMessage("Registration successful! Please check your email to verify your account.");
      setDone(1);

      // ✅ Also show snackbar for immediate feedback
      setSnackbar({
        open: true,
        message: "Registration successful! Check your email to verify your account.",
        severity: "success",
      });

      // ✅ Clear form fields
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
        password: "",
        confirmPassword: "", // ✅ Don't forget this if you have it
        hasAcknowledged: false,
        role: "user" // ✅ Reset role if needed
      });

      // ✅ Clear captcha
      setCaptchaToken(null);
      // ✅ Delay redirect so message is visible
      setTimeout(() => {
          setOpen(false);      // close modal

        router.push("/login");
      }, 3000);
    }

  } catch (err) {
    console.error("Registration error:", err);
    
    // ✅ Clear captcha on error
    setCaptchaToken(null);
    if (captchaRef.current) {
      captchaRef.current.reset();
    }

    // ✅ Get error message
    const errorMessage = err.response?.data?.message || 
                        err.message || 
                        "Registration failed. Please try again.";

    // ✅ Show error in both snackbar and modal
    setSnackbar({
      open: true,
      message: errorMessage,
      severity: "error",
    });

    setOpen(true);
    setMessage(errorMessage);
    setDone(-1);

  } finally {
    setLoading(false); // ✅ Hide loader after request finishes
  }
};


  return (
  <>
    {/* Snackbar */}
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

    {/* Grid Layout */}
    <Grid container sx={{ minHeight: "100vh" }}>
      {/* Left - Login */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8fafc",
          px: { xs: 2, sm: 4, md: 6 },
          py: { xs: 4, md: 0 },
              mt: { xs: 2, sm: 4, md: 6 }, // Added responsive top margin
  minHeight: { xs: 'fit-content', sm: '500px', md: '600px' },

        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", maxWidth: 580 }}
        >
          <Paper
            elevation={12}
            sx={{
              p: { xs: 4, sm: 6, md: 8 },
              borderRadius: 4,
              background: "linear-gradient(135deg, #1976d2 0%, #1565c0 100%)",
              width: "100%",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.05) 100%)",
                zIndex: 0,
                
              },
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1}}>
              {/* Logo and Title */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                
<Box >
                                {/* Rocket icon to match the image - you can replace with your logo */}
                                <Box
                                  sx={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 2,
                                    justifyContent: "center", // Centers the content
                                    width: "100%", // Ensures full width for proper alignment
                                  }}
                                >
                                  <img
                                    src="/logo-3.png"
                                    alt="Startup India Logo"
                                    style={{ width: 80, height: 80, alignItems: "center" }}
                                    loading="lazy"
                                  />
                
                                  <Typography
                                    variant="h5"
                                    sx={{
                                      color: "white",
                                      fontWeight: 800, // Extra Bold weight
                                      fontSize: "2rem",
                                      fontFamily: '"Roboto", sans-serif',
                                    }}
                                  >
                                    Startup Challenge
                                  </Typography>
                                </Box>
                              </Box>

                <Typography
                  variant="h6"
                  sx={{
                    color: "rgba(255, 255, 255, 0.9)",
                    fontWeight: 500,
                    fontSize: { xs: "1rem", sm: "1.1rem" },
                    textAlign: "center",
                  }}
                >
                  Create Your Account
                </Typography>
                
                <Box
                  sx={{
                    width: 60,
                    height: 3,
                    backgroundColor: "rgba(255, 255, 255, 0.3)",
                    borderRadius: 2,
                    mt: 1,
                  }}
                />
              </Box>

              <Box component="form" onSubmit={handleRegister} noValidate>
                <Grid container spacing={3}>
                  {/* First & Last Name */}
                <Grid item xs={12} sm={6}>
  <Box sx={{ position: 'relative' }}>
    <TextField
      fullWidth
      label="First Name"
      name="firstName"
      value={formData.firstName}
      onChange={handleChange}
      required
      variant="outlined"
      size="medium"
      error={!!errors.firstName}
      helperText={errors.firstName}
      sx={{
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          fontSize: "1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
          transition: "all 0.3s ease",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#64B5F6",
          transform: "translate(14px, -9px) scale(0.85)",
        },
        "& .MuiInputLabel-root.Mui-error": {
          color: "#f44336",
        },
        "& .MuiOutlinedInput-root": {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1.5px",
            transition: "all 0.3s ease",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transform: "translateY(-1px)",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            transform: "translateY(-1px)",
            boxShadow: "0 8px 32px rgba(100, 181, 246, 0.3)",
            "& fieldset": {
              borderColor: "#64B5F6",
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            backgroundColor: "rgba(244, 67, 54, 0.08)",
            "& fieldset": {
              borderColor: "#f44336",
            },
          },
        },
        "& .MuiInputBase-input": {
          color: "white",
          fontSize: "1rem",
          fontWeight: 400,
          padding: "16px 14px",
          letterSpacing: "0.01em",
          "&::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
          },
        },
        "& .MuiFormHelperText-root": {
          color: "#f44336",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginTop: "6px",
          marginLeft: "4px",
          "&.Mui-error": {
            color: "black",
          },
        },
        // Enhanced autofill styling
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.15) inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "12px",
          transition: "background-color 5000s ease-in-out 0s",
        },
        "& input:-webkit-autofill:hover": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.2) inset",
        },
        "& input:-webkit-autofill:focus": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.25) inset",
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <PersonIcon sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.2rem" }} />
          </InputAdornment>
        ),
      }}
    />
  </Box>
</Grid>


                  <Grid item xs={12} sm={6}>
  <Box sx={{ position: 'relative' }}>
    <TextField
      fullWidth
      label="Last Name"
      name="lastName"
      value={formData.lastName}
      onChange={handleChange}
      required
      variant="outlined"
      size="medium"
      error={!!errors.lastName}
      helperText={errors.lastName}
      sx={{
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          fontSize: "1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
          transition: "all 0.3s ease",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#64B5F6",
          transform: "translate(14px, -9px) scale(0.85)",
        },
        "& .MuiInputLabel-root.Mui-error": {
          color: "#f44336",
        },
        "& .MuiOutlinedInput-root": {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1.5px",
            transition: "all 0.3s ease",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transform: "translateY(-1px)",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            transform: "translateY(-1px)",
            boxShadow: "0 8px 32px rgba(100, 181, 246, 0.3)",
            "& fieldset": {
              borderColor: "#64B5F6",
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            backgroundColor: "rgba(244, 67, 54, 0.08)",
            "& fieldset": {
              borderColor: "#f44336",
            },
          },
        },
        "& .MuiInputBase-input": {
          color: "white",
          fontSize: "1rem",
          fontWeight: 400,
          padding: "16px 14px",
          letterSpacing: "0.01em",
          "&::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
          },
        },
        "& .MuiFormHelperText-root": {
          color: "#f44336",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginTop: "6px",
          marginLeft: "4px",
          "&.Mui-error": {
            color: "black",
          },
        },
        // Enhanced autofill styling
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.15) inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "12px",
          transition: "background-color 5000s ease-in-out 0s",
        },
        "& input:-webkit-autofill:hover": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.2) inset",
        },
        "& input:-webkit-autofill:focus": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.25) inset",
        },
      }}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <PersonIcon sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.2rem" }} />
          </InputAdornment>
        ),
      }}
    />
  </Box>
</Grid>


                  {/* Email */}
                 {/* Email */}
<Grid item xs={12}>
  <Box sx={{ position: 'relative' }}>
    <TextField
      fullWidth
      label="Email Address"
      name="email"
      type="email"
      value={formData.email}
      onChange={handleChange}
      required
      variant="outlined"
      size="medium"
      error={!!errors.email}
      helperText={errors.email}
      // placeholder="Email"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <EmailIcon sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.2rem" }} />
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          fontSize: "1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
          transition: "all 0.3s ease",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#64B5F6",
          transform: "translate(14px, -9px) scale(0.85)",
        },
        "& .MuiInputLabel-root.Mui-error": {
          color: "#f44336",
        },
        "& .MuiOutlinedInput-root": {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1.5px",
            transition: "all 0.3s ease",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transform: "translateY(-1px)",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            transform: "translateY(-1px)",
            boxShadow: "0 8px 32px rgba(100, 181, 246, 0.3)",
            "& fieldset": {
              borderColor: "#64B5F6",
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            backgroundColor: "rgba(244, 67, 54, 0.08)",
            "& fieldset": {
              borderColor: "#f44336",
            },
          },
        },
        "& .MuiInputBase-input": {
          color: "white",
          fontSize: "1rem",
          fontWeight: 400,
          padding: "16px 14px",
          paddingLeft: "50px", // Space for start icon
          letterSpacing: "0.01em",
          "&::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
          },
        },
        "& .MuiFormHelperText-root": {
          color: "#f44336",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginTop: "6px",
          marginLeft: "4px",
          "&.Mui-error": {
            color: "black",
          },
        },
        // Enhanced autofill styling
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.15) inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "12px",
          transition: "background-color 5000s ease-in-out 0s",
        },
        "& input:-webkit-autofill:hover": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.2) inset",
        },
        "& input:-webkit-autofill:focus": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.25) inset",
        },
      }}
    />
  </Box>
</Grid>


                  {/* Phone */}
<Grid item xs={6}>
  <Box sx={{ position: 'relative' }}>
    <TextField
      fullWidth
      label="Phone Number"
      name="contactNumber"
      type="tel"
      value={formData.contactNumber}
      onChange={handleChange}
      required
      variant="outlined"
      size="medium"
      error={!!errors.contactNumber}
      helperText={errors.contactNumber}
      // placeholder="7894561230"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <PhoneIcon sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.2rem" }} />
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          fontSize: "1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
          transition: "all 0.3s ease",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#64B5F6",
          transform: "translate(14px, -9px) scale(0.85)",
        },
        "& .MuiInputLabel-root.Mui-error": {
          color: "#f44336",
        },
        "& .MuiOutlinedInput-root": {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1.5px",
            transition: "all 0.3s ease",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transform: "translateY(-1px)",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            transform: "translateY(-1px)",
            boxShadow: "0 8px 32px rgba(100, 181, 246, 0.3)",
            "& fieldset": {
              borderColor: "#64B5F6",
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            backgroundColor: "rgba(244, 67, 54, 0.08)",
            "& fieldset": {
              borderColor: "#f44336",
            },
          },
        },
        "& .MuiInputBase-input": {
          color: "white",
          fontSize: "1rem",
          fontWeight: 400,
          padding: "16px 14px",
          paddingLeft: "50px", // Space for start icon
          letterSpacing: "0.01em",
          fontFamily: "monospace", // Better for phone numbers
          "&::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
            fontFamily: "inherit",
          },
        },
        "& .MuiFormHelperText-root": {
          color: "#f44336",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginTop: "6px",
          marginLeft: "4px",
          "&.Mui-error": {
            color: "black",
          },
        },
        // Enhanced autofill styling
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.15) inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "12px",
          transition: "background-color 5000s ease-in-out 0s",
        },
        "& input:-webkit-autofill:hover": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.2) inset",
        },
        "& input:-webkit-autofill:focus": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.25) inset",
        },
      }}
    />
  </Box>
</Grid>

 
                 {/* Password */}
<Grid item xs={6} sm={8} md={6}> {/* Adjust breakpoints as needed */}
  <Box sx={{ position: 'relative' }}>
    <TextField
      fullWidth
      label="Password"
      name="password"
      type={showPassword ? "text" : "password"}
      value={formData.password}
      onChange={handleChange}
      required
      variant="outlined"
      size="medium"
      error={!!errors.password}
      helperText={errors.password}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <LockIcon sx={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "1.2rem" }} />
          </InputAdornment>
        ),
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label="toggle password visibility"
              onClick={() => setShowPassword(!showPassword)}
              edge="end"
              sx={{ 
                color: "rgba(255, 255, 255, 0.7)",
                transition: "all 0.3s ease",
                "&:hover": {
                  color: "white",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  transform: "scale(1.1)",
                },
                "&:active": {
                  transform: "scale(0.95)",
                },
              }}
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
      sx={{
        "& .MuiInputLabel-root": {
          color: "rgba(255, 255, 255, 0.9)",
          fontSize: "1rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
          transition: "all 0.3s ease",
        },
        "& .MuiInputLabel-root.Mui-focused": {
          color: "#64B5F6",
          transform: "translate(14px, -9px) scale(0.85)",
        },
        "& .MuiInputLabel-root.Mui-error": {
          color: "#f44336",
        },
        "& .MuiOutlinedInput-root": {
          backgroundColor: "rgba(255, 255, 255, 0.08)",
          borderRadius: "12px",
          backdropFilter: "blur(10px)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          "& fieldset": {
            borderColor: "rgba(255, 255, 255, 0.2)",
            borderWidth: "1.5px",
            transition: "all 0.3s ease",
          },
          "&:hover": {
            backgroundColor: "rgba(255, 255, 255, 0.12)",
            transform: "translateY(-1px)",
            "& fieldset": {
              borderColor: "rgba(255, 255, 255, 0.4)",
            },
          },
          "&.Mui-focused": {
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            transform: "translateY(-1px)",
            boxShadow: "0 8px 32px rgba(100, 181, 246, 0.3)",
            "& fieldset": {
              borderColor: "#64B5F6",
              borderWidth: "2px",
            },
          },
          "&.Mui-error": {
            backgroundColor: "rgba(244, 67, 54, 0.08)",
            "& fieldset": {
              borderColor: "#f44336",
            },
          },
        },
        "& .MuiInputBase-input": {
          color: "white",
          fontSize: "1rem",
          fontWeight: 400,
          padding: "16px 14px",
          letterSpacing: "0.01em",
          // paddingLeft: "20px", // Extra space for start icon
          // paddingRight: "20px", // Extra space for end icon
          "&::placeholder": {
            color: "rgba(255, 255, 255, 0.5)",
            opacity: 1,
          },
        },
        "& .MuiFormHelperText-root": {
          color: "#f44336",
          fontSize: "0.875rem",
          fontWeight: 500,
          marginTop: "6px",
          marginLeft: "4px",
          "&.Mui-error": {
            color: "black",
          },
        },
        // Enhanced autofill styling
        "& input:-webkit-autofill": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.15) inset",
          WebkitTextFillColor: "white",
          caretColor: "white",
          borderRadius: "12px",
          transition: "background-color 5000s ease-in-out 0s",
        },
        "& input:-webkit-autofill:hover": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.2) inset",
        },
        "& input:-webkit-autofill:focus": {
          WebkitBoxShadow: "0 0 0 100px rgba(100, 181, 246, 0.25) inset",
        },
      }}
    />
  </Box>
</Grid>

<Grid item xs={12}>
  <Box sx={{ 
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 2,
    p: 3,
    border: '1px solid rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)'
  }}>
    <FormControlLabel
      control={
        <Checkbox
          checked={formData.hasAcknowledged || false}
          onChange={(e) =>
            setFormData({ ...formData, hasAcknowledged: e.target.checked })
          }
          sx={{
            color: "rgba(255, 255, 255, 0.7)",
            "&.Mui-checked": { 
              color: "#64B5F6",
              '& .MuiSvgIcon-root': {
                filter: 'drop-shadow(0 0 6px rgba(100, 181, 246, 0.4))'
              }
            },
            "&:hover": {
              backgroundColor: "rgba(255, 255, 255, 0.08)"
            },
            borderRadius: 1
          }}
        />
      }
      label={
        <Box sx={{ ml: 1 }}>
          <Typography sx={{ 
            color: "white", 
            fontSize: "0.9rem",
            fontWeight: 500,
            lineHeight: 1.5,
            mb: 1
          }}>
            I acknowledge that I have reviewed all information and agree to proceed
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Typography sx={{ 
              color: "rgba(255, 255, 255, 0.8)", 
              fontSize: "0.85rem"
            }}>
              By checking this box, you confirm that all provided information is accurate.
            </Typography>
            <Link
              component="button"
              type="button"
              onClick={(e) => {
                e.preventDefault();
                setPrivacyDialogOpen(true);
              }}
              sx={{
                color: "#64B5F6",
                fontSize: "0.85rem",
                textDecoration: "none",
                fontWeight: 500,
                "&:hover": {
                  textDecoration: "underline",
                  color: "#90CAF9"
                },
                cursor: "pointer"
              }}
            >
              Learn about our data privacy policy →
            </Link>
          </Box>
        </Box>
      }
      sx={{
        alignItems: 'flex-start',
        margin: 0,
        width: '100%'
      }}
    />
    
    {errors.hasAcknowledged && (
      <Box sx={{ 
        mt: 2,
        p: 2,
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        borderRadius: 1,
        border: '1px solid rgba(244, 67, 54, 0.3)'
      }}>
        <Typography sx={{ 
          color: "#f44336", 
          fontSize: "0.875rem",
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 1
        }}>
          <SecurityIcon sx={{ fontSize: '1rem' }} />
          {errors.hasAcknowledged}
        </Typography>
      </Box>
    )}
  </Box>

  {/* Privacy Policy Dialog */}
  <PrivacyPolicyDialog 
    open={privacyDialogOpen} 
    onClose={() => setPrivacyDialogOpen(false)} 
  />
</Grid>


                  {/* Captcha & Register Button */}
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 0.1,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          "& iframe": {
                            borderRadius: 2,
                            overflow: "hidden",
                          },
                        }}
                      >
                                    <MathCaptcha onCaptchaSolved={setCaptchaOk}  />
                        
                      </Box>

                      <Button
                        type="submit"
                        variant="contained"
                        fullWidth
                        size="large"
                        
                        sx={{
                          
                          py: 1.5,
                          borderRadius: 3,
                          bgcolor: "white",
                          color: "#1976d2",
                          fontWeight: 600,
                          fontSize: "1rem",
                          textTransform: "none",
                          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                          "&:hover": {
                            bgcolor: "#f8f9ff",
                            color: "#1565c0",
                            transform: "translateY(-1px)",
                            boxShadow: "0 6px 16px rgba(0, 0, 0, 0.2)",
                          },
                          "&:active": {
                            transform: "translateY(0px)",
                          },
                          transition: "all 0.2s ease-in-out",
                        }}
                      >
                          {loading ? <CircularProgress size={24} color="inherit" /> : "Register"}

                          {/* {loading ? <CircularProgress size={24} color="inherit" /> : "Register"} */}

                      </Button>
                      

                      <Typography
                        variant="body2"
                        sx={{ 
                          color: "rgba(255, 255, 255, 0.8)",
                          textAlign: "center",
                        }}
                      >
                        Already have an account?{" "}
                        <Link 
                          href="/login" 
                          style={{ 
                            color: "white", 
                            textDecoration: "none",
                            fontWeight: 600,
                            borderBottom: "1px solid transparent",
                            transition: "border-bottom-color 0.2s ease",
                          }}
                          onMouseEnter={(e) => {
                            e.target.style.borderBottomColor = "white";
                          }}
                          onMouseLeave={(e) => {
                            e.target.style.borderBottomColor = "transparent";
                          }}
                        >
                          Sign In
                        </Link>
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </Paper>
        </motion.div>
      </Grid>

      {/* Right - Image/Video */}
      <Grid
        item
        xs={false}
        md={6}
        
        sx={{
                        mt: { xs: 2, sm: 4, md: 6 }, // Added responsive top margin

          position: "relative",
          backgroundImage: 'url("/awards1/illustration.png")',
          backgroundRepeat: "no-repeat",
          backgroundSize: { xs: "80%", md: "70%", lg: "60%" },
          backgroundPosition: "center",
          backgroundColor: "#ffffff",
          display: { xs: "none", md: "flex" },
          alignItems: "center",
          justifyContent: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, rgba(25, 118, 210, 0.05) 0%, rgba(21, 101, 192, 0.1) 100%)",
            zIndex: 1,
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            bottom: 40,
            left: 40,
            right: 40,
            zIndex: 2,
            textAlign: "center",
            display: { xs: "none", lg: "block" },
          }}
        >
          <Typography
            variant="h5"
            sx={{
              color: "#1976d2",
              fontWeight: 700,
              mb: 2,
              fontFamily: '"Inter", "Roboto", sans-serif',
            }}
          >
            Join the Innovation Journey
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: "#666",
              maxWidth: 400,
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Connect with entrepreneurs, showcase your ideas, and be part of India's startup ecosystem.
          </Typography>
        </Box>
      </Grid>
    </Grid>
  </>
);

};

export default RegisterUser;
