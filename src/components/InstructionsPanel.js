// app/admin/components/InstructionsPanel.tsx
"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRowDialog,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Tooltip,
  Switch,
  FormControlLabel,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Snackbar,
  TablePagination,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddInstructionModal from "../components/AddInstructionModal";
import { API } from "../api";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const locations = ["header", "footer", "main"];

export default function InstructionsPanel() {
  // Replace with fetching logic
  const [data, setData] = useState([]); // array of Instructions
  const admin = useAuth();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [instructions, setInstructions] = useState([]);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const refreshInstructions = async () => {
    try {
      const res = await axios.get(`${API}/instructions`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin?.accessToken}`,
        },
      });

      setInstructions(res?.data);
      setData(res?.data);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "";

      // If token expired → try refresh
      if (err.response?.status === 401) {
        const errorMsgLower = (err.response?.data?.message || "").toLowerCase();

        // ✅ Only refresh if the token is actually expired
        if (errorMsgLower.includes("expired")) {
          try {
            const refreshTokenFromStorage =
              admin?.refreshToken || localStorage.getItem("refreshToken");
            if (!refreshTokenFromStorage) {
              throw new Error("No refresh token found");
            }

            // Request a new access token
            const refreshRes = await axios.post(
              `${API}/api/admin/refresh-token`,
              {
                refreshToken: refreshTokenFromStorage,
              }
            );

            const newAccessToken = refreshRes.data.accessToken;
            if (!newAccessToken)
              throw new Error("No access token returned from refresh");

            // Update the admin object in state and storage
            const updatedAdmin = { ...admin, accessToken: newAccessToken };
            localStorage.setItem("admin", JSON.stringify(updatedAdmin));

            // Also store tokens & role separately for quick access
            localStorage.setItem("accessToken", newAccessToken);
            localStorage.setItem("refreshToken", refreshTokenFromStorage);
            localStorage.setItem("userRole", admin?.role);

            // Update context/state so the UI uses the new token immediately
            setRole(admin?.role);
            setToken(newAccessToken);
            setRefreshToken(refreshTokenFromStorage);

            // Retry the original request with the new token
            const retryRes = await axios.get(`${API}/startups`, {
              headers: { Authorization: `Bearer ${newAccessToken}` },
            });

            if (!retryRes.data.error) {
              setStartups(retryRes.data.payload);
            }
          } catch (refreshErr) {
            console.error("Refresh token failed:", refreshErr.message);
            // Clear stored data and redirect to login
            localStorage.removeItem("admin");
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("userRole");
            router.push("/adminLogin");
          }
        } else {
          // ❌ Token was invalid or something else went wrong — force logout
          localStorage.removeItem("admin");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("userRole");
          router.push("/adminLogin");
        }
      } else {
        console.error("Failed to fetchInstructions:", err);
      }
    }
  };

  // Load instructions when component mounts
  useEffect(() => {
    refreshInstructions();
  }, [admin?.accessToken]);

  const [open, setOpen] = useState(false);
  const [formValues, setFormValues] = useState({});
  const [onSuccess, setOnSuccess] = useState(false);

  // Open modal & prefill form
  const openUpdateModal = (row) => {
    console.log("row:", row);
    setFormValues(row);
    setOpen(true);
  };

  // Close modal
  const closeUpdateModal = () => {
    setOpen(false);
  };

  // Handle update submit
  const handleUpdate = async () => {
    try {
      await axios.patch(`${API}/instructions/${formValues._id}`, formValues, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin?.accessToken}`,
        },
      });
      closeUpdateModal();
      setSnackbar({
        open: true,
        message: "Instruction Updated!",
        severity: "success",
      });
      setOnSuccess(true);
      setOpen(false);
      await refreshInstructions();
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
      const errorMsg = err.response?.data?.message || err.message || "Error";

      setSnackbar({ open: true, message: errorMsg, severity: "error" });
    }
  };

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this instruction?"))
      return;
    try {
      await axios.delete(`${API}/instructions/${id}`, {
        headers: {
          Authorization: `Bearer ${admin?.accessToken}`,
        },
      });
      setSnackbar({
        open: true,
        message: "Instruction Deleted!",
        severity: "success",
      });
      setOnSuccess(true);
      setOpen(false);
      await refreshInstructions();
    } catch (err) {
      console.error("Delete failed:", err.response?.data || err.message);
      const errorMsg = err.response?.data?.message || err.message || "Error";

      setSnackbar({ open: true, message: errorMsg, severity: "error" });
    }
  };

  // Filter by search term
  const filteredData = data.filter((row) =>
    row.instruction.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination slice
  const paginatedData = filteredData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <Box>
      <AddInstructionModal onSuccess={refreshInstructions} />

      <TextField
        label="Search Instructions"
        variant="outlined"
        size="small"
        sx={{ mb: 2, ml: 2 }}
        value={searchTerm}
        onChange={(e) => {
          setSearchTerm(e.target.value);
          setPage(0); // reset to first page
        }}
      />
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "primary.main", boxShadow: 1 }}>
            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
                borderTopLeftRadius: 4,
              }}
            >
              Instruction
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Active
            </TableCell>
            <TableCell sx={{ color: "white", fontWeight: "bold" }}>
              Location
            </TableCell>
            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
                borderTopRightRadius: 4,
              }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {paginatedData.map((row, index) => (
            <TableRow
              key={row._id}
              sx={{
                backgroundColor: index % 2 === 0 ? "#fafafa" : "white", // alternating colors
                "&:hover": {
                  backgroundColor: "#f0f4ff", // subtle hover
                },
                transition: "background-color 0.2s ease",
              }}
            >
              <TableCell sx={{ py: 1.5 }}>{row.instruction}</TableCell>
              <TableCell sx={{ py: 1.5 }}>
                {row.active ? "Yes" : "No"}
              </TableCell>
              <TableCell sx={{ py: 1.5 }}>{row.location}</TableCell>
              <TableCell sx={{ py: 1.5 }}>
                <Tooltip title="Edit">
                  <IconButton
                    color="primary"
                    onClick={() => openUpdateModal(row)}
                  >
                    <EditIcon />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Delete">
                  <IconButton
                    color="error"
                    onClick={() => handleDelete(row._id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </Tooltip>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      {/* Pagination Controls */}
      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={(e) => {
          setRowsPerPage(parseInt(e.target.value, 10));
          setPage(0);
        }}
      />
      {/* Update Modal */}
      <Dialog open={open} onClose={closeUpdateModal}>
        <DialogTitle>Update Instruction</DialogTitle>
        <DialogContent>
          {/* Instruction */}
          <TextField
            margin="dense"
            label="Instruction"
            fullWidth
            value={formValues.instruction || ""}
            onChange={(e) =>
              setFormValues({ ...formValues, instruction: e.target.value })
            }
          />

          {/* Active (Switch) */}
          <FormControlLabel
            control={
              <Switch
                checked={Boolean(formValues.active)}
                onChange={(e) =>
                  setFormValues({ ...formValues, active: e.target.checked })
                }
                color="primary"
              />
            }
            label="Active"
            sx={{ mt: 2 }}
          />

          {/* Location (Dropdown) */}
          <FormControl fullWidth>
            <InputLabel>Location</InputLabel>
            <Select
              value={formValues.location || ""}
              onChange={(e) =>
                setFormValues({ ...formValues, location: e.target.value })
              }
              label="Location"
            >
              {locations.map((loc) => (
                <MenuItem key={loc} value={loc}>
                  {loc}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={closeUpdateModal}>Cancel</Button>
          <Button onClick={handleUpdate} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbar.open}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        autoHideDuration={2000}
        message={snackbar.message}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        ContentProps={{
          sx: {
            background: snackbar.severity === "error" ? "#d32f2f" : "#43a047",
            color: "#fff",
          },
        }}
      />
    </Box>
  );
}
