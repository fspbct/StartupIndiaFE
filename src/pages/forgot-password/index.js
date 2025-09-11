"use client";
import { useState } from "react";
import {
  TextField,
  Button,
  Container,
  Typography,
  Paper,
  Box,
  CircularProgress,
  Alert,
} from "@mui/material";
import axios from "axios";
import { API } from "../../api";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setMsg("");
  setError("");

  try {
    const res = await axios.post(`${API}/users/forgot-password`, { email });

    // If successful
    setMsg(res.data.message || "Password reset link sent to your email.");
  } catch (err) {
    // Axios puts server error inside err.response
    if (err.response) {
      setError(err.response.data.message || "Something went wrong. Please try again.");
    } else {
      setError("Network error. Please try again later.");
    }
  } finally {
    setLoading(false);
  }
};

  return (
    <Container maxWidth="sm">
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="100vh"
      >
        <Paper
          elevation={6}
          sx={{
            p: 5,
            borderRadius: 3,
            width: "100%",
            textAlign: "center",
          }}
        >
          <Typography variant="h4" fontWeight="600" gutterBottom>
            Forgot Password
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Enter your email address and we’ll send you a link to reset your password.
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              variant="outlined"
              margin="normal"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 2, mb: 2, py: 1.2, textTransform: "none", fontSize: "16px" }}
              disabled={loading}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Send Reset Link"}
            </Button>
          </form>

          {msg && (
            <Alert severity="success" sx={{ mt: 2 }}>
              {msg}
            </Alert>
          )}
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}
        </Paper>
      </Box>
    </Container>
  );
}
