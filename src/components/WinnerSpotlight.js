import React from "react";
import { Box, Typography, Paper } from "@mui/material";

export default function WinnerSpotlight({ winners }) {
  if (!winners || winners.length === 0) return null;

  return (
    <Box mt={4}>
      <Typography variant="h5" gutterBottom>
        🌟 Winner Spotlight
      </Typography>
      {winners.map((w, index) => (
        <Paper
          key={w.id}
          sx={{ p: 2, mb: 2, backgroundColor: "#fff8e1" }}
          elevation={3}
        >
          <Typography variant="h6">
            #{index + 1} – {w.name}
          </Typography>
          <Typography variant="body2">
            Congratulations to {w.name} for making it to the top!
          </Typography>
        </Paper>
      ))}
    </Box>
  );
}
