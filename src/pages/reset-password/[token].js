import { useRouter } from "next/router";
import { useState } from "react";
import axios from "axios";
import { TextField, Button, Container, Typography, Paper } from "@mui/material";
import { API } from "../../api";

export default function ResetPassword() {
  const router = useRouter();
  const { token } = router.query; // dynamic param

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    setError("");

    if (password !== confirmPassword) {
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
        <Typography variant="h5" gutterBottom>Reset Password</Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            type="password"
            label="New Password"
            margin="normal"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <TextField
            fullWidth
            type="password"
            label="Confirm Password"
            margin="normal"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <Button fullWidth variant="contained" color="primary" type="submit" disabled={loading}>
            {loading ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
        {msg && <Typography color="green" style={{ marginTop: "1rem" }}>{msg}</Typography>}
        {error && <Typography color="red" style={{ marginTop: "1rem" }}>{error}</Typography>}
      </Paper>
    </Container>
  );
}
