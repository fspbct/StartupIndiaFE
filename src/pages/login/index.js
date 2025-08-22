"use client";
import React, { useState,useRef } from "react";
import {
  Grid,
  Paper,
  TextField,
  Button,
  IconButton,
  InputAdornment,
  Snackbar,
  Alert,
  Box,
  Link,
 

} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { motion } from "framer-motion";
import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import Turnstile from "react-turnstile";
import CryptoJS from "crypto-js";
import NextLink from "next/link";
import { Typography } from "@mui/material";

const UserLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const router = useRouter();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
    const [captchaToken, setCaptchaToken] = useState(null);
  const turnstileRef = useRef();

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
      const res = await axios.post(`${API}/users/login`, {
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

        console.log("data:;",data?.user)
        localStorage.setItem("userToken", data?.accessToken);
        localStorage.setItem("user", JSON.stringify(data?.user));
  localStorage.setItem("accessToken", data?.accessToken);
        localStorage.setItem("refreshToken", data?.refreshToken);

        // localStorage.setItem("admin", JSON.stringify(data.admin));
        localStorage.setItem("userRole", data?.user?.role);
        setRole(data?.user?.role); // update the context so it's available immediately
        setToken(data?.accessToken);
        setRefreshToken(data?.refreshToken);

        setToken(data?.accessToken);
        setRole(data?.user?.role);

        router.push("/register"); // ✅ redirect to user startup form
      } else {
        if (window.turnstile) {
        window.turnstile.reset();
      }
      setCaptchaToken(null);
        setSnackbar({
          open: true,
          message: data.message || "Login failed",
          severity: "error",
        });
      }
    } catch (err) {
       if (window.turnstile) {
        window.turnstile.reset();
      }
      setCaptchaToken(null);
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Something went wrong!",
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

      <Grid container sx={{ minHeight: "100vh" }}>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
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
                p: { xs: 6, sm: 8, md: 12 },
                borderRadius: 3,
                backgroundColor: "#1976d2",
                width: "100%",
                minHeight: { xs: 300, sm: 400, md: 600 },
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
                                    src="/28.png"
                                    alt="Startup India Logo"
                                    style={{ width: 80, height: 80, alignItems: "center" }}
                                    loading="lazy"
                                  />
                
                                  <Typography
                                    variant="h4"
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
                variant="h5"
                textAlign="center"
                fontWeight="bold"
                color="white"
                gutterBottom
              >
                User Login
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
                  InputLabelProps={{ style: { color: "white" } }}
                  InputProps={{
                    style: { color: "white" },
                  }}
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
                  InputLabelProps={{ style: { color: "white" } }}
                  InputProps={{
                    style: { color: "white" },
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

                {/* Captcha */}
                <Box sx={{ width: "100%", display: "flex", justifyContent: "center", mt: 2 }}>
                {/* <Turnstile
                    sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
                    onVerify={(token) => setCaptchaToken(token)}
                    options={{ theme: "light", size: "normal" }} // normal/compact/auto
                  /> */}
                   <Turnstile
        sitekey={process.env.NEXT_PUBLIC_CLOUD_SITE_KEY}
        onVerify={(token) => setCaptchaToken(token)}
        options={{ theme: "light", size: "normal" }}
      />
                </Box>

<Box
                  display="flex"
                  justifyContent="space-between"
                  alignItems="center"
                  mt={1}
                >
                 <NextLink href="/forgot-password">
  <Typography
    variant="body2"
    color="white"
    sx={{ cursor: "pointer", textDecoration: "underline" }}
  >
    Forgot password?
  </Typography>
</NextLink>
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
                      bgcolor: "#f5f5f5",
                      color: "#115293",
                    },
                  }}
                >
                  Login
                </Button>

                <Typography
  variant="body2"
  align="center"
  sx={{ mt: 2, color: "white" }}
>
  dont have an account?{" "}
  <Link href="/registerUser" style={{ color: "white", textDecoration: "none" }}>
    Signup
  </Link>
</Typography>
              </Box>
            </Paper>
          </motion.div>
        </Grid>

        {/* Right - illustration */}
        <Grid
          item
          xs={false}
          md={6}
          sx={{
            backgroundImage: 'url("/awards1/illustration.png")',
            backgroundRepeat: "no-repeat",
            backgroundSize: "70%",
            backgroundPosition: "center",
            backgroundColor: "white",
          }}
        />
      </Grid>
    </>
  );
};

export default UserLogin;
