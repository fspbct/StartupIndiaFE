import { Paper, Fade, Chip } from "@mui/material";
import { useState, useEffect } from "react";

function HighlightedResult({ loading, latestResult }) {
  // Simple fade-in effect on mount
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <Fade in={visible} timeout={800}>
      <Paper
        elevation={8}
        sx={{
          mt: 4,
          p: 3,
          borderRadius: 3,
          bgcolor: "#f5f9ff",
          borderLeft: "6px solid #1976d2", // MUI primary color accent bar
          boxShadow: "0 8px 24px rgba(25, 118, 210, 0.3)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            mb: 2,
            gap: 1,
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            color="primary.main"
            sx={{ flexGrow: 1 }}
          >
            Result
          </Typography>
          <Chip
            label="Latest"
            color="primary"
            size="small"
            sx={{ fontWeight: "bold", letterSpacing: 0.5 }}
          />
        </Box>

        <Divider sx={{ mb: 2 }} />

        <Box
          sx={{
            height: 400,
            overflow: "hidden",
            position: "relative",
            borderRadius: 2,
            boxShadow: "inset 0 0 10px rgba(25,118,210,0.15)",
            bgcolor: "#ffffff",
            px: 1,
          }}
        >
          {loading ? (
            <Typography sx={{ p: 2, color: "primary.main", fontWeight: "medium" }}>
              Loading result...
            </Typography>
          ) : latestResult ? (
            <Box
              sx={{
                display: "inline-block",
                overflowY: "auto",
                height: "100%",
                '&::-webkit-scrollbar': {
                  width: "6px",
                },
                '&::-webkit-scrollbar-thumb': {
                  backgroundColor: "rgba(25,118,210,0.3)",
                  borderRadius: "3px",
                },
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(25,118,210,0.3) transparent",
              }}
            >
              <ProfessionalResultDisplay result={latestResult} />
            </Box>
          ) : (
            <Typography sx={{ p: 2, color: "text.secondary" }}>
              No results available.
            </Typography>
          )}
        </Box>
      </Paper>
    </Fade>
  );
}
