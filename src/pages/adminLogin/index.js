"use client";
import React, { useState } from "react";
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

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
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

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    let temp = {};
    temp.email = formData.email ? "" : "Email is required";
    temp.password = formData.password ? "" : "Password is required";
    setErrors(temp);
    return Object.values(temp).every((x) => x === "");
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
            justifyContent: "flex-end",
            backgroundColor: "white",
            px: 8,
          }}
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ width: "100%", maxWidth: 500 }}
          >
            <Paper
              elevation={6}
              sx={{
                p: { xs: 6, sm: 8, md: 12 }, // Responsive padding
                borderRadius: 3,
                backgroundColor: "#1976d2",
                width: "100%",
                maxWidth: { xs: "100%", md: "100%" }, // Allow bigger width on larger screens
                minHeight: { xs: 300, sm: 400, md: 700 }, // Increase height in a responsive way
                mx: "auto", // Center horizontally
              }}
            >
              <Box mb={2}>
                {/* Rocket icon to match the image - you can replace with your logo */}
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 0,
                    mb: 2,
                    justifyContent: "center", // Centers the content
                    width: "100%", // Ensures full width for proper alignment
                  }}
                >
                  <img
                    src="/awards1/Logo.png"
                    alt="Startup India Logo"
                    style={{ width: 80, height: 80, alignItems: "center" }}
                    loading="lazy"
                  />

                  <Typography
                    variant="h2"
                    sx={{
                      color: "white",
                      fontWeight: 1000, // Extra Bold weight
                      fontSize: "2rem",
                      fontFamily: '"Roboto", sans-serif',
                    }}
                  >
                    Grand <br></br>Challenge
                  </Typography>
                </Box>
              </Box>
              <Typography
                variant="h6"
                textAlign="center"
                fontWeight="bold"
                color="white"
                gutterBottom
              >
                Admin Login
              </Typography>

              <Box component="form" onSubmit={handleSubmit} noValidate>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  margin="normal"
                  value={formData.email}
                  onChange={handleChange}
                  error={!!errors.email}
                  helperText={errors.email}
                  sx={{
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.3)",
                      },
                      "&:hover fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.5)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "white",
                      },
                    },
                    "& .MuiInputBase-input": {
                      color: "white",
                    },

                    // 🔹 Remove yellow/white autofill background
                    "& input:-webkit-autofill": {
                      WebkitBoxShadow: "0 0 0 100px transparent inset", // match your dark bg
                      WebkitTextFillColor: "white",
                      caretColor: "white",
                      transition: "background-color 5000s ease-in-out 0s", // prevents flash
                    },
                    "& input:-webkit-autofill:focus": {
                      WebkitBoxShadow: "0 0 0 100px transparent inset",
                      WebkitTextFillColor: "white",
                      caretColor: "white",
                    },
                  }}
                />

                <TextField
                  fullWidth
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  margin="normal"
                  value={formData.password}
                  onChange={handleChange}
                  error={!!errors.password}
                  helperText={errors.password}
                  sx={{
                    "& .MuiInputLabel-root": {
                      color: "white",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "white",
                    },
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.3)",
                      },
                      "&:hover fieldset": {
                        borderColor: "rgba(255, 255, 255, 0.5)",
                      },
                      "&.Mui-focused fieldset": {
                        borderColor: "white",
                      },
                    },
                    "& .MuiInputBase-input": {
                      color: "white",
                    },

                    // 🔹 Remove yellow/white autofill background
                    "& input:-webkit-autofill": {
                      WebkitBoxShadow: "0 0 0 100px transparent inset", // match your dark bg
                      WebkitTextFillColor: "white",
                      caretColor: "white",
                      transition: "background-color 5000s ease-in-out 0s", // prevents flash
                    },
                    "& input:-webkit-autofill:focus": {
                      WebkitBoxShadow: "0 0 0 100px transparent inset",
                      WebkitTextFillColor: "white",
                      caretColor: "white",
                    },
                  }}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword((prev) => !prev)}
                          edge="end"
                          sx={{ color: "white" }}
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />

                <Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mt={1}
                >
                  <Link
                    href="#"
                    underline="hover"
                    variant="body2"
                    onClick={(e) => {
                      e.preventDefault(); // Prevent page jump
                      setOpenForgotDialog(true);
                    }}
                    color="white"
                  >
                    Forgot password?
                  </Link>
                </Box>
 <Box
  sx={{
    width: "100%",
    display: "flex",
    justifyContent: "center",
    mt: 2, // margin-top
    "& iframe": {
      maxWidth: "20%", // prevent overflow
      height: "auto",
    },
  }}
>
  <Turnstile
    sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
    onVerify={(token) => setCaptchaToken(token)}
    options={{ theme: "light", size: "normal" }} // normal/compact/auto
  />
</Box>

                <Button
                  type="submit"
                  variant="contained"
                  fullWidth
                  size="large"
                  sx={{
                    mt: 3,
                    bgcolor: "white",
                    color: "#1976d2",
                    "&:hover": {
                      bgcolor: "#f5f5f5", // Light gray on hover
                      color: "#115293", // Darker blue on hover
                    },
                  }}
                >
                  Login
                </Button>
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
            backgroundImage: 'url("/awards1/illustration.png")',
            backgroundRepeat: "no-repeat",
            backgroundSize: "62%", // or '100% 100%' for exact fit
            backgroundPosition: "25% center",
            backgroundColor: "white",
          }}
        >
          {/* <Box sx={{ height: '100%', backgroundColor: 'rgba(0, 0, 0, 0.2)' }} /> */}
        </Grid>
      </Grid>
      <Dialog
        open={openForgotDialog}
        onClose={() => setOpenForgotDialog(false)}
      >
        <DialogTitle>Forgot Password</DialogTitle>
        <DialogContent>
          <Typography>
            Please contact <strong>superadmin</strong> to reset your password.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenForgotDialog(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default AdminLogin;
