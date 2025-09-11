import { useRouter } from "next/router";
import { useState } from "react";
import axios from "axios";
import {
  TextField,
  Button,
  Container,
  Typography,
  Paper,
  Box,
} from "@mui/material";
import { API } from "../../api";

export default function ResetPassword() {
  const router = useRouter();
  const { token } = router.query; // dynamic param

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Password rules
  const rules = [
    { label: "At least 8 characters", test: (pw) => pw.length >= 8 },
    { label: "One uppercase letter", test: (pw) => /[A-Z]/.test(pw) },
    { label: "One lowercase letter", test: (pw) => /[a-z]/.test(pw) },
    { label: "One number", test: (pw) => /\d/.test(pw) },
    { label: "One special character (@$!%*?&)", test: (pw) => /[@$!%*?&]/.test(pw) },
  ];

  const isPasswordValid = rules.every((rule) => rule.test(password));
  const confirmMatch = confirmPassword.length > 0 && password === confirmPassword;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (!isPasswordValid) {
      setError("Password does not meet all requirements.");
      return;
    }

    if (!confirmMatch) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(`${API}/users/reset-password/` + token, {
        newPassword: password,
      });
      setMsg(res.data.message || "Password reset successful!");
      setTimeout(() => router.push("/login"), 2000);
    } catch (err) {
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
    <Container maxWidth="sm" style={{ marginTop: "3rem" }}>
      <Paper elevation={4} style={{ padding: "2rem", borderRadius: "1rem" }}>
        <Typography variant="h5" gutterBottom>
          Reset Password
        </Typography>
        <form onSubmit={handleSubmit}>
          {/* New Password */}
          <TextField
            fullWidth
            type="password"
            label="New Password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* Password rules */}
          <Box sx={{ pl: 1, mb: 1 }}>
            {rules.map((rule, idx) => {
              const valid = rule.test(password);
              return (
                <Typography
                  key={idx}
                  variant="body2"
                  sx={{ color: valid ? "green" : "red" }}
                >
                  {valid ? "✅" : "❌"} {rule.label}
                </Typography>
              );
            })}
          </Box>

          {/* Confirm Password */}
          <TextField
            fullWidth
            type="password"
            label="Confirm Password"
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* Confirm Password Match */}
          {confirmPassword.length > 0 && (
            <Typography
              variant="body2"
              sx={{ color: confirmMatch ? "green" : "red", pl: 1, mb: 1 }}
            >
              {confirmMatch ? "✅ Passwords match" : "❌ Passwords do not match"}
            </Typography>
          )}

          {/* Submit Button */}
          <Button
            fullWidth
            variant="contained"
            color="primary"
            type="submit"
            disabled={loading || !isPasswordValid || !confirmMatch}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>

        {msg && (
          <Typography color="green" style={{ marginTop: "1rem" }}>
            {msg}
          </Typography>
        )}
        {error && (
          <Typography color="red" style={{ marginTop: "1rem" }}>
            {error}
          </Typography>
        )}
      </Paper>
    </Container>
  );
}
