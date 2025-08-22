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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import CryptoJS from "crypto-js";
import Turnstile from "react-turnstile";
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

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
  const [openForgotDialog, setOpenForgotDialog] = useState(false);
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [captchaToken, setCaptchaToken] = useState(null); // ✅ store captcha
  const turnstileRef = useRef();

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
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

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0; // ✅ true if no errors
};

  const encryptedPassword = CryptoJS.AES.encrypt(
    formData.password,
    process.env.NEXT_PUBLIC_CRYPTO_SECRET_KEY
  ).toString();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

     if (!captchaToken) {
      setSnackbar({
        open: true,
        message: "Please verify captcha",
        severity: "error",
      });
      return;
    }
    try {
      const res = await axios.post(`${API}/api/admin/login`, {
        ...formData,
        password: encryptedPassword,
        "cf-turnstile-response": captchaToken, // ✅ send captcha token

      });
      const data = res.data;

      if (res.status === 200) {
        setSnackbar({
          open: true,
          message: "Login successful!",
          severity: "success",
        });
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        localStorage.setItem("admin", JSON.stringify(data.admin));
        localStorage.setItem("userRole", data?.admin?.role);
        setRole(data?.admin?.role); // update the context so it's available immediately
        setToken(data.accessToken);
        setRefreshToken(data.refreshToken);

        router.push("/adminPanel");
      } else {
        setSnackbar({
          open: true,
          message: data.message || "Login failed",
          severity: "error",
        });
      }
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response.data.message || "Something went wrong!",
        severity: "error",
      });
      console.error(err);
    }
  };


  const handleRegister = async (e) => {
  e.preventDefault();

   if (!validate()) return;

     if (!captchaToken) {
      setSnackbar({
        open: true,
        message: "Please verify captcha",
        severity: "error",
      });
      return;
    }
  try {
    const encryptedPassword = CryptoJS.AES.encrypt(
      formData.password,
      process.env.NEXT_PUBLIC_CRYPTO_SECRET_KEY
    ).toString();

    const res = await axios.post(`${API}/users/register`, {
      ...formData,
      password: encryptedPassword,
    "cf-turnstile-response": captchaToken, // ✅ send captcha token

    });

    if (res.status === 201) {
      setSnackbar({
        open: true,
        message: "Registration successful! Please log in.",
        severity: "success",
      });
      router.push("/login");
    }
   if (window.turnstile) {
        window.turnstile.reset();
      }
      setCaptchaToken(null);
  } catch (err) {
    if (window.turnstile) {
        window.turnstile.reset();
      }
      setCaptchaToken(null);
    setSnackbar({
      open: true,
      message: err.response?.data?.message || "Registration failed",
      severity: "error",
    });
  }
};

  return (
  <>
    {/* Snackbar */}
    <Snackbar
      open={snackbar.open}
      autoHideDuration={4000}
      onClose={handleCloseSnackbar}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
    >
      <Alert
        onClose={handleCloseSnackbar}
        severity={snackbar.severity}
        variant="filled"
        sx={{ width: "100%" }}
      >
        {snackbar.message}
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
        }}
      >
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          style={{ width: "100%", maxWidth: 480 }}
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
            <Box sx={{ position: "relative", zIndex: 1 }}>
              {/* Logo and Title */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  mb: 4,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mb: 2,
                  }}
                >
                  <img
                    src="/28.png"
                    alt="Startup India Logo"
                    style={{ 
                      width: 64, 
                      height: 64,
                      filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.2))"
                    }}
                    loading="lazy"
                  />
                  <Typography
                    variant="h4"
                    sx={{
                      color: "white",
                      fontWeight: 800,
                      fontSize: { xs: "1.5rem", sm: "1.75rem", md: "2rem" },
                      fontFamily: '"Inter", "Roboto", sans-serif',
                      lineHeight: 1.2,
                      textAlign: "center",
                    }}
                  >
                    Startup Challenge
                  </Typography>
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
      placeholder="john.doe@example.com"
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
<Grid item xs={12}>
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
      placeholder="7894561230"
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
<Grid item xs={12}>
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
          paddingLeft: "50px", // Extra space for start icon
          paddingRight: "50px", // Extra space for end icon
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


                  {/* Captcha & Register Button */}
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 3,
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
                        {/* <Turnstile
                          sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
                          onVerify={(token) => setCaptchaToken(token)}
                          options={{ theme: "light", size: "normal" }}
                        /> */}
                         <Turnstile
                                sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
                                onVerify={(token) => setCaptchaToken(token)}
                                options={{ theme: "light", size: "normal" }}
                              />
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
                        Create Account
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
