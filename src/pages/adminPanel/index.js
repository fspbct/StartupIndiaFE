"use client";
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Card,
  CardContent,
  IconButton,
  TextField,
  Button,
  Divider,
  Pagination,
  Snackbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import CloseIcon from "@mui/icons-material/Close";

import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import { generateStartupPDF } from "../../components/generateStartupPDF";
import logo from "../../components/logoBase64"; // base64 image export

const AdminStartupDetails = () => {
  const admin = useAuth();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [startups, setStartups] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [expandedRowId, setExpandedRowId] = useState(null);
  const [page, setPage] = useState(1);
  const rowsPerPage = 3;
  const { role, isAuthLoading } = useAuth();
  const router = useRouter();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [showNoPermission, setShowNoPermission] = useState(false);

  useEffect(() => {
    if (isAuthLoading) return; // Wait until auth load is done

    if (!role) return; // No role means no API call
    if (role !== "admin") {
      // Wrong role → redirect
      router.push("/");
      return;
    }

    const fetchData = async () => {
      try {
        const res = await axios.get(`${API}/startups`, {
          headers: { Authorization: `Bearer ${admin.accessToken}` },
        });

        if (!res.data.error) {
          setStartups(res.data.payload);
        }
      } catch (err) {
        const errorMsg = err.response?.data?.message || err.message || "Error";

        if (err.response?.status === 401) {
          const errorMsgLower = (
            err.response?.data?.message || ""
          ).toLowerCase();

          if (errorMsgLower.includes("expired")) {
            // 🔄 Try to refresh token
            try {
              const refreshTokenFromStorage =
                admin?.refreshToken || localStorage.getItem("refreshToken");
              if (!refreshTokenFromStorage) {
                throw new Error("No refresh token found");
              }

              const refreshRes = await axios.post(
                `${API}/api/admin/refresh-token`,
                {
                  refreshToken: refreshTokenFromStorage,
                }
              );

              const newAccessToken = refreshRes.data.accessToken;
              if (!newAccessToken)
                throw new Error("No access token returned from refresh");

              const updatedAdmin = { ...admin, accessToken: newAccessToken };
              localStorage.setItem("admin", JSON.stringify(updatedAdmin));
              localStorage.setItem("accessToken", newAccessToken);
              localStorage.setItem("refreshToken", refreshTokenFromStorage);
              localStorage.setItem("userRole", admin?.role);

              setRole(admin?.role);
              setToken(newAccessToken);
              setRefreshToken(refreshTokenFromStorage);

              const retryRes = await axios.get(`${API}/startups`, {
                headers: { Authorization: `Bearer ${newAccessToken}` },
              });

              if (!retryRes.data.error) {
                setStartups(retryRes.data.payload);
              }
            } catch (refreshErr) {
              console.error("Refresh token failed:", refreshErr.message);
              forceLogout(errorMsg);
            }
          } else if (
            errorMsgLower.includes("invalid token") ||
            errorMsgLower.includes("jwt malformed")
          ) {
            // ❌ Only force logout if it’s actually invalid
            forceLogout(errorMsg);
          } else {
            // Unexpected case → show error but don’t logout
            setSnackbar({ open: true, message: errorMsg, severity: "error" });
          }
        } else {
          // Non-401 errors
          setSnackbar({ open: true, message: errorMsg, severity: "error" });
        }

        // Helper
        function forceLogout(msg) {
          console.log("message:", msg);
          localStorage.removeItem("admin");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("userRole");
          setSnackbar({ open: true, message: msg, severity: "error" });
          router.push("/adminLogin");
        }
      }
    };

    fetchData();
  }, [role, admin?.accessToken]);

  // Loading state while waiting for role
  useEffect(() => {
    let timer;
    if (!isAuthLoading && !role) {
      timer = setTimeout(() => setShowNoPermission(true), 1500);
    } else {
      setShowNoPermission(false);
    }
    return () => clearTimeout(timer);
  }, [role, isAuthLoading]);

  if (isAuthLoading) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        <Typography variant="h6">Checking permissions...</Typography>
      </Box>
    );
  }

  if (!role) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        {showNoPermission ? (
          <Box sx={{ textAlign: "center", mt: 10 }}>
            <Typography variant="h5" color="error" gutterBottom>
              🚫 You are not authorized to access this page
            </Typography>
            <Typography variant="body1">
              Please <strong>login</strong> with an admin account to continue.
            </Typography>
          </Box>
        ) : (
          <Typography variant="h6">Checking permissions...</Typography>
        )}
      </Box>
    );
  }

  const handleExpandClick = (id) => {
    setExpandedRowId(expandedRowId === id ? null : id);
  };

  const filteredStartups = startups.filter((s) =>
    s.startupName.toLowerCase().includes(searchText.toLowerCase())
  );

  const paginatedStartups = filteredStartups.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Box p={4}>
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
      <Typography variant="h4" gutterBottom>
        All Startup Submissions
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <TextField
          label="Search by Startup Name"
          variant="outlined"
          size="small"
          value={searchText}
          onChange={(e) => {
            setSearchText(e.target.value);
            setPage(1);
          }}
        />
      </Box>

      <TableContainer component={Paper}>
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
                #
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Startup Name
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Email
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Contact
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Industry
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Sector
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Details
              </TableCell>
              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Download PDF
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedStartups.map((startup, index) => (
              <TableRow
                key={index}
                sx={{
                  backgroundColor: index % 2 === 0 ? "#fafafa" : "white", // alternating colors
                  "&:hover": {
                    backgroundColor: "#f0f4ff", // subtle hover
                  },
                  transition: "background-color 0.2s ease",
                }}
              >
                <TableCell sx={{ py: 1.5 }}>
                  {(page - 1) * rowsPerPage + index + 1}
                </TableCell>
                <TableCell sx={{ py: 1.5 }}>{startup.startupName}</TableCell>
                <TableCell sx={{ py: 1.5 }}>{startup.email}</TableCell>
                <TableCell sx={{ py: 1.5 }}>{startup.contactNumber}</TableCell>
                <TableCell sx={{ py: 1.5 }}>{startup.industry}</TableCell>
                <TableCell sx={{ py: 1.5 }}>{startup.sector}</TableCell>
                <TableCell sx={{ py: 1.5 }}>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handleExpandClick(index)}
                  >
                    View
                  </Button>
                </TableCell>
                {/* Add Download Report button here */}
                <TableCell>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => generateStartupPDF(startup, logo)}
                  >
                    Download
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={2} display="flex" justifyContent="center">
        <Pagination
          count={Math.ceil(filteredStartups.length / rowsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>

      {/* Expandable rows below */}
      {paginatedStartups.map((startup, index) => {
        const globalIndex = (page - 1) * rowsPerPage + index;
        return (
          <Accordion
            key={globalIndex}
            expanded={expandedRowId === index}
            onChange={() => handleExpandClick(index)}
            sx={{ mt: 2 }}
          >
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography fontWeight="bold">
                #{globalIndex + 1}: {startup.startupName}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <GridDisplay startup={startup} />
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
};

const GridDisplay = ({ startup }) => {
  const { businessDetails, founders = [] } = startup;
  const viewableFiles = [
    ...(startup.attachments || []),
    ...(startup.dippRecognitionNumberFile || []),
    ...(startup.gstNumberFile || []),
    ...(startup.productImages || []),
    ...(startup.pitchDeckDocuments || []),
    ...(startup.patentDocuments || []),
    ...(startup.fundingDocuments || []),
    ...(startup.trlDocuments || []),
    ...(startup.tradeRegistrationDocuments || []),
  ];

  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileBlob, setFileBlob] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const admin = useAuth();
  const { role } = useAuth();
  const router = useRouter();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const fetchFileAsBlob = async (fileName) => {
    try {
      const response = await fetch(`${API}/startups/getFile/${fileName}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${admin?.accessToken}` },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const blob = await response.blob();
      return blob;
    } catch (error) {
      console.error("Error fetching file:", error);
      throw error;
    }
  };

  const handleViewFile = async (fileName) => {
    setLoading(true);
    setError("");
    setSelectedFile(fileName);
    setOpen(true);

    try {
      const blob = await fetchFileAsBlob(fileName);
      setFileBlob(blob);

      // Create object URL for viewing
      const url = URL.createObjectURL(blob);
      setFileUrl(url);
    } catch (err) {
      setError("Failed to load file. Please try again.");
      console.error("Error loading file:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    // Clean up object URL to prevent memory leaks
    if (fileUrl) {
      URL.revokeObjectURL(fileUrl);
    }

    setOpen(false);
    setSelectedFile(null);
    setFileBlob(null);
    setFileUrl("");
    setError("");
  };

  const handleDownload = async (fileName) => {
    try {
      const blob = await fetchFileAsBlob(fileName);

      // Create download link
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      alert("Download failed. Please try again.");
    }
  };

  const getFileExtension = (fileName) => {
    return fileName.split(".").pop().toLowerCase();
  };

  const renderFileContent = () => {
    if (loading) {
      return (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="400px"
        >
          <CircularProgress />
          <Typography variant="body2" sx={{ ml: 2 }}>
            Loading file...
          </Typography>
        </Box>
      );
    }

    if (error) {
      return (
        <Box
          display="flex"
          flexDirection="column"
          justifyContent="center"
          alignItems="center"
          minHeight="400px"
        >
          <Typography color="error" variant="h6">
            {error}
          </Typography>
          <Button
            variant="contained"
            onClick={() => handleViewFile(selectedFile)}
            sx={{ mt: 2 }}
          >
            Retry
          </Button>
        </Box>
      );
    }

    if (!fileUrl) {
      return (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="400px"
        >
          <Typography>No file loaded</Typography>
        </Box>
      );
    }

    const fileExtension = getFileExtension(selectedFile);

    // Handle different file types
    switch (fileExtension) {
      case "pdf":
        return (
          <iframe
            src={fileUrl}
            width="100%"
            height="600px"
            style={{ border: "none" }}
            title={selectedFile}
          />
        );

      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
      case "bmp":
      case "webp":
        return (
          <Box display="flex" justifyContent="center" alignItems="center" p={2}>
            <img
              src={fileUrl}
              alt={selectedFile}
              style={{
                maxWidth: "100%",
                maxHeight: "600px",
                objectFit: "contain",
                border: "1px solid #e0e0e0",
                borderRadius: "4px",
              }}
              loading="lazy"
            />
          </Box>
        );

      case "txt":
      case "json":
      case "xml":
      case "csv":
        return (
          <iframe
            src={fileUrl}
            width="100%"
            height="600px"
            style={{ border: "1px solid #ccc" }}
            title={selectedFile}
          />
        );

      case "mp4":
      case "avi":
      case "mov":
      case "wmv":
        return (
          <Box display="flex" justifyContent="center" p={2}>
            <video
              controls
              style={{
                maxWidth: "100%",
                maxHeight: "600px",
                border: "1px solid #e0e0e0",
                borderRadius: "4px",
              }}
            >
              <source src={fileUrl} type={`video/${fileExtension}`} />
              Your browser does not support the video tag.
            </video>
          </Box>
        );

      case "mp3":
      case "wav":
      case "ogg":
        return (
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            minHeight="400px"
          >
            <audio controls style={{ width: "100%", maxWidth: "500px" }}>
              <source src={fileUrl} type={`audio/${fileExtension}`} />
              Your browser does not support the audio tag.
            </audio>
          </Box>
        );

      default:
        return (
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            minHeight="400px"
            justifyContent="center"
          >
            <Typography variant="h6" gutterBottom>
              Preview not available for this file type
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              File: {selectedFile}
            </Typography>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Size:{" "}
              {fileBlob
                ? `${(fileBlob.size / 1024 / 1024).toFixed(2)} MB`
                : "Unknown"}
            </Typography>
            <Button
              variant="contained"
              onClick={() => handleDownload(selectedFile)}
              sx={{ mt: 2 }}
              startIcon={<DownloadIcon />}
            >
              Download to View
            </Button>
          </Box>
        );
    }
  };

  return (
    <Box>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Typography variant="h6">General Info</Typography>
          <Typography>Name: {startup.startupName}</Typography>
          <Typography>Email: {startup.email}</Typography>
          <Typography>Contact: {startup.contactNumber}</Typography>
          <Typography>Website: {startup.websiteUrl}</Typography>
          <Typography>
            Address: {startup.address}, {startup.district}, {startup.state} -{" "}
            {startup.pincode}
          </Typography>
        </CardContent>
      </Card>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Founders</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {founders.length > 0 ? (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Name</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Email</strong>
                  </TableCell>
                  <TableCell>
                    <strong>Contact</strong>
                  </TableCell>
                  <TableCell>
                    <strong>PAN</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {founders.map((f, i) => (
                  <TableRow key={i}>
                    <TableCell>{f.name}</TableCell>
                    <TableCell>{f.email}</TableCell>
                    <TableCell>{f.contactNumber}</TableCell>
                    <TableCell>{f.panNumber}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography>No founders data available.</Typography>
          )}
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Financials</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {businessDetails?.financials && (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>Category</strong>
                  </TableCell>
                  <TableCell align="right">2022–2023</TableCell>
                  <TableCell align="right">2023–2024</TableCell>
                  <TableCell align="right">2024–2025</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Object.entries(businessDetails.financials).map(
                  ([key, val], i) => (
                    <TableRow key={i}>
                      <TableCell>{key}</TableCell>
                      <TableCell align="right">{val["2022_2023"]}</TableCell>
                      <TableCell align="right">{val["2023_2024"]}</TableCell>
                      <TableCell align="right">{val["2024_2025"]}</TableCell>
                    </TableRow>
                  )
                )}
              </TableBody>
            </Table>
          )}

          <Box mt={2}>
            <Typography fontWeight="bold">
              Customer Lifetime Value: {businessDetails?.customerLifetimeValue}
            </Typography>
          </Box>
        </AccordionDetails>
      </Accordion>

      <Accordion>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>Documents</Typography>
        </AccordionSummary>
        <AccordionDetails>
          {viewableFiles.length > 0 ? (
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <strong>File Name</strong>
                  </TableCell>
                  <TableCell align="center">
                    <strong>Preview</strong>
                  </TableCell>
                  <TableCell align="center">
                    <strong>Download</strong>
                  </TableCell>
                </TableRow>
              </TableHead>
              {/* <TableBody>
          {viewableFiles.map((file, i) => (
            <TableRow key={i}>
              <TableCell>{file}</TableCell>
              <TableCell align="center">
                <IconButton
                  href={`${API}/startups/getFile/${file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <VisibilityIcon />
                </IconButton>
              </TableCell>
              <TableCell align="center">
                <IconButton
                  component="a"
                  href={`${API}/startups/getFile/${file}`}
                  download
                >
                  <DownloadIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody> */}

              <TableBody>
                {viewableFiles.map((file, i) => (
                  <TableRow key={i}>
                    <TableCell>{file}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={() => handleViewFile(file)}
                        color="primary"
                        title="View file"
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={() => handleDownload(file)}
                        color="secondary"
                        title="Download file"
                      >
                        <DownloadIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography>No documents uploaded.</Typography>
          )}
        </AccordionDetails>
      </Accordion>

      {/* File Viewer Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            minHeight: "80vh",
            maxHeight: "90vh",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            backgroundColor: "#f5f5f5",
            borderBottom: "1px solid #e0e0e0",
          }}
        >
          <Typography variant="h6" component="div">
            {selectedFile}
            {fileBlob && (
              <Typography
                variant="caption"
                display="block"
                color="textSecondary"
              >
                Size: {(fileBlob.size / 1024 / 1024).toFixed(2)} MB
              </Typography>
            )}
          </Typography>
          <IconButton
            onClick={handleClose}
            sx={{
              color: "grey.500",
              "&:hover": {
                backgroundColor: "grey.100",
              },
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            padding: 0,
            backgroundColor: "#fafafa",
          }}
        >
          {renderFileContent()}
        </DialogContent>

        <DialogActions
          sx={{
            backgroundColor: "#f5f5f5",
            borderTop: "1px solid #e0e0e0",
            padding: 2,
          }}
        >
          <Button
            onClick={() => handleDownload(selectedFile)}
            variant="contained"
            startIcon={<DownloadIcon />}
            disabled={loading}
            sx={{
              backgroundColor: "#1976d2",
              "&:hover": {
                backgroundColor: "#1565c0",
              },
            }}
          >
            Download
          </Button>
          <Button onClick={handleClose} variant="outlined" color="secondary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminStartupDetails;
