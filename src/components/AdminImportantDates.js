"use client";
import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  TextField,
  Button,
  Box,
  Typography,
  Snackbar,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  IconButton,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Card,
  CardContent,
  Grid,
  Divider,
  Alert,
  CircularProgress,
  Container,
  Stack,
  useTheme,
  useMediaQuery,
  Collapse,
  Fab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Badge,
} from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import { 
  Edit, 
  Delete, 
  Add, 
  Visibility, 
  VisibilityOff,
  FilterList,
  Search,
  Refresh,
  Event,
  Schedule,
  Description,
  Category
} from "@mui/icons-material";
import axios from "axios";
import { API } from "../api";
import { useAuth } from "../context/AuthContext";

export default function AdminImportantDates() {
  const admin = useAuth();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [loading, setLoading] = useState(true);
  const [dates, setDates] = useState([]);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Filter + Search states
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const handleClose = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  // Type options matching your backend enum
  const typeOptions = [
    { value: 'registration_opens', label: 'Registration Opens' },
    { value: 'registration_deadline', label: 'Registration Deadline' },
    { value: 'document_verification', label: 'Document Verification' },
    { value: 'evaluation_period', label: 'Evaluation Period' },
    { value: 'result_announcement', label: 'Result Announcement' }
  ];

  // Status color mapping
  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'Active': return 'warning';
      case 'Upcoming': return 'info';
      default: return 'default';
    }
  };

  // Formik setup - Updated for backend schema
  const formik = useFormik({
    // initialValues: {
    //   title: "",
    //   date: "",
    //   time: "",
    //   description: "",
    //   type: "",
    //   icon: "",
    //   isActive: true,
    // },
     initialValues: {
    title: "",
    date: "",
    time: "",
    description: "",
    type: "",
    icon: "",
    // 🔹 NEW: Active period fields
    activeEndDate: "",
    activeEndTime: "",
    isActive: true,
  },
    validationSchema: Yup.object({
      title: Yup.string().required("Title is required"),
      date: Yup.date().required("Date is required"),
      time: Yup.string().required("Time is required"),
      description: Yup.string().required("Description is required"),
      type: Yup.string().required("Type is required"),
    }),
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      try {
        let response;
        if (editingId) {
          // Update existing date - PATCH method as per your backend
          response = await axios.patch(`${API}/dates/${editingId}`, values, {
            headers: { Authorization: `Bearer ${admin?.accessToken}` },
          });
        } else {
          // Create new date
          response = await axios.post(`${API}/dates`, values, {
            headers: { Authorization: `Bearer ${admin?.accessToken}` },
          });
        }

        setSnackbar({
          open: true,
          message: response.data.message || (editingId ? "Date updated successfully" : "Date added successfully"),
          severity: "success",
        });

        resetForm();
        setEditingId(null);
        setShowForm(false);
        fetchDates();
      } catch (err) {
        console.error('Submit error:', err);
        setSnackbar({
          open: true,
          message: err.response?.data?.error || "Failed to save date",
          severity: "error",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Fetch dates function - Updated for backend response structure
  async function fetchDates() {
    try {
      const res = await axios.get(`${API}/dates`, {
        headers: { Authorization: `Bearer ${admin?.accessToken}` },
      });
      
      // Backend returns { success: true, data: [...] }
      if (res.data.success) {
        setDates(res.data.data || []);
      } else {
        setDates([]);
      }
      setError(null);
    } catch (err) {
      console.error('Fetch error:', err);
      setError(err.response?.data?.error || "Failed to load dates");
      setDates([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (admin?.accessToken) {
      fetchDates();
    }
  }, [admin]);

  // Delete handler with confirmation
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await axios.delete(`${API}/dates/${deleteId}`, {
        headers: { Authorization: `Bearer ${admin?.accessToken}` },
      });
      
      setSnackbar({
        open: true,
        message: response.data.message || "Date deleted successfully",
        severity: "success",
      });
      fetchDates();
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.error || "Failed to delete date",
        severity: "error",
      });
    } finally {
      setDeleteDialogOpen(false);
      setDeleteId(null);
    }
  };

// Edit handler - Updated for backend fields
const handleEdit = (date) => {
  formik.setValues({
    title: date.title || "",
    date: date.date ? new Date(date.date).toISOString().slice(0, 10) : "",
    time: date.time || "",
    description: date.description || "",
    type: date.type || "",
    icon: date.icon || "",
    isActive: date.isActive !== undefined ? date.isActive : true,
    // 🔹 Fixed: Properly handle activeEndDate conversion
    activeEndDate: date.activeEndDate ? new Date(date.activeEndDate).toISOString().slice(0, 10) : "",
    // 🔹 Fixed: Handle activeEndTime with fallback
    activeEndTime: date.activeEndTime || ""
  });
  setEditingId(date._id);
  setShowForm(true);
};


  // Apply filter + search
  const filteredDates = dates?.filter((d) => {
    const matchesFilter = filter === "all" ? true : d.status?.toLowerCase() === filter.toLowerCase();
    const matchesSearch = search === "" ? true :
      d.title?.toLowerCase().includes(search.toLowerCase()) ||
      d.description?.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  }) || [];

  // Refresh handler
  const handleRefresh = () => {
    setLoading(true);
    fetchDates();
  };

  // Cancel form
  const handleCancel = () => {
    formik.resetForm();
    setEditingId(null);
    setShowForm(false);
    setError(null);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading important dates...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              Important Dates Management
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Manage key dates and deadlines for the application process
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<Refresh />}
              onClick={handleRefresh}
              disabled={loading}
            >
              Refresh
            </Button>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={() => setShowForm(!showForm)}
              size="large"
            >
              {showForm ? 'Cancel' : 'Add New Date'}
            </Button>
          </Stack>
        </Stack>
      </Box>

      {/* Add/Edit Form */}
      <Collapse in={showForm}>
        <Card sx={{ mb: 4, boxShadow: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              {editingId ? 'Edit Important Date' : 'Add New Important Date'}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    name="title"
                    label="Title"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.title && Boolean(formik.errors.title)}
                    helperText={formik.touched.title && formik.errors.title}
                    InputProps={{
                      startAdornment: <Event sx={{ mr: 1, color: 'action.active' }} />
                    }}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth>
                    <InputLabel>Type *</InputLabel>
                    <Select
                      name="type"
                      value={formik.values.type}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.type && Boolean(formik.errors.type)}
                      label="Type *"
                      startAdornment={<Category sx={{ mr: 1, color: 'action.active' }} />}
                    >
                      {typeOptions.map((option) => (
                        <MenuItem key={option.value} value={option.value}>
                          {option.label}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    name="date"
                    label="Date"
                    type="date"
                    value={formik.values.date}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.date && Boolean(formik.errors.date)}
                    helperText={formik.touched.date && formik.errors.date}
                    InputLabelProps={{ shrink: true }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    name="time"
                    label="Time (e.g., 09:00 AM)"
                    value={formik.values.time}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.time && Boolean(formik.errors.time)}
                    helperText={formik.touched.time && formik.errors.time}
                    InputProps={{
                      startAdornment: <Schedule sx={{ mr: 1, color: 'action.active' }} />
                    }}
                  />
                </Grid>
<Grid item xs={12} md={6}>
  <TextField
    fullWidth
    name="activeEndDate"
    label="Active Until Date (Optional)"
    type="date"
    value={formik.values.activeEndDate}
    onChange={formik.handleChange}
    InputLabelProps={{ shrink: true }}
    helperText="Leave empty to be active only on event date"
  />
</Grid>

<Grid item xs={12} md={6}>
  <TextField
    fullWidth
    name="activeEndTime"
    label="Active Until Time (Optional)"
    value={formik.values.activeEndTime}
    onChange={formik.handleChange}
    placeholder="e.g., 11:59 PM"
    helperText="Time when active status should end"
  />
</Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    name="description"
                    label="Description"
                    multiline
                    rows={3}
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.description && Boolean(formik.errors.description)}
                    helperText={formik.touched.description && formik.errors.description}
                    InputProps={{
                      startAdornment: <Description sx={{ mr: 1, color: 'action.active', alignSelf: 'flex-start', mt: 1 }} />
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    name="icon"
                    label="Icon (optional)"
                    value={formik.values.icon}
                    onChange={formik.handleChange}
                    helperText="Icon name or class for display"
                  />
                </Grid>
              </Grid>

              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}

              <Stack direction="row" spacing={2} sx={{ mt: 3 }} justifyContent="flex-end">
                <Button
                  variant="outlined"
                  onClick={handleCancel}
                  disabled={formik.isSubmitting}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  type="submit"
                  disabled={formik.isSubmitting}
                  startIcon={formik.isSubmitting ? <CircularProgress size={20} /> : null}
                >
                  {editingId ? 'Update Date' : 'Add Date'}
                </Button>
              </Stack>
            </form>
          </CardContent>
        </Card>
      </Collapse>

      {/* Filter and Search Section */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            alignItems="center"
          >
            <Button
              variant="outlined"
              startIcon={<FilterList />}
              onClick={() => setShowFilters(!showFilters)}
              sx={{ minWidth: 'fit-content' }}
            >
              Filters
            </Button>
            
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>Status Filter</InputLabel>
              <Select
                value={filter}
                label="Status Filter"
                onChange={(e) => setFilter(e.target.value)}
                size="small"
              >
                <MenuItem value="all">All Status</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="upcoming">Upcoming</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              label="Search by Title or Description"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              InputProps={{
                startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />
              }}
            />

            <Badge badgeContent={filteredDates.length} color="primary">
              <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: 'nowrap' }}>
                Total: {dates.length}
              </Typography>
            </Badge>
          </Stack>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card sx={{ boxShadow: 3 }}>
        <CardContent sx={{ p: 0 }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'grey.50' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Title</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Type</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Date</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Time</TableCell>
                  {!isMobile && <TableCell sx={{ fontWeight: 'bold' }}>Description</TableCell>}
                  <TableCell sx={{ fontWeight: 'bold' }}>Status</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredDates.map((date) => (
                  <TableRow 
                    key={date._id} 
                    hover
                    sx={{ '&:hover': { backgroundColor: 'action.hover' } }}
                  >
                    <TableCell>
                      <Typography variant="body2" fontWeight="medium">
                        {date.title}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={typeOptions.find(t => t.value === date.type)?.label || date.type}
                        variant="outlined"
                        size="small"
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {date.formattedDate || new Date(date.date).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {date.time}
                      </Typography>
                    </TableCell>
                    {!isMobile && (
                      <TableCell sx={{ maxWidth: 200 }}>
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {date.description}
                        </Typography>
                      </TableCell>
                    )}
                    <TableCell>
                      <Chip
                        label={date.status}
                        color={getStatusColor(date.status)}
                        size="small"
                        variant="filled"
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <IconButton 
                          onClick={() => handleEdit(date)}
                          color="primary"
                          size="small"
                        >
                          <Edit />
                        </IconButton>
                        <IconButton 
                          onClick={() => handleDeleteClick(date._id)}
                          color="error"
                          size="small"
                        >
                          <Delete />
                        </IconButton>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredDates.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={isMobile ? 6 : 7} align="center" sx={{ py: 4 }}>
                      <Typography variant="h6" color="text.secondary">
                        No records found
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {dates.length === 0 ? 'Add your first important date!' : 'Try adjusting your filters'}
                      </Typography>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete this important date? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>

      {/* Floating Action Button for Mobile */}
      {isMobile && !showForm && (
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => setShowForm(true)}
          sx={{
            position: 'fixed',
            bottom: 16,
            right: 16,
          }}
        >
          <Add />
        </Fab>
      )}

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          severity={snackbar.severity}
          onClose={handleClose}
        >
          {snackbar.message}
        </MuiAlert>
      </Snackbar>
    </Container>
  );
}
