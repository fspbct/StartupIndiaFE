import React, { useEffect, useState } from "react";
// import {
//   Box, Button, TextField, Typography, Autocomplete, Chip,
//   Grid, Paper, MenuItem, Select, FormControl, InputLabel, Snackbar, Alert
// } from '@mui/material';

import {
  Paper,
  Typography,
  Grid,
  TextField,
  Autocomplete,
  Chip,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Snackbar,
  Alert,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  CircularProgress,
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import { useRouter } from "next/router";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; // adjust path if needed
import { API } from "../api";

const TAGS = ["Winner", "Runner-Up", "Honorable Mention"];

export default function AdminResultCreator() {
  const router = useRouter();
  const admin = useAuth();
  const [role, setRoleAdminResult] = useState(null);
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [startups, setStartups] = useState([]);
  const [selected, setSelected] = useState([]);
  const [tagsMap, setTagsMap] = useState({});
  const [eventName, setEventName] = useState("");
  const [totalApplicants, setTotalApplicants] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadResults = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/results`);
      setResults(res.data.results || []);
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to load results",
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!admin?.role) return;
    setRoleAdminResult(admin.role);

    if (admin.role !== "admin") {
      router.push("/");
      return;
    }

    const fetchStartups = async () => {
      try {
        const res = await axios.get(`${API}/startups`, {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        });

        if (!res.data.error) {
          setStartups(res.data.payload || []);
        }
      } catch (err) {
        const errorMsg = err.response?.data?.message || "";

        // If token expired → call refresh-token API
        if (err.response?.status === 401) {
          const errorMsgLower = (
            err.response?.data?.message || ""
          ).toLowerCase();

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
          setSnackbar({
            open: true,
            message: "Failed to fetch startups",
            severity: "error",
          });
        }
      }
    };

    fetchStartups();
    loadResults();
  }, [admin, router]);

  const handleTagChange = (startupId, tag) => {
    setTagsMap((prev) => ({ ...prev, [startupId]: tag }));
  };

  const handlePublish = async () => {
    if (!eventName || !totalApplicants) {
      setSnackbar({
        open: true,
        message: "Please fill event name and total applicants",
        severity: "warning",
      });
      return;
    }
    if (selected.length === 0) {
      setSnackbar({
        open: true,
        message: "Select at least one startup",
        severity: "warning",
      });
      return;
    }

    setSaving(true);

    const payload = {
      eventName,
      totalApplicants: Number(totalApplicants),
      selectedStartups: selected.map((s) => s._id || s.id),
      tags: tagsMap,
      notes,
    };

    try {
      const res = await axios.post(`${API}/results`, payload, {
        headers: {
          Authorization: `Bearer ${admin?.accessToken}`,
          "Content-Type": "application/json",
        },
      });

      if (res.data.success) {
        setSnackbar({
          open: true,
          message: "Results published successfully!",
          severity: "success",
        });
        loadResults();
        // Reset form
        setEventName("");
        setTotalApplicants("");
        setSelected([]);
        setTagsMap({});
        setNotes("");
      } else {
        throw new Error(res.data.message || "Publish failed");
      }
    } catch (e) {
      setSnackbar({
        open: true,
        message: e.message || "Error publishing",
        severity: "error",
      });
    } finally {
      setSaving(false);
    }
  };

  if (role === null) return <Typography>Loading...</Typography>;
  if (role !== "admin") return <Typography>You are not authorized</Typography>;

  const handleEditClick = (result) => {
    // Transform tags Map (or object) to normal object for easier editing
    const tagsObj =
      result.tags instanceof Map
        ? Object.fromEntries(result.tags)
        : result.tags || {};

    setEditId(result._id);
    setEditData({
      eventName: result.eventName,
      totalApplicants: result.totalApplicants,
      notes: result.notes || "",
      selectedStartups: result.selectedStartups || [],
      tags: { ...tagsObj },
    });
  };

  const handleEditChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
  };

  // Update a single startup's tag
  const handleTagUpdateChange = (startupId, newTag) => {
    setEditData((prev) => ({
      ...prev,
      tags: {
        ...prev.tags,
        [startupId]: newTag === "None" ? "" : newTag,
      },
    }));
  };

  const handleEditCancel = () => {
    setEditId(null);
    setEditData({});
  };

  const handleEditSave = async () => {
    try {
      // Prepare data: convert selectedStartups array to just IDs
      const body = {
        ...editData,
        selectedStartups: editData.selectedStartups.map((s) => s._id || s.id),
      };

      // Remove empty tags keys (optional)
      Object.keys(body.tags).forEach((key) => {
        if (!body.tags[key]) delete body.tags[key];
      });

      const res = await axios.put(`${API}/results/${editId}`, body, {
        headers: {
          Authorization: `Bearer ${admin?.accessToken}`,
          "Content-Type": "application/json",
        },
      });
      setSnackbar({
        open: true,
        message: "Result updated successfully",
        severity: "success",
      });
      setEditId(null);
      setEditData({});
      loadResults();
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to update result",
        severity: "error",
      });
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this result?")) return;
    try {
      await axios.delete(`${API}/results/${id}`, {
        headers: {
          Authorization: `Bearer ${admin?.accessToken}`,
          "Content-Type": "application/json",
        },
      });
      setSnackbar({
        open: true,
        message: "Result deleted successfully",
        severity: "success",
      });
      loadResults();
    } catch {
      setSnackbar({
        open: true,
        message: "Failed to delete result",
        severity: "error",
      });
    }
  };
  return (
    <>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Publish Results
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label="Event Name"
              fullWidth
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField
              label="Total Applicants"
              fullWidth
              type="number"
              value={totalApplicants}
              onChange={(e) => setTotalApplicants(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <Autocomplete
              multiple
              options={startups}
              getOptionLabel={(opt) => opt.startupName || opt.name || ""}
              value={selected}
              onChange={(e, val) => setSelected(val)}
              renderTags={(value, getTagProps) =>
                value.map((option, index) => (
                  <Chip
                    key={option._id || option.id}
                    label={option.startupName}
                    {...getTagProps({ index })}
                  />
                ))
              }
              renderInput={(params) => (
                <TextField {...params} label="Select Startups" />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="subtitle1">Assign Tags</Typography>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {selected.map((s) => (
                <Paper key={s._id || s.id} sx={{ p: 1, minWidth: 240 }}>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography>{s.startupName}</Typography>
                    <FormControl size="small" sx={{ minWidth: 120 }}>
                      <InputLabel>Tag</InputLabel>
                      <Select
                        value={tagsMap[s._id] || ""}
                        label="Tag"
                        onChange={(e) => handleTagChange(s._id, e.target.value)}
                      >
                        <MenuItem value="">None</MenuItem>
                        {TAGS.map((tag) => (
                          <MenuItem key={tag} value={tag}>
                            {tag}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Box>
                </Paper>
              ))}
            </Box>
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Notes"
              multiline
              rows={3}
              fullWidth
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handlePublish}
              disabled={saving}
            >
              {saving ? "Publishing..." : "Publish Result"}
            </Button>
          </Grid>
        </Grid>
      </Paper>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom>
          Manage Published Results
        </Typography>

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow
                  sx={{ backgroundColor: "primary.main", boxShadow: 1 }}
                >
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      borderTopLeftRadius: 4,
                    }}
                  >
                    Event Name
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      borderTopLeftRadius: 4,
                    }}
                  >
                    Total Applicants
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      borderTopLeftRadius: 4,
                    }}
                  >
                    Selected Startups & Tags
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      borderTopLeftRadius: 4,
                    }}
                  >
                    Notes
                  </TableCell>
                  <TableCell
                    sx={{
                      color: "white",
                      fontWeight: "bold",
                      borderTopLeftRadius: 4,
                    }}
                  >
                    Actions
                  </TableCell>
                  {/* <TableCell sx={{ color: 'white', fontWeight: 'bold', borderTopLeftRadius: 4 }}></TableCell> */}
                </TableRow>
              </TableHead>

              <TableBody>
                {results.map((result) => {
                  const isEditing = editId === result._id;

                  return (
                    <TableRow key={result._id}>
                      <TableCell sx={{ py: 1.5 }}>
                        {isEditing ? (
                          <TextField
                            value={editData.eventName || ""}
                            onChange={(e) =>
                              handleEditChange("eventName", e.target.value)
                            }
                            size="small"
                          />
                        ) : (
                          result.eventName
                        )}
                      </TableCell>

                      <TableCell sx={{ py: 1.5 }}>
                        {isEditing ? (
                          <TextField
                            type="number"
                            value={editData.totalApplicants || ""}
                            onChange={(e) =>
                              handleEditChange(
                                "totalApplicants",
                                e.target.value
                              )
                            }
                            size="small"
                          />
                        ) : (
                          result.totalApplicants
                        )}
                      </TableCell>

                      <TableCell sx={{ minWidth: 300, py: 1.5 }}>
                        {isEditing ? (
                          <>
                            <Autocomplete
                              multiple
                              options={startups}
                              getOptionLabel={(opt) =>
                                opt.startupName || opt.name || ""
                              }
                              value={editData.selectedStartups}
                              onChange={(e, val) =>
                                handleEditChange("selectedStartups", val)
                              }
                              renderTags={(value, getTagProps) =>
                                value.map((option, index) => (
                                  <Chip
                                    key={option._id || option.id}
                                    label={option.startupName}
                                    {...getTagProps({ index })}
                                  />
                                ))
                              }
                              renderInput={(params) => (
                                <TextField
                                  {...params}
                                  label="Select Startups"
                                  size="small"
                                />
                              )}
                              sx={{ mb: 1 }}
                            />
                            {/* Tag selectors for each selected startup */}
                            <Box sx={{ maxHeight: 150, overflowY: "auto" }}>
                              {editData.selectedStartups.map((s) => (
                                <Box
                                  key={s._id || s.id}
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    mb: 0.5,
                                  }}
                                >
                                  <Typography sx={{ flexGrow: 1 }}>
                                    {s.startupName}
                                  </Typography>
                                  <FormControl
                                    size="small"
                                    sx={{ minWidth: 140 }}
                                  >
                                    <InputLabel>Tag</InputLabel>
                                    <Select
                                      value={editData.tags[s._id] || ""}
                                      label="Tag"
                                      onChange={(e) =>
                                        handleTagUpdateChange(
                                          s._id,
                                          e.target.value
                                        )
                                      }
                                    >
                                      {TAGS.map((tag) => (
                                        <MenuItem key={tag} value={tag}>
                                          {tag}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                </Box>
                              ))}
                            </Box>
                          </>
                        ) : (
                          <>
                            {result.selectedStartups &&
                            result.selectedStartups.length > 0 ? (
                              result.selectedStartups.map((s) => (
                                <Chip
                                  key={s._id || s.id}
                                  label={`${s.startupName}${
                                    result.tags?.get?.(s._id)
                                      ? ` (${result.tags.get(s._id)})`
                                      : ""
                                  }`}
                                  sx={{ mr: 0.5, mb: 0.5 }}
                                />
                              ))
                            ) : (
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                No startups selected
                              </Typography>
                            )}
                          </>
                        )}
                      </TableCell>

                      <TableCell sx={{ py: 1.5 }}>
                        {isEditing ? (
                          <TextField
                            value={editData.notes || ""}
                            onChange={(e) =>
                              handleEditChange("notes", e.target.value)
                            }
                            size="small"
                          />
                        ) : (
                          result.notes
                        )}
                      </TableCell>

                      <TableCell sx={{ py: 1.5 }}>
                        {isEditing ? (
                          <>
                            <IconButton
                              onClick={handleEditSave}
                              color="primary"
                              aria-label="save"
                            >
                              <CheckIcon />
                            </IconButton>
                            <IconButton
                              onClick={handleEditCancel}
                              color="inherit"
                              aria-label="cancel"
                            >
                              <CloseIcon />
                            </IconButton>
                          </>
                        ) : (
                          <>
                            <IconButton
                              onClick={() => handleEditClick(result)}
                              aria-label="edit"
                            >
                              <EditIcon />
                            </IconButton>
                            <IconButton
                              onClick={() => handleDelete(result._id)}
                              color="error"
                              aria-label="delete"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "top", horizontal: "center" }} // <-- here
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Paper>
    </>
  );
}
