// "use client";

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import {
//   Box,
//   Typography,
//   Paper,
//   Grid,
//   Divider,
//   Card,
//   CardContent,
//   Avatar,
//   Chip,
//   Stack,
//   Tabs,
//   Tab,
//   Badge,
//   IconButton,
//   Tooltip,
//   LinearProgress,
//   Alert,
//   Container,
// } from "@mui/material";
// import BusinessIcon from "@mui/icons-material/Business";
// import EmailIcon from "@mui/icons-material/Email";
// import PhoneIcon from "@mui/icons-material/Phone";
// import PublicIcon from "@mui/icons-material/Public";
// import LocationOnIcon from "@mui/icons-material/LocationOn";
// import LanguageIcon from "@mui/icons-material/Language";
// import PeopleIcon from "@mui/icons-material/People";
// import AttachFileIcon from "@mui/icons-material/AttachFile";
// import TrendingUpIcon from "@mui/icons-material/TrendingUp";
// import VerifiedIcon from "@mui/icons-material/Verified";
// import { API } from "../../api";
// import { useAuth } from "../../context/AuthContext";

// export default function UserProfilePage() {
//   const [user, setUser] = useState(null);
//   const [startup, setStartup] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [tabIndex, setTabIndex] = useState(0); // Added missing state
//   const admin = useAuth();

//   useEffect(() => {
//     const storedUser = localStorage.getItem("user");
//     if (storedUser) {
//       const parsedUser = JSON.parse(storedUser);
//       console.log("storedUser:", parsedUser);
//       setUser(parsedUser);

//       const fetchStartup = async () => {
//         try {
//           const res = await axios.get(`${API}/startups/user/${parsedUser.id}`, {
//             headers: {
//               "Content-Type": "application/json",
//               Authorization: `Bearer ${admin?.accessToken}`,
//             },
//           });
//           setStartup(res.data.startup);
//         } catch (err) {
//           console.error(err);
//         } finally {
//           setLoading(false);
//         }
//       };
//       fetchStartup();
//     } else {
//       setLoading(false);
//     }
//   }, [admin?.accessToken]);

//   // Helper function to format financial keys
//   const formatFinancialKey = (key) => {
//     return key
//       .replace(/([A-Z])/g, ' $1')
//       .replace(/^./, str => str.toUpperCase())
//       .replace(/([a-z])([A-Z])/g, '$1 $2');
//   };

//   // Helper function to format currency
//   const formatCurrency = (value) => {
//     if (typeof value === 'number') {
//       return new Intl.NumberFormat('en-IN', {
//         style: 'currency',
//         currency: 'INR',
//         maximumFractionDigits: 0,
//       }).format(value);
//     }
//     return value || 'N/A';
//   };

  

//   if (loading) {
//     return (
//       <Container maxWidth="lg">
//         <Box sx={{ width: '100%', mt: 4 }}>
//           <LinearProgress />
//           <Typography variant="h6" textAlign="center" mt={2}>
//             Loading startup information...
//           </Typography>
//         </Box>
//       </Container>
//     );
//   }

//   if (!user) {
//     return (
//       <Container maxWidth="lg">
//         <Alert severity="error" sx={{ mt: 4 }}>
//           No user information found. Please log in again.
//         </Alert>
//       </Container>
//     );
//   }

//   if (!startup) {
//     return (
//       <Container maxWidth="lg">
//         <Alert severity="info" sx={{ mt: 4 }}>
//           No startup profile found for your account. Please create one to get started.
//         </Alert>
//       </Container>
//     );
//   }

//   const { founders, businessDetails, attachments } = startup;
// // Helper function to get status color
// const getStatusColor = (status) => {
//   switch (status?.toLowerCase()) {
//     case 'submitted': return 'success';  // Green
//     case 'approved': return 'success';   // Green
//     case 'draft': return 'warning';      // Orange
//     case 'rejected': return 'error';     // Red
//     case 'pending': return 'info';       // Blue
//     default: return 'default';           // Gray
//   }
// };
//   return (
//     <Container maxWidth="lg" sx={{ py: 3 }}>
//       {/* Enhanced Header */}
//       <Paper 
//         elevation={4} 
//         sx={{ 
//           p: 4, 
//           mb: 3, 
//           background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
//           color: 'white',
//           borderRadius: 2
//         }}
//       >
//         <Grid container spacing={3} alignItems="center">
//           <Grid item>
//             <Badge
//               overlap="circular"
//               anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
//               badgeContent={
//                 <Tooltip title={`Status: ${startup.status}`}>
//                   <VerifiedIcon 
//                     sx={{ 
//                       color: startup.status === 'approved' ? '#4caf50' : '#ff9800',
//                       fontSize: 20 
//                     }} 
//                   />
//                 </Tooltip>
//               }
//             >
//               <Avatar 
//                 sx={{ 
//                   width: 100, 
//                   height: 100, 
//                   bgcolor: 'rgba(255,255,255,0.2)',
//                   fontSize: '2rem',
//                   fontWeight: 'bold'
//                 }}
//               >
//                 {startup.startupName?.[0]?.toUpperCase() || user?.firstName}
//               </Avatar>
//             </Badge>
//           </Grid>
//           <Grid item xs>
//             <Typography variant="h4" fontWeight="bold" gutterBottom>
//               {startup.startupName}
//             </Typography>
//             <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
//               {user.firstName} {user.lastName}
//             </Typography>
//             <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
//               <Chip 
//                 icon={<BusinessIcon />} 
//                 label={startup.industry} 
//                 sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
//               />
//               <Chip 
//                 icon={<EmailIcon />} 
//                 label={startup.email} 
//                 sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
//               />
//               <Chip 
//                 icon={<PhoneIcon />} 
//                 label={startup.contactNumber} 
//                 sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
//               />
//              <Chip 
//   label={startup.status.toUpperCase()} 
//   sx={{ 
//     fontWeight: 'bold',
//     bgcolor: startup.status.toLowerCase() === 'submitted' ? '#4caf50' : 
//             startup.status.toLowerCase() === 'draft' ? '#ff9800' : 
//             startup.status.toLowerCase() === 'approved' ? '#4caf50' :
//             startup.status.toLowerCase() === 'rejected' ? '#f44336' : '#9e9e9e',
//     color: 'white',
//     '&:hover': {
//       bgcolor: startup.status.toLowerCase() === 'submitted' ? '#45a049' : 
//               startup.status.toLowerCase() === 'draft' ? '#f57c00' : 
//               startup.status.toLowerCase() === 'approved' ? '#45a049' :
//               startup.status.toLowerCase() === 'rejected' ? '#d32f2f' : '#757575',
//     }
//   }}
// />
//             </Stack>
//           </Grid>
//         </Grid>
//       </Paper>

//       {/* Enhanced Tabs */}
//       <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
//         <Tabs
//           value={tabIndex}
//           onChange={(e, newValue) => setTabIndex(newValue)}
//           variant="scrollable"
//           scrollButtons="auto"
//           sx={{
//             bgcolor: 'primary.main',
//             '& .MuiTab-root': {
//               color: 'white',
//               fontWeight: 'bold',
//               '&.Mui-selected': {
//                 color: 'secondary.main',
//               }
//             },
//             '& .MuiTabs-indicator': {
//               backgroundColor: 'secondary.main',
//               height: 3,
//             }
//           }}
//         >
//           <Tab label="Overview" />
//           <Tab label="Founders" />
//           <Tab label="Financials" />
//           <Tab label="Documents" />
//         </Tabs>

//         <Box sx={{ p: 4 }}>
//           {tabIndex === 0 && (
//             <Grid container spacing={3}>
//               {/* Company Information */}
//               <Grid item xs={12} md={6}>
//                 <Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
//                   <CardContent sx={{ p: 3 }}>
//                     <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                       <BusinessIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//                       Company Information
//                     </Typography>
//                     <Divider sx={{ mb: 2 }} />
//                     <Stack spacing={2}>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Startup Name</Typography>
//                         <Typography variant="body1" fontWeight="medium">{startup.startupName}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Industry & Sector</Typography>
//                         <Typography variant="body1">{startup.industry} - {startup.sector}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">DIPP Recognition Number</Typography>
//                         <Typography variant="body1">{startup.dippRecognitionNumber}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">GST Number</Typography>
//                         <Typography variant="body1">{startup.gstNumber}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Company PAN</Typography>
//                         <Typography variant="body1">{startup.companyPan}</Typography>
//                       </Box>
//                     </Stack>
//                   </CardContent>
//                 </Card>
//               </Grid>

//               {/* Contact & Location */}
//               <Grid item xs={12} md={6}>
//                 <Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
//                   <CardContent sx={{ p: 3 }}>
//                     <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                       <LocationOnIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//                       Contact & Location
//                     </Typography>
//                     <Divider sx={{ mb: 2 }} />
//                     <Stack spacing={2}>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Email</Typography>
//                         <Typography variant="body1">{startup.email}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Phone</Typography>
//                         <Typography variant="body1">{startup.contactNumber}</Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Website</Typography>
//                         <Typography 
//                           variant="body1" 
//                           component="a" 
//                           href={startup.websiteUrl} 
//                           target="_blank"
//                           sx={{ color: 'primary.main', textDecoration: 'none' }}
//                         >
//                           {startup.websiteUrl}
//                         </Typography>
//                       </Box>
//                       <Box>
//                         <Typography variant="subtitle2" color="text.secondary">Address</Typography>
//                         <Typography variant="body1">
//                           {startup.address}, {startup.district}, {startup.state} - {startup.pincode}
//                         </Typography>
//                       </Box>
//                     </Stack>
//                   </CardContent>
//                 </Card>
//               </Grid>

//               {/* Product Description */}
//               <Grid item xs={12}>
//                 <Card variant="outlined" sx={{ borderRadius: 2 }}>
//                   <CardContent sx={{ p: 3 }}>
//                     <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                       Product & Innovation
//                     </Typography>
//                     <Divider sx={{ mb: 2 }} />
//                     <Grid container spacing={3}>
//                       <Grid item xs={12} md={6}>
//                         <Typography variant="subtitle2" color="text.secondary">Product Description</Typography>
//                         <Typography variant="body1" paragraph>{startup.productOrServiceDescription}</Typography>
//                       </Grid>
//                       <Grid item xs={12} md={6}>
//                         <Typography variant="subtitle2" color="text.secondary">Revenue Model</Typography>
//                         <Typography variant="body1" paragraph>{startup.revenueModel}</Typography>
//                       </Grid>
//                       <Grid item xs={12} md={6}>
//                         <Typography variant="subtitle2" color="text.secondary">Innovation Details</Typography>
//                         <Typography variant="body1">{startup.innovativenessDetails}</Typography>
//                       </Grid>
//                       <Grid item xs={12} md={6}>
//                         <Typography variant="subtitle2" color="text.secondary">Social Impact</Typography>
//                         <Typography variant="body1">{startup.socialImpact}</Typography>
//                       </Grid>
//                     </Grid>
//                   </CardContent>
//                 </Card>
//               </Grid>
//             </Grid>
//           )}

//           {tabIndex === 1 && (
//             <Box>
//               <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                 <PeopleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//                 Founding Team
//               </Typography>
//               <Divider sx={{ mb: 3 }} />
//               <Grid container spacing={3}>
//                 {founders?.length > 0 ? founders.map((founder, idx) => (
//                   <Grid item xs={12} sm={6} md={4} key={idx}>
//                     <Card 
//                       variant="outlined" 
//                       sx={{ 
//                         height: '100%', 
//                         borderRadius: 2,
//                         transition: 'transform 0.2s',
//                         '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
//                       }}
//                     >
//                       <CardContent sx={{ p: 3 }}>
//                         <Box textAlign="center" mb={2}>
//                           <Avatar 
//                             sx={{ 
//                               width: 60, 
//                               height: 60, 
//                               mx: 'auto', 
//                               mb: 1,
//                               bgcolor: 'primary.main'
//                             }}
//                           >
//                             {founder.name?.[0]?.toUpperCase()}
//                           </Avatar>
//                           <Typography variant="h6" fontWeight="bold">{founder.name}</Typography>
//                           <Chip label={founder.gender} size="small" color="primary" variant="outlined" />
//                         </Box>
//                         <Stack spacing={1}>
//                           <Box display="flex" alignItems="center">
//                             <EmailIcon sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
//                             <Typography variant="body2">{founder.email}</Typography>
//                           </Box>
//                           <Box display="flex" alignItems="center">
//                             <PhoneIcon sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
//                             <Typography variant="body2">{founder.contactNumber}</Typography>
//                           </Box>
//                           <Box>
//                             <Typography variant="caption" color="text.secondary">PAN Number</Typography>
//                             <Typography variant="body2" fontWeight="medium">{founder.panNumber}</Typography>
//                           </Box>
//                         </Stack>
//                       </CardContent>
//                     </Card>
//                   </Grid>
//                 )) : (
//                   <Grid item xs={12}>
//                     <Alert severity="info">No founders information available.</Alert>
//                   </Grid>
//                 )}
//               </Grid>
//             </Box>
//           )}

//           {tabIndex === 2 && (
//             <Box>
//               <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                 <TrendingUpIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//                 Financial Overview
//               </Typography>
//               <Divider sx={{ mb: 3 }} />
//               <Grid container spacing={3}>
//                 {businessDetails?.financials ? 
//                   Object.entries(businessDetails.financials).map(([key, yearData]) => (
//                     <Grid item xs={12} sm={6} md={4} key={key}>
//                       <Card 
//                         variant="outlined" 
//                         sx={{ 
//                           height: '100%', 
//                           borderRadius: 2,
//                           transition: 'transform 0.2s',
//                           '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }
//                         }}
//                       >
//                         <CardContent sx={{ p: 3 }}>
//                           <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                             {formatFinancialKey(key)}
//                           </Typography>
//                           <Divider sx={{ mb: 2 }} />
//                           <Stack spacing={1}>
//                             {Object.entries(yearData).map(([year, value]) => (
//                               <Box key={year} display="flex" justifyContent="space-between">
//                                 <Typography variant="body2" color="text.secondary">
//                                   {year.replace(/_/g, '-')}:
//                                 </Typography>
//                                 <Typography variant="body2" fontWeight="medium">
//                                   {key.toLowerCase().includes('cost') || key.toLowerCase().includes('revenue') || 
//                                    key.toLowerCase().includes('profit') || key.toLowerCase().includes('turnover') ||
//                                    key.toLowerCase().includes('expenses') ? formatCurrency(value) : (value || 'N/A')}
//                                 </Typography>
//                               </Box>
//                             ))}
//                           </Stack>
//                         </CardContent>
//                       </Card>
//                     </Grid>
//                   )) : (
//                     <Grid item xs={12}>
//                       <Alert severity="info">No financial data available.</Alert>
//                     </Grid>
//                   )
//                 }
//               </Grid>
//             </Box>
//           )}

//           {tabIndex === 3 && (
//             <Box>
//               <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//                 <AttachFileIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//                 Documents & Attachments
//               </Typography>
//               <Divider sx={{ mb: 3 }} />
//               <Grid container spacing={2}>
//                 {attachments?.length > 0 ? attachments.map((file, idx) => (
//                   <Grid item xs={12} sm={6} md={4} key={idx}>
//                     <Card 
//                       variant="outlined" 
//                       sx={{ 
//                         borderRadius: 2,
//                         transition: 'transform 0.2s',
//                         '&:hover': { transform: 'translateY(-2px)', boxShadow: 2 }
//                       }}
//                     >
//                       <CardContent sx={{ p: 2 }}>
//                         <Box display="flex" alignItems="center" justifyContent="space-between">
//                           <Box>
//                             <AttachFileIcon sx={{ mr: 1, color: 'primary.main' }} />
//                             <Typography variant="body2" component="span">
//                               {file.split("/").pop()}
//                             </Typography>
//                           </Box>
//                           <IconButton 
//                             component="a" 
//                             href={file} 
//                             target="_blank" 
//                             rel="noopener noreferrer"
//                             size="small"
//                             color="primary"
//                           >
//                             <PublicIcon />
//                           </IconButton>
//                         </Box>
//                       </CardContent>
//                     </Card>
//                   </Grid>
//                 )) : (
//                   <Grid item xs={12}>
//                     <Alert severity="info">No documents uploaded yet.</Alert>
//                   </Grid>
//                 )}
//               </Grid>
//             </Box>
//           )}
//         </Box>
//       </Paper>
//     </Container>
//   );
// }


/////////=============new 
"use client";

import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Divider,
  Card,
  CardContent,
  Avatar,
  Chip,
  Stack,
  Tabs,
  Tab,
  Badge,
  IconButton,
  Tooltip,
  LinearProgress,
  Alert,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
} from "@mui/material";
import BusinessIcon from "@mui/icons-material/Business";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import PublicIcon from "@mui/icons-material/Public";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import LanguageIcon from "@mui/icons-material/Language";
import PeopleIcon from "@mui/icons-material/People";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import VerifiedIcon from "@mui/icons-material/Verified";
import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { API } from "../../api";
import { useAuth } from "../../context/AuthContext";

export default function UserProfilePage() {
  const [user, setUser] = useState(null);
  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tabIndex, setTabIndex] = useState(0);
  
  // Dialog states
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileBlob, setFileBlob] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [error, setError] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  
  const admin = useAuth();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log("storedUser:", parsedUser);
      setUser(parsedUser);

      const fetchStartup = async () => {
        try {
          const res = await axios.get(`${API}/startups/user/${parsedUser.id}`, {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${admin?.accessToken}`,
            },
          });
          setStartup(res.data.startup);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchStartup();
    } else {
      setLoading(false);
    }
  }, [admin?.accessToken]);

  // Helper function to format financial keys
  const formatFinancialKey = (key) => {
    return key
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .replace(/([a-z])([A-Z])/g, '$1 $2');
  };

  // Helper function to format currency
  const formatCurrency = (value) => {
    if (typeof value === 'number') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(value);
    }
    return value || 'N/A';
  };

  // Helper function to get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'submitted': return 'success';  // Green
      case 'approved': return 'success';   // Green
      case 'draft': return 'warning';      // Orange
      case 'rejected': return 'error';     // Red
      case 'pending': return 'info';       // Blue
      default: return 'default';           // Gray
    }
  };

  // Collect all documents from startup object
  const getAllDocuments = () => {
    if (!startup) return [];
    
    const documents = [];
    
    // Helper function to add documents with category
    const addDocuments = (files, category) => {
      if (Array.isArray(files) && files.length > 0) {
        files.forEach(file => {
          documents.push({ file, category });
        });
      }
    };

    // Add all document categories
    addDocuments(startup.attachments, 'General Attachments');
    addDocuments(startup.dippRecognitionNumberFile, 'DIPP Recognition');
    addDocuments(startup.gstNumberFile, 'GST Documents');
    addDocuments(startup.productImages, 'Product Images');
    addDocuments(startup.pitchDeckDocuments, 'Pitch Deck');
    addDocuments(startup.patentDocuments, 'Patent Documents');
    addDocuments(startup.fundingDocuments, 'Funding Documents');
    addDocuments(startup.trlDocuments, 'TRL Documents');
    addDocuments(startup.tradeRegistrationDocuments, 'Trade Registration');
    addDocuments(startup.businessDetails?.financialDocuments, 'Financial Documents');
    
    // Add founder documents
    if (startup.founders && Array.isArray(startup.founders)) {
      startup.founders.forEach((founder, index) => {
        addDocuments(founder.panFile, `Founder ${index + 1} - PAN`);
      });
    }

    return documents;
  };

  // File handling functions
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
    setFileLoading(true);
    setError("");
    setSelectedFile(fileName);
    setOpen(true);

    try {
      const blob = await fetchFileAsBlob(fileName);
      setFileBlob(blob);

      const url = URL.createObjectURL(blob);
      setFileUrl(url);
    } catch (err) {
      setError("Failed to load file. Please try again.");
      console.error("Error loading file:", err);
    } finally {
      setFileLoading(false);
    }
  };

  const handleClose = () => {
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

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();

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
    if (fileLoading) {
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

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ width: '100%', mt: 4 }}>
          <LinearProgress />
          <Typography variant="h6" textAlign="center" mt={2}>
            Loading startup information...
          </Typography>
        </Box>
      </Container>
    );
  }

  if (!user) {
    return (
      <Container maxWidth="lg">
        <Alert severity="error" sx={{ mt: 4 }}>
          No user information found. Please log in again.
        </Alert>
      </Container>
    );
  }

  if (!startup) {
    return (
      <Container maxWidth="lg">
        <Alert severity="info" sx={{ mt: 4 }}>
          No startup profile found for your account. Please create one to get started.
        </Alert>
      </Container>
    );
  }

  const { founders, businessDetails } = startup;
  const allDocuments = getAllDocuments();

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Enhanced Header */}
      <Paper 
        elevation={4} 
        sx={{ 
          p: 4, 
          mb: 3, 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 2
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                <Tooltip title={`Status: ${startup.status}`}>
                  <VerifiedIcon 
                    sx={{ 
                      color: startup.status === 'approved' ? '#4caf50' : '#ff9800',
                      fontSize: 20 
                    }} 
                  />
                </Tooltip>
              }
            >
              <Avatar 
                sx={{ 
                  width: 100, 
                  height: 100, 
                  bgcolor: 'rgba(255,255,255,0.2)',
                  fontSize: '2rem',
                  fontWeight: 'bold'
                }}
              >
                {startup.startupName?.[0]?.toUpperCase() || user.firstName}
              </Avatar>
            </Badge>
          </Grid>
          <Grid item xs>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              {startup.startupName}
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, mb: 2 }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Stack direction="row" spacing={1} flexWrap="wrap" sx={{ mb: 2 }}>
              <Chip 
                icon={<BusinessIcon />} 
                label={startup.industry} 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
              <Chip 
                icon={<EmailIcon />} 
                label={startup.email} 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
              <Chip 
                icon={<PhoneIcon />} 
                label={startup.contactNumber} 
                sx={{ bgcolor: 'rgba(255,255,255,0.2)', color: 'white' }}
              />
              <Chip 
                label={startup.status.toUpperCase()} 
                color={getStatusColor(startup.status)}
                sx={{ fontWeight: 'bold' }}
              />
            </Stack>
          </Grid>
        </Grid>
      </Paper>

      {/* Enhanced Tabs */}
      <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
        <Tabs
          value={tabIndex}
          onChange={(e, newValue) => setTabIndex(newValue)}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            bgcolor: 'primary.main',
            '& .MuiTab-root': {
              color: 'white',
              fontWeight: 'bold',
              '&.Mui-selected': {
                color: 'secondary.main',
              }
            },
            '& .MuiTabs-indicator': {
              backgroundColor: 'secondary.main',
              height: 3,
            }
          }}
        >
          <Tab label="Overview" />
          <Tab label="Founders" />
          <Tab label="Financials" />
          <Tab label="Documents" />
        </Tabs>

        <Box sx={{ p: 4 }}>
          {tabIndex === 0 && (
            <Grid container spacing={3}>
              {/* Company Information */}
              <Grid item xs={12} md={6}>
                <Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                      <BusinessIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Company Information
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Startup Name</Typography>
                        <Typography variant="body1" fontWeight="medium">{startup.startupName}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Industry & Sector</Typography>
                        <Typography variant="body1">{startup.industry} - {startup.sector}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">DIPP Recognition Number</Typography>
                        <Typography variant="body1">{startup.dippRecognitionNumber}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">GST Number</Typography>
                        <Typography variant="body1">{startup.gstNumber}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Company PAN</Typography>
                        <Typography variant="body1">{startup.companyPan}</Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              {/* Contact & Location */}
              <Grid item xs={12} md={6}>
                <Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                      <LocationOnIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Contact & Location
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Stack spacing={2}>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Email</Typography>
                        <Typography variant="body1">{startup.email}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Phone</Typography>
                        <Typography variant="body1">{startup.contactNumber}</Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Website</Typography>
                        <Typography 
                          variant="body1" 
                          component="a" 
                          href={startup.websiteUrl} 
                          target="_blank"
                          sx={{ color: 'primary.main', textDecoration: 'none' }}
                        >
                          {startup.websiteUrl}
                        </Typography>
                      </Box>
                      <Box>
                        <Typography variant="subtitle2" color="text.secondary">Address</Typography>
                        <Typography variant="body1">
                          {startup.address}, {startup.district}, {startup.state} - {startup.pincode}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>

              {/* Product Description */}
              <Grid item xs={12}>
                <Card variant="outlined" sx={{ borderRadius: 2 }}>
                  <CardContent sx={{ p: 3 }}>
                    <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                      Product & Innovation
                    </Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Grid container spacing={3}>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" color="text.secondary">Product Description</Typography>
                        <Typography variant="body1" paragraph>{startup.productOrServiceDescription}</Typography>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" color="text.secondary">Revenue Model</Typography>
                        <Typography variant="body1" paragraph>{startup.revenueModel}</Typography>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" color="text.secondary">Innovation Details</Typography>
                        <Typography variant="body1">{startup.innovativenessDetails}</Typography>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography variant="subtitle2" color="text.secondary">Social Impact</Typography>
                        <Typography variant="body1">{startup.socialImpact}</Typography>
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {tabIndex === 1 && (
            <Box>
              <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                <PeopleIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Founding Team
              </Typography>
              <Divider sx={{ mb: 3 }} />
              <Grid container spacing={3}>
                {founders?.length > 0 ? founders.map((founder, idx) => (
                  <Grid item xs={12} sm={6} md={4} key={idx}>
                    <Card 
                      variant="outlined" 
                      sx={{ 
                        height: '100%', 
                        borderRadius: 2,
                        transition: 'transform 0.2s',
                        '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 }
                      }}
                    >
                      <CardContent sx={{ p: 3 }}>
                        <Box textAlign="center" mb={2}>
                          <Avatar 
                            sx={{ 
                              width: 60, 
                              height: 60, 
                              mx: 'auto', 
                              mb: 1,
                              bgcolor: 'primary.main'
                            }}
                          >
                            {founder.name?.[0]?.toUpperCase()}
                          </Avatar>
                          <Typography variant="h6" fontWeight="bold">{founder.name}</Typography>
                          <Chip label={founder.gender} size="small" color="primary" variant="outlined" />
                        </Box>
                        <Stack spacing={1}>
                          <Box display="flex" alignItems="center">
                            <EmailIcon sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2">{founder.email}</Typography>
                          </Box>
                          <Box display="flex" alignItems="center">
                            <PhoneIcon sx={{ mr: 1, fontSize: 16, color: 'text.secondary' }} />
                            <Typography variant="body2">{founder.contactNumber}</Typography>
                          </Box>
                          <Box>
                            <Typography variant="caption" color="text.secondary">PAN Number</Typography>
                            <Typography variant="body2" fontWeight="medium">{founder.panNumber}</Typography>
                          </Box>
                        </Stack>
                      </CardContent>
                    </Card>
                  </Grid>
                )) : (
                  <Grid item xs={12}>
                    <Alert severity="info">No founders information available.</Alert>
                  </Grid>
                )}
              </Grid>
            </Box>
          )}

          {tabIndex === 2 && (
            <Box>
              <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                <TrendingUpIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                Financial Overview
              </Typography>
              <Divider sx={{ mb: 3 }} />
              <Grid container spacing={3}>
                {businessDetails?.financials ? 
                  Object.entries(businessDetails.financials).map(([key, yearData]) => (
                    <Grid item xs={12} sm={6} md={4} key={key}>
                      <Card 
                        variant="outlined" 
                        sx={{ 
                          height: '100%', 
                          borderRadius: 2,
                          transition: 'transform 0.2s',
                          '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 }
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                            {formatFinancialKey(key)}
                          </Typography>
                          <Divider sx={{ mb: 2 }} />
                          <Stack spacing={1}>
                            {Object.entries(yearData).map(([year, value]) => (
                              <Box key={year} display="flex" justifyContent="space-between">
                                <Typography variant="body2" color="text.secondary">
                                  {year.replace(/_/g, '-')}:
                                </Typography>
                                <Typography variant="body2" fontWeight="medium">
                                  {key.toLowerCase().includes('cost') || key.toLowerCase().includes('revenue') || 
                                   key.toLowerCase().includes('profit') || key.toLowerCase().includes('turnover') ||
                                   key.toLowerCase().includes('expenses') ? formatCurrency(value) : (value || 'N/A')}
                                </Typography>
                              </Box>
                            ))}
                          </Stack>
                        </CardContent>
                      </Card>
                    </Grid>
                  )) : (
                    <Grid item xs={12}>
                      <Alert severity="info">No financial data available.</Alert>
                    </Grid>
                  )
                }
              </Grid>
            </Box>
          )}

          {tabIndex === 3 && (
            <Box>
              <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
                <AttachFileIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                All Documents & Attachments ({allDocuments.length})
              </Typography>
              <Divider sx={{ mb: 3 }} />
              
              {allDocuments.length > 0 ? (
                <Grid container spacing={2}>
                  {allDocuments.map(({ file, category }, idx) => (
                    <Grid item xs={12} sm={6} md={4} key={idx}>
                      <Card 
                        variant="outlined" 
                        sx={{ 
                          borderRadius: 2,
                          transition: 'all 0.2s',
                          '&:hover': { 
                            transform: 'translateY(-2px)', 
                            boxShadow: 4,
                            borderColor: 'primary.main'
                          }
                        }}
                      >
                        <CardContent sx={{ p: 2 }}>
                          <Box mb={1}>
                            <Chip 
                              label={category} 
                              size="small" 
                              color="primary" 
                              variant="outlined"
                              sx={{ fontSize: '0.7rem' }}
                            />
                          </Box>
                          <Box display="flex" alignItems="center" justifyContent="space-between">
                            <Box flex={1} mr={1}>
                              <Typography 
                                variant="body2" 
                                sx={{ 
                                  wordBreak: 'break-word',
                                  display: '-webkit-box',
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden'
                                }}
                              >
                                {file.split("/").pop()}
                              </Typography>
                            </Box>
                            <Stack direction="row" spacing={1}>
                              <Tooltip title="View File">
                                <IconButton 
                                  onClick={() => handleViewFile(file)}
                                  size="small"
                                  color="primary"
                                  sx={{
                                    '&:hover': {
                                      backgroundColor: 'primary.light',
                                      color: 'white'
                                    }
                                  }}
                                >
                                  <VisibilityIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Download File">
                                <IconButton 
                                  onClick={() => handleDownload(file)}
                                  size="small"
                                  color="secondary"
                                  sx={{
                                    '&:hover': {
                                      backgroundColor: 'secondary.light',
                                      color: 'white'
                                    }
                                  }}
                                >
                                  <DownloadIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              ) : (
                <Alert severity="info">No documents uploaded yet.</Alert>
              )}
            </Box>
          )}
        </Box>
      </Paper>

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
            disabled={fileLoading}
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
    </Container>
  );
}
