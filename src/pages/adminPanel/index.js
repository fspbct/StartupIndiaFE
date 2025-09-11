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
  Chip,
  Tooltip

} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import {

  Archive as ArchiveIcon
} from '@mui/icons-material';
import CloseIcon from "@mui/icons-material/Close";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import VerifiedIcon from "@mui/icons-material/Verified";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ImageIcon from "@mui/icons-material/Image";
import SlideshowIcon from "@mui/icons-material/Slideshow";
import GavelIcon from "@mui/icons-material/Gavel";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import ScienceIcon from "@mui/icons-material/Science";
import BusinessIcon from "@mui/icons-material/Business";

import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import { generateStartupPDF } from "../../components/generateStartupPDF";

import logo from "../../components/logoBase64"; // base64 image export
import * as XLSX from 'xlsx';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const generateStartupExcel = (startup) => {
  // Flatten startup data into different sheets
  
  // 1. General Information Sheet
  const generalInfo = [
    ['Field', 'Value'],
    // ['ID', startup._id],
    // ['User ID', startup.userId],
    ['Status', startup.status],
    ['Startup Name', startup.startupName],
    ['Incorporation Number', startup.incorporationOrRegistrationNumber],
    ['Incorporation Date', startup.incorporationOrRegistrationDate],
    ['DIPP Recognition Number', startup.dippRecognitionNumber],
    ['GST Number', startup.gstNumber],
    ['Email', startup.email],
    ['Contact Number', startup.contactNumber],
    ['Address', startup.address],
    ['Pincode', startup.pincode],
    ['State', startup.state],
    ['District', startup.district],
    ['Company PAN', startup.companyPan],
    ['Website URL', startup.websiteUrl],
    ['Product Description', startup.productOrServiceDescription],
    ['Product Demo Video', startup.productDemoVideoUrl],
    ['Scalability Details', startup.scalabilityDetails],
    ['Revenue Model', startup.revenueModel],
    ['Innovativeness Details', startup.innovativenessDetails],
    ['Social Impact', startup.socialImpact],
    ['Award Domain', startup.awardDomain],
    ['Technology Readiness Level', startup.technologyReadinessLevel],
    ['Trade Registrations', startup.tradeRegistrations],
    ['Other Info', startup.otherInfo],
    ['Award Title', startup.awardTitle],
    ['Created At', startup.createdAt],
    ['Updated At', startup.updatedAt]
  ];

  // 2. Financial Data Sheet
  const financials = startup.businessDetails?.financials || {};
  const financialData = [
    ['Metric', '2022-2023', '2023-2024', '2024-2025'],
    ['Volume of Sale', financials.volumeOfSale?.['2022_2023'], financials.volumeOfSale?.['2023_2024'], financials.volumeOfSale?.['2024_2025']],
    ['Net Revenue', financials.netRevenue?.['2022_2023'], financials.netRevenue?.['2023_2024'], financials.netRevenue?.['2024_2025']],
    ['Net Profit', financials.netProfit?.['2022_2023'], financials.netProfit?.['2023_2024'], financials.netProfit?.['2024_2025']],
    ['Turnover', financials.turnover?.['2022_2023'], financials.turnover?.['2023_2024'], financials.turnover?.['2024_2025']],
    ['Active Users', financials.activeUsers?.['2022_2023'], financials.activeUsers?.['2023_2024'], financials.activeUsers?.['2024_2025']],
    ['Employee Hired', financials.employeesHired?.['2022_2023'], financials.employeesHired?.['2023_2024'], financials.employeesHired?.['2024_2025']],

  ];

  // 3. Founders Sheet
  const foundersData = [['Name', 'Gender', 'Email', 'Contact Number', 'Residential Address']];
  startup.founders?.forEach(founder => {
    foundersData.push([
      founder.name,
      founder.gender,
      founder.email,
      founder.contactNumber,
      founder.residentialAddress,
      founder.panNumber
    ]);
  });


// 4. Documents Sheet
const documentsData = [['Document Type', 'File Names']];

// helper to format file arrays into comma-separated names
const formatFiles = (files) =>
  files && files.length
    ? files.map(f => f.fileOriginalName || f.fileName).join(', ')
    : '';

documentsData.push(['Financial Documents', formatFiles(startup.businessDetails?.financialDocuments)]);
documentsData.push(['DIPP Recognition Files', formatFiles(startup.dippRecognitionNumberFile)]);
documentsData.push(['GST Files', formatFiles(startup.gstNumberFile)]);
documentsData.push(['Product Images', formatFiles(startup.productImages)]);
documentsData.push(['Pitch Deck Documents', formatFiles(startup.pitchDeckDocuments)]);
documentsData.push(['Patent Documents', formatFiles(startup.patentDocuments)]);
documentsData.push(['Funding Documents', formatFiles(startup.fundingDocuments)]);
documentsData.push(['TRL Documents', formatFiles(startup.trlDocuments)]);
documentsData.push(['Trade Registration Documents', formatFiles(startup.tradeRegistrationDocuments)]);


  // Create workbook and worksheets
  const wb = XLSX.utils.book_new();
  
  const ws1 = XLSX.utils.aoa_to_sheet(generalInfo);
  const ws2 = XLSX.utils.aoa_to_sheet(financialData);
  const ws3 = XLSX.utils.aoa_to_sheet(foundersData);
  const ws4 = XLSX.utils.aoa_to_sheet(documentsData);

  XLSX.utils.book_append_sheet(wb, ws1, "General Info");
  XLSX.utils.book_append_sheet(wb, ws2, "Financials");
  XLSX.utils.book_append_sheet(wb, ws3, "Founders");
  XLSX.utils.book_append_sheet(wb, ws4, "Documents");

  // Generate Excel file and download
  const fileName = `${startup.startupName || 'startup'}_details_${new Date().toISOString().split('T')[0]}.xlsx`;
  XLSX.writeFile(wb, fileName);
};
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


    const [isDownloadingAll, setIsDownloadingAll] = useState(false);

// Extract all files from all categories
  // const getAllFiles = (applicationData) => {
  //   const fileCategories = [
  //     'dippRecognitionNumberFile',
  //     'gstNumberFile', 
  //     'productImages',
  //     'pitchDeckDocuments',
  //     'financialDocuments'
  //   ];

  //   let allFiles = [];
  //   fileCategories.forEach(category => {
  //     const files = applicationData[category] || [];
  //     // Add category info to each file for organization
  //     const filesWithCategory = files.map(file => ({
  //       ...file,
  //       category: category
  //     }));
  //     allFiles = [...allFiles, ...filesWithCategory];
  //   });

  //   return allFiles;
  // };
const getAllFiles = (applicationData) => {
  const fileCategories = [
    'dippRecognitionNumberFile',
    'gstNumberFile',
    'productImages',
    'pitchDeckDocuments'
  ];

  let allFiles = [];

  // Top-level categories
  fileCategories.forEach(category => {
    const files = applicationData[category] || [];
    const filesWithCategory = files.map(file => ({
      ...file,
      category
    }));
    allFiles = [...allFiles, ...filesWithCategory];
  });

  // ✅ Add businessDetails.financialDocuments
  if (applicationData.businessDetails?.financialDocuments) {
    const filesWithCategory = applicationData.businessDetails.financialDocuments.map(file => ({
      ...file,
      category: 'financialDocuments'
    }));
    allFiles = [...allFiles, ...filesWithCategory];
  }

  return allFiles;
};

  const handleDownloadAll = async (applicationData) => {
    const allFiles = getAllFiles(applicationData);
    console.log("allFiles:",allFiles)
    const startupName = applicationData.startupName || 'startup';

    if (allFiles.length === 0) {
      alert('No files available to download.');
      return;
    }

    setIsDownloadingAll(true);

    try {
      const zip = new JSZip();

      // Create folders for different categories
      const categoryFolders = {
        dippRecognitionNumberFile: 'DIPP_Recognition',
        gstNumberFile: 'GST_Documents',
        productImages: 'Product_Images',
        pitchDeckDocuments: 'Pitch_Deck',
          financialDocuments: 'Financial_Documents'   // 🔥 add this

      };

      // Download and add each file to zip
      await Promise.all(
     allFiles.map(async (file) => {
  try {
    // Get the token from wherever you store it (localStorage, context, etc.)
    const token = localStorage.getItem('token') || sessionStorage.getItem('token');
    
    // Construct the file URL
    const fileUrl = `${API}/startups/getFile/${file.fileName}`;
    
    const response = await fetch(fileUrl, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${admin?.accessToken}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      console.error(`Failed to fetch ${file.fileOriginalName || file.fileName}`);
      return;
    }

    const blob = await response.blob();
    const fileName = file.fileOriginalName || file.fileName;
    const folderName = categoryFolders[file.category] || 'Other';
    
    // Add file to appropriate folder in zip
    zip.folder(folderName).file(fileName, blob);
  } catch (error) {
    console.error(`Error processing file ${file.fileName}:`, error);
  }
})

      );

      // Generate and download zip
      const content = await zip.generateAsync({ type: 'blob' });
      saveAs(content, `${startupName}_documents.zip`);
      
    } catch (error) {
      console.error('Error creating zip file:', error);
      alert('Error downloading files. Please try again.');
    } finally {
      setIsDownloadingAll(false);
    }
  };
useEffect(() => {
  // Wait until auth loading is complete
  if (isAuthLoading) {
    console.log('Auth still loading, waiting...');
    return;
  }

  // No role means user not authenticated
  if (!role) {
    console.log('No role found, skipping API call');
    return;
  }

  // Check if user has admin role
  if (role !== "admin") {
    console.log('User role is not admin, redirecting to home');
    router.push("/");
    return;
  }

  const fetchStartups = async () => {
    try {
      console.log('Fetching startups...');
      
      // Get current access token from localStorage or admin object
      const accessToken = localStorage.getItem('accessToken') || admin?.accessToken;
      
      if (!accessToken) {
        console.log('No access token found, redirecting to login');
        router.push('/login');
        return;
      }

      console.log('Making startups request with token:', accessToken.substring(0, 20) + '...');
      
      const res = await axios.get(`${API}/startups`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        withCredentials: true // Ensure cookies are sent for future httpOnly implementation
      });

      console.log('✅ Startups request successful');
      
      if (res.data && !res.data.error) {
        setStartups(res.data.data || []);
      } else {
        console.log('API returned error:', res.data);
        setSnackbar({
          open: true,
          message: res.data.message || "Error fetching startups",
          severity: "error"
        });
      }
    } catch (err) {
      console.log('❌ Startups request failed:', err.response?.status, err.response?.data);
      
      const errorMsg = err.response?.data?.message || err.message || "Error";

      // Handle 401 Unauthorized errors
      if (err.response?.status === 401) {
        const errorMsgLower = errorMsg.toLowerCase();

        // Only refresh if the token is actually expired
        if (errorMsgLower.includes("expired") || errorMsgLower.includes("invalid")) {
          console.log('🔄 Token expired, attempting refresh...');
          
          try {
            // Use httpOnly cookie for refresh token
            const refreshRes = await axios.post(`${API}/users/refresh-token`, {}, {
              withCredentials: true // Ensure httpOnly cookies are sent
            });

            console.log('Refresh response:', refreshRes.data);

            // Check if refresh was successful
            if (!refreshRes.data.success || !refreshRes.data.accessToken) {
              throw new Error("No access token returned from refresh");
            }

            const newAccessToken = refreshRes.data.accessToken;
            console.log('✅ New access token received:', newAccessToken.substring(0, 20) + '...');

            // Update stored access token
            localStorage.setItem("accessToken", newAccessToken);

            // Update the admin object in state and storage
            const updatedAdmin = { ...admin, accessToken: newAccessToken };
            localStorage.setItem("admin", JSON.stringify(updatedAdmin));

            // Store role separately for quick access
            localStorage.setItem("userRole", admin?.role || role);

            // Update context/state so the UI uses the new token immediately
            if (setRole) setRole(admin?.role || role);
            if (setToken) setToken(newAccessToken);

            console.log('🔄 Retrying original request with new token...');

            // Retry the original request with the new token
            const retryRes = await axios.get(`${API}/startups`, {
              headers: { Authorization: `Bearer ${newAccessToken}` },
              withCredentials: true
            });

            console.log('✅ Retry request successful');

            if (retryRes.data && !retryRes.data.error) {
              setStartups(retryRes.data.data || []);
            } else {
              setSnackbar({
                open: true,
                message: "Failed to fetch startups after refresh",
                severity: "error"
              });
            }

          } catch (refreshErr) {
            console.error("❌ Refresh token failed:", refreshErr.message);
            console.error("Full refresh error:", refreshErr.response?.data);
            
            // Clear all stored authentication data
            localStorage.removeItem("admin");
            localStorage.removeItem("accessToken");
            localStorage.removeItem("userRole");
            
            // Show error message
            setSnackbar({
              open: true,
              message: "Session expired. Please login again.",
              severity: "error"
            });
            
            // Redirect to login page
            router.push("/login");
          }
        } else {
          console.log('❌ Token invalid or other 401 error, forcing logout');
          
          // Token was invalid or something else went wrong — force logout
          localStorage.removeItem("admin");
          localStorage.removeItem("accessToken");
          localStorage.removeItem("userRole");
          
          setSnackbar({
            open: true,
            message: "Authentication failed. Please login again.",
            severity: "error"
          });
          
          router.push("/login");
        }
      } 
      // Handle other HTTP errors (403, 500, etc.)
      else if (err.response?.status === 403) {
        console.log('❌ Access forbidden');
        setSnackbar({
          open: true,
          message: "You don't have permission to access this resource",
          severity: "error"
        });
        router.push("/");
      }
      // Handle network/server errors
      else {
        console.log('❌ Network or server error:', errorMsg);
        setSnackbar({
          open: true,
          message: "Failed to fetch startups. Please try again.",
          severity: "error"
        });
      }
    }
  };

  console.log('Starting fetchStartups with role:', role, 'isAuthLoading:', isAuthLoading);
  fetchStartups();
  
  // Call loadResults if it exists
  if (typeof loadResults === 'function') {
    loadResults();
  }

}, [role, admin?.accessToken, isAuthLoading, router]); // Include all dependencies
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

  const filteredStartups = startups?.filter((s) =>
    s.startupName.toLowerCase().includes(searchText.toLowerCase())
  );

  const paginatedStartups = filteredStartups?.slice(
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
               <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Download Excell Sheet
              </TableCell>

              <TableCell
                sx={{
                  color: "white",
                  fontWeight: "bold",
                  borderTopLeftRadius: 4,
                }}
              >
                Download Zip
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedStartups?.map((startup, index) => (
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

                <TableCell>
  <Button
    variant="outlined"
    size="small"
    onClick={() => generateStartupExcel(startup)}
  >
    Download Excel
  </Button>
</TableCell>
<TableCell align="center">
  <Tooltip title="Download All Documents" arrow>
    <span> {/* Wrapper span needed for disabled IconButton tooltips */}
      <IconButton
        onClick={() => handleDownloadAll(startup)}
        disabled={isDownloadingAll}
        color="success"
        size="small"
        sx={{
          '&:hover': {
            backgroundColor: 'rgba(46, 125, 50, 0.04)'
          },
          '&.Mui-disabled': {
            color: 'rgba(0, 0, 0, 0.26)'
          }
        }}
      >
        {isDownloadingAll ? (
          <CircularProgress size={18} color="inherit" />
        ) : (
          <ArchiveIcon />
        )}
      </IconButton>
    </span>
  </Tooltip>
</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box mt={2} display="flex" justifyContent="center">
        <Pagination
          count={Math.ceil(filteredStartups?.length / rowsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>

      {/* Expandable rows below */}
      {paginatedStartups?.map((startup, index) => {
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
// Function to categorize documents
const categorizeDocuments = (startup) => {
  const categories = [
    {
      title: "General Attachments",
      files: startup.attachments || [],
      icon: <AttachFileIcon />
    },
    {
      title: "DIPP Recognition Documents",
      files: startup.dippRecognitionNumberFile || [],
      icon: <VerifiedIcon />
    },
    {
      title: "GST Documents",
      files: startup.gstNumberFile || [],
      icon: <ReceiptIcon />
    },
    {
      title: "Product Images",
      files: startup.productImages || [],
      icon: <ImageIcon />
    },
    {
      title: "Pitch Deck Documents",
      files: startup.pitchDeckDocuments || [],
      icon: <SlideshowIcon />
    },
    {
      title: "Financial Documents",
      files: startup.businessDetails?.financialDocuments || [],
      icon: <GavelIcon />
    },
   
    
  ];

  // Filter out categories with no files
  return categories.filter(category => category.files.length > 0);
};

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

    return await response.blob();
  } catch (error) {
    console.error("Error fetching file:", error);
    throw error;
  }
};

const handleViewFile = async (file) => {
  setLoading(true);
  setError("");
  setSelectedFile(file.fileOriginalName || file.fileName); // for UI
  setOpen(true);

  try {
    const blob = await fetchFileAsBlob(file.fileName); // use backend-safe name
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

const handleDownload = async (file) => {
  try {
    const blob = await fetchFileAsBlob(file.fileName);

    // Create download link
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.fileOriginalName || file.fileName; // nicer filename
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

    // const fileExtension = getFileExtension(selectedFile);
    const fileExtension = getFileExtension(selectedFile || "");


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
                  
                </TableRow>
              </TableHead>
              <TableBody>
                {founders.map((f, i) => (
                  <TableRow key={i}>
                    <TableCell>{f.name}</TableCell>
                    <TableCell>{f.email}</TableCell>
                    <TableCell>{f.contactNumber}</TableCell>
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
    {(() => {
      const categorizedDocs = categorizeDocuments(startup);
      
      if (categorizedDocs.length === 0) {
        return <Typography>No documents uploaded.</Typography>;
      }

      return (
        <Box>
          {categorizedDocs.map((category, categoryIndex) => (
            <Box key={categoryIndex} sx={{ mb: 3 }}>
              {/* Category Header */}
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                {category.icon}
                <Typography variant="h6" sx={{ ml: 1, mr: 2 }}>
                  {category.title}
                </Typography>
                <Chip 
                  label={`${category.files.length} file${category.files.length > 1 ? 's' : ''}`}
                  size="small"
                  color="primary"
                  variant="outlined"
                />
              </Box>

              {/* Files Table */}
              <Table size="small" sx={{ mb: 2 }}>
                <TableHead>
                  <TableRow>
                    <TableCell><strong>File Name</strong></TableCell>
                    <TableCell align="center"><strong>Preview</strong></TableCell>
                    <TableCell align="center"><strong>Download</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {category.files.map((file, fileIndex) => (
                    <TableRow key={fileIndex}>
                      {/* ✅ render actual filename instead of object */}
                      <TableCell>{file.fileOriginalName || file.fileName}</TableCell>  

                      <TableCell align="center">
                        <IconButton
                         onClick={() => handleViewFile(file)} // pass whole object
                          color="primary"
                          title="View file"
                          size="small"
                        >
                          <VisibilityIcon />
                        </IconButton>
                      </TableCell>
                      <TableCell align="center">
                        <IconButton
                          onClick={() => handleDownload(file)} // pass whole object
                          color="secondary"
                          title="Download file"
                          size="small"
                        >
                          <DownloadIcon />
                        </IconButton>
                      </TableCell>
                      

                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              {/* Divider between categories (except for the last one) */}
              {categoryIndex < categorizedDocs.length - 1 && <Divider />}
            </Box>
          ))}
        </Box>
      );
    })()}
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
         
          <Button onClick={handleClose} variant="outlined" color="secondary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminStartupDetails;
