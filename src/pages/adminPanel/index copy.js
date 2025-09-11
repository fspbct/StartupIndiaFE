// "use client";
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Table,
//   TableHead,
//   TableRow,
//   TableCell,
//   TableBody,
//   TableContainer,
//   Paper,
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Card,
//   CardContent,
//   IconButton,
//   TextField,
//   Button,
//   Divider,
//   Pagination,
//   Snackbar,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   CircularProgress,
//   Chip,

// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
// import VisibilityIcon from "@mui/icons-material/Visibility";
// import DownloadIcon from "@mui/icons-material/Download";
// import CloseIcon from "@mui/icons-material/Close";
// import AttachFileIcon from "@mui/icons-material/AttachFile";
// import VerifiedIcon from "@mui/icons-material/Verified";
// import ReceiptIcon from "@mui/icons-material/Receipt";
// import ImageIcon from "@mui/icons-material/Image";
// import SlideshowIcon from "@mui/icons-material/Slideshow";
// import GavelIcon from "@mui/icons-material/Gavel";
// import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
// import ScienceIcon from "@mui/icons-material/Science";
// import BusinessIcon from "@mui/icons-material/Business";

// import axios from "axios";
// import { API } from "../../api";
// import { useRouter } from "next/router";
// import { useAuth } from "../../context/AuthContext"; // adjust path if needed
// import { generateStartupPDF } from "../../components/generateStartupPDF";

// import logo from "../../components/logoBase64"; // base64 image export
// import * as XLSX from 'xlsx';


// const generateStartupExcel = (startup) => {
//   // Flatten startup data into different sheets
  
//   // 1. General Information Sheet
//   const generalInfo = [
//     ['Field', 'Value'],
//     // ['ID', startup._id],
//     // ['User ID', startup.userId],
//     ['Status', startup.status],
//     ['Startup Name', startup.startupName],
//     ['Incorporation Number', startup.incorporationOrRegistrationNumber],
//     ['Incorporation Date', startup.incorporationOrRegistrationDate],
//     ['DIPP Recognition Number', startup.dippRecognitionNumber],
//     ['GST Number', startup.gstNumber],
//     ['Email', startup.email],
//     ['Contact Number', startup.contactNumber],
//     ['Address', startup.address],
//     ['Pincode', startup.pincode],
//     ['State', startup.state],
//     ['District', startup.district],
//     ['Company PAN', startup.companyPan],
//     ['Website URL', startup.websiteUrl],
//     ['Product Description', startup.productOrServiceDescription],
//     ['Product Demo Video', startup.productDemoVideoUrl],
//     ['Scalability Details', startup.scalabilityDetails],
//     ['Revenue Model', startup.revenueModel],
//     ['Innovativeness Details', startup.innovativenessDetails],
//     ['Social Impact', startup.socialImpact],
//     ['Award Domain', startup.awardDomain],
//     ['Technology Readiness Level', startup.technologyReadinessLevel],
//     ['Trade Registrations', startup.tradeRegistrations],
//     ['Other Info', startup.otherInfo],
//     ['Award Title', startup.awardTitle],
//     ['Created At', startup.createdAt],
//     ['Updated At', startup.updatedAt]
//   ];

//   // 2. Financial Data Sheet
//   const financials = startup.businessDetails?.financials || {};
//   const financialData = [
//     ['Metric', '2022-2023', '2023-2024', '2024-2025'],
//     ['Volume of Sale', financials.volumeOfSale?.['2022_2023'], financials.volumeOfSale?.['2023_2024'], financials.volumeOfSale?.['2024_2025']],
//     ['Net Revenue', financials.netRevenue?.['2022_2023'], financials.netRevenue?.['2023_2024'], financials.netRevenue?.['2024_2025']],
//     ['Net Profit', financials.netProfit?.['2022_2023'], financials.netProfit?.['2023_2024'], financials.netProfit?.['2024_2025']],
//     ['Turnover', financials.turnover?.['2022_2023'], financials.turnover?.['2023_2024'], financials.turnover?.['2024_2025']],
//     ['Active Users', financials.activeUsers?.['2022_2023'], financials.activeUsers?.['2023_2024'], financials.activeUsers?.['2024_2025']],
//     ['Employee Hired', financials.employeesHired?.['2022_2023'], financials.employeesHired?.['2023_2024'], financials.employeesHired?.['2024_2025']],

//   ];

//   // 3. Founders Sheet
//   const foundersData = [['Name', 'Gender', 'Email', 'Contact Number', 'Residential Address']];
//   startup.founders?.forEach(founder => {
//     foundersData.push([
//       founder.name,
//       founder.gender,
//       founder.email,
//       founder.contactNumber,
//       founder.residentialAddress,
//       founder.panNumber
//     ]);
//   });

//   // 4. Documents Sheet
//   const documentsData = [['Document Type', 'File Names']];
//   // documentsData.push(['Financial Documents', startup.businessDetails?.financialDocuments?.join(', ') || '']);

//   documentsData.push([
//   'Financial Documents',
//   startup.businessDetails?.financialDocuments?.length
//     ? startup.businessDetails.financialDocuments.join(', ')
//     : ''
// ]);

//   documentsData.push(['DIPP Recognition Files', startup.dippRecognitionNumberFile?.join(', ') || '']);
//   documentsData.push(['GST Files', startup.gstNumberFile?.join(', ') || '']);
//   documentsData.push(['Product Images', startup.productImages?.join(', ') || '']);
//   documentsData.push(['Pitch Deck Documents', startup.pitchDeckDocuments?.join(', ') || '']);
//   documentsData.push(['Patent Documents', startup.patentDocuments?.join(', ') || '']);
//   documentsData.push(['Funding Documents', startup.fundingDocuments?.join(', ') || '']);
//   documentsData.push(['TRL Documents', startup.trlDocuments?.join(', ') || '']);
//   documentsData.push(['Trade Registration Documents', startup.tradeRegistrationDocuments?.join(', ') || '']);

//   // Create workbook and worksheets
//   const wb = XLSX.utils.book_new();
  
//   const ws1 = XLSX.utils.aoa_to_sheet(generalInfo);
//   const ws2 = XLSX.utils.aoa_to_sheet(financialData);
//   const ws3 = XLSX.utils.aoa_to_sheet(foundersData);
//   const ws4 = XLSX.utils.aoa_to_sheet(documentsData);

//   XLSX.utils.book_append_sheet(wb, ws1, "General Info");
//   XLSX.utils.book_append_sheet(wb, ws2, "Financials");
//   XLSX.utils.book_append_sheet(wb, ws3, "Founders");
//   XLSX.utils.book_append_sheet(wb, ws4, "Documents");

//   // Generate Excel file and download
//   const fileName = `${startup.startupName || 'startup'}_details_${new Date().toISOString().split('T')[0]}.xlsx`;
//   XLSX.writeFile(wb, fileName);
// };
// const AdminStartupDetails = () => {
//   const admin = useAuth();
//   const { setRole } = useAuth();
//   const { setToken } = useAuth();
//   const { setRefreshToken } = useAuth();
//   const [startups, setStartups] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [expandedRowId, setExpandedRowId] = useState(null);
//   const [page, setPage] = useState(1);
//   const rowsPerPage = 3;
//   const { role, isAuthLoading } = useAuth();
//   const router = useRouter();
//   const [snackbar, setSnackbar] = useState({
//     open: false,
//     message: "",
//     severity: "success",
//   });
//   const [showNoPermission, setShowNoPermission] = useState(false);

//   useEffect(() => {
//     if (isAuthLoading) return; // Wait until auth load is done

//     if (!role) return; // No role means no API call
//     if (role !== "admin") {
//       // Wrong role → redirect
//       router.push("/");
//       return;
//     }

//     const fetchData = async () => {
//       try {
//         const res = await axios.get(`${API}/startups`, {
//           headers: { Authorization: `Bearer ${admin.accessToken}` },
//         });

//         if (!res.data.error) {
//           setStartups(res.data.data);
//         }
//       } catch (err) {
//         const errorMsg = err.response?.data?.message || err.message || "Error";

//         if (err.response?.status === 401) {
//           const errorMsgLower = (
//             err.response?.data?.message || ""
//           ).toLowerCase();

//           if (errorMsgLower.includes("expired")) {
//             // 🔄 Try to refresh token
//             try {
//               const refreshTokenFromStorage =
//                 admin?.refreshToken || localStorage.getItem("refreshToken");
//               if (!refreshTokenFromStorage) {
//                 throw new Error("No refresh token found");
//               }

//               const refreshRes = await axios.post(
//                 `${API}/api/admin/refresh-token`,
//                 {
//                   refreshToken: refreshTokenFromStorage,
//                 }
//               );

//               const newAccessToken = refreshRes.data.accessToken;
//               if (!newAccessToken)
//                 throw new Error("No access token returned from refresh");

//               const updatedAdmin = { ...admin, accessToken: newAccessToken };
//               localStorage.setItem("admin", JSON.stringify(updatedAdmin));
//               localStorage.setItem("accessToken", newAccessToken);
//               localStorage.setItem("refreshToken", refreshTokenFromStorage);
//               localStorage.setItem("userRole", admin?.role);

//               setRole(admin?.role);
//               setToken(newAccessToken);
//               setRefreshToken(refreshTokenFromStorage);

//               const retryRes = await axios.get(`${API}/startups`, {
//                 headers: { Authorization: `Bearer ${newAccessToken}` },
//               });

//               if (!retryRes.data.error) {
//                 setStartups(retryRes.data.data);
//               }
//             } catch (refreshErr) {
//               console.error("Refresh token failed:", refreshErr.message);
//               forceLogout(errorMsg);
//             }
//           } else if (
//             errorMsgLower.includes("invalid token") ||
//             errorMsgLower.includes("jwt malformed")
//           ) {
//             // ❌ Only force logout if it’s actually invalid
//             forceLogout(errorMsg);
//           } else {
//             // Unexpected case → show error but don’t logout
//             setSnackbar({ open: true, message: errorMsg, severity: "error" });
//           }
//         } else {
//           // Non-401 errors
//           setSnackbar({ open: true, message: errorMsg, severity: "error" });
//         }

//         // Helper
//         function forceLogout(msg) {
//           console.log("message:", msg);
//           localStorage.removeItem("admin");
//           localStorage.removeItem("accessToken");
//           localStorage.removeItem("refreshToken");
//           localStorage.removeItem("userRole");
//           setSnackbar({ open: true, message: msg, severity: "error" });
//           router.push("/login");
//         }
//       }
//     };

//     fetchData();
//   }, [role, admin?.accessToken]);

//   // Loading state while waiting for role
//   useEffect(() => {
//     let timer;
//     if (!isAuthLoading && !role) {
//       timer = setTimeout(() => setShowNoPermission(true), 1500);
//     } else {
//       setShowNoPermission(false);
//     }
//     return () => clearTimeout(timer);
//   }, [role, isAuthLoading]);

//   if (isAuthLoading) {
//     return (
//       <Box sx={{ textAlign: "center", mt: 10 }}>
//         <Typography variant="h6">Checking permissions...</Typography>
//       </Box>
//     );
//   }

//   if (!role) {
//     return (
//       <Box sx={{ textAlign: "center", mt: 10 }}>
//         {showNoPermission ? (
//           <Box sx={{ textAlign: "center", mt: 10 }}>
//             <Typography variant="h5" color="error" gutterBottom>
//               🚫 You are not authorized to access this page
//             </Typography>
//             <Typography variant="body1">
//               Please <strong>login</strong> with an admin account to continue.
//             </Typography>
//           </Box>
//         ) : (
//           <Typography variant="h6">Checking permissions...</Typography>
//         )}
//       </Box>
//     );
//   }

//   const handleExpandClick = (id) => {
//     setExpandedRowId(expandedRowId === id ? null : id);
//   };

//   const filteredStartups = startups?.filter((s) =>
//     s.startupName.toLowerCase().includes(searchText.toLowerCase())
//   );

//   const paginatedStartups = filteredStartups?.slice(
//     (page - 1) * rowsPerPage,
//     page * rowsPerPage
//   );

//   return (
//     <Box p={4}>
//       <Snackbar
//         open={snackbar.open}
//         onClose={() => setSnackbar({ ...snackbar, open: false })}
//         autoHideDuration={2000}
//         message={snackbar.message}
//         anchorOrigin={{ vertical: "top", horizontal: "center" }}
//         ContentProps={{
//           sx: {
//             background: snackbar.severity === "error" ? "#d32f2f" : "#43a047",
//             color: "#fff",
//           },
//         }}
//       />
//       <Typography variant="h4" gutterBottom>
//         All Startup Submissions
//       </Typography>
//       <Divider sx={{ mb: 3 }} />

//       <Box
//         display="flex"
//         justifyContent="space-between"
//         alignItems="center"
//         mb={2}
//       >
//         <TextField
//           label="Search by Startup Name"
//           variant="outlined"
//           size="small"
//           value={searchText}
//           onChange={(e) => {
//             setSearchText(e.target.value);
//             setPage(1);
//           }}
//         />
//       </Box>

//       <TableContainer component={Paper}>
//         <Table>
//           <TableHead>
//             <TableRow sx={{ backgroundColor: "primary.main", boxShadow: 1 }}>
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 #
//               </TableCell>
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Startup Name
//               </TableCell>
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Email
//               </TableCell>
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Contact
//               </TableCell>
              
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Details
//               </TableCell>
//               <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Download PDF
//               </TableCell>
//                <TableCell
//                 sx={{
//                   color: "white",
//                   fontWeight: "bold",
//                   borderTopLeftRadius: 4,
//                 }}
//               >
//                 Download Excell Sheet
//               </TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             {paginatedStartups?.map((startup, index) => (
//               <TableRow
//                 key={index}
//                 sx={{
//                   backgroundColor: index % 2 === 0 ? "#fafafa" : "white", // alternating colors
//                   "&:hover": {
//                     backgroundColor: "#f0f4ff", // subtle hover
//                   },
//                   transition: "background-color 0.2s ease",
//                 }}
//               >
//                 <TableCell sx={{ py: 1.5 }}>
//                   {(page - 1) * rowsPerPage + index + 1}
//                 </TableCell>
//                 <TableCell sx={{ py: 1.5 }}>{startup.startupName}</TableCell>
//                 <TableCell sx={{ py: 1.5 }}>{startup.email}</TableCell>
//                 <TableCell sx={{ py: 1.5 }}>{startup.contactNumber}</TableCell>
               
//                 <TableCell sx={{ py: 1.5 }}>
//                   <Button
//                     variant="outlined"
//                     size="small"
//                     onClick={() => handleExpandClick(index)}
//                   >
//                     View
//                   </Button>
//                 </TableCell>
//                 {/* Add Download Report button here */}
//                 <TableCell>
//                   <Button
//                     variant="outlined"
//                     size="small"
//                     onClick={() => generateStartupPDF(startup, logo)}
//                   >
//                     Download
//                   </Button>
//                 </TableCell>

//                 <TableCell>
//   <Button
//     variant="outlined"
//     size="small"
//     onClick={() => generateStartupExcel(startup)}
//   >
//     Download Excel
//   </Button>
// </TableCell>
//               </TableRow>
//             ))}
//           </TableBody>
//         </Table>
//       </TableContainer>

//       <Box mt={2} display="flex" justifyContent="center">
//         <Pagination
//           count={Math.ceil(filteredStartups?.length / rowsPerPage)}
//           page={page}
//           onChange={(e, value) => setPage(value)}
//           color="primary"
//         />
//       </Box>

//       {/* Expandable rows below */}
//       {paginatedStartups?.map((startup, index) => {
//         const globalIndex = (page - 1) * rowsPerPage + index;
//         return (
//           <Accordion
//             key={globalIndex}
//             expanded={expandedRowId === index}
//             onChange={() => handleExpandClick(index)}
//             sx={{ mt: 2 }}
//           >
//             <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//               <Typography fontWeight="bold">
//                 #{globalIndex + 1}: {startup.startupName}
//               </Typography>
//             </AccordionSummary>
//             <AccordionDetails>
//               <GridDisplay startup={startup} />
//             </AccordionDetails>
//           </Accordion>
//         );
//       })}
//     </Box>
//   );
// };

// const GridDisplay = ({ startup }) => {
//   const { businessDetails, founders = [] } = startup;
//   const viewableFiles = [
//     ...(startup.attachments || []),
//     ...(startup.dippRecognitionNumberFile || []),
//     ...(startup.gstNumberFile || []),
//     ...(startup.productImages || []),
//     ...(startup.pitchDeckDocuments || []),
//     ...(startup.patentDocuments || []),
//     ...(startup.fundingDocuments || []),
//     ...(startup.trlDocuments || []),
//     ...(startup.tradeRegistrationDocuments || []),
//   ];
// // Function to categorize documents
// const categorizeDocuments = (startup) => {
//   const categories = [
//     {
//       title: "General Attachments",
//       files: startup.attachments || [],
//       icon: <AttachFileIcon />
//     },
//     {
//       title: "DIPP Recognition Documents",
//       files: startup.dippRecognitionNumberFile || [],
//       icon: <VerifiedIcon />
//     },
//     {
//       title: "GST Documents",
//       files: startup.gstNumberFile || [],
//       icon: <ReceiptIcon />
//     },
//     {
//       title: "Product Images",
//       files: startup.productImages || [],
//       icon: <ImageIcon />
//     },
//     {
//       title: "Pitch Deck Documents",
//       files: startup.pitchDeckDocuments || [],
//       icon: <SlideshowIcon />
//     },
//     {
//       title: "Financial Documents",
//       files: startup.businessDetails?.financialDocuments || [],
//       icon: <GavelIcon />
//     },
   
    
//   ];

//   // Filter out categories with no files
//   return categories.filter(category => category.files.length > 0);
// };

//   const [open, setOpen] = useState(false);
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [fileBlob, setFileBlob] = useState(null);
//   const [fileUrl, setFileUrl] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const admin = useAuth();
//   const { role } = useAuth();
//   const router = useRouter();
//   const { setRole } = useAuth();
//   const { setToken } = useAuth();
//   const { setRefreshToken } = useAuth();
//   const fetchFileAsBlob = async (fileName) => {
//     try {
//       const response = await fetch(`${API}/startups/getFile/${fileName}`, {
//         method: "GET",
//         headers: { Authorization: `Bearer ${admin?.accessToken}` },
//       });

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`);
//       }

//       const blob = await response.blob();
//       return blob;
//     } catch (error) {
//       console.error("Error fetching file:", error);
//       throw error;
//     }
//   };

//   const handleViewFile = async (fileName) => {
//     setLoading(true);
//     setError("");
//     setSelectedFile(fileName);
//     setOpen(true);

//     try {
//       const blob = await fetchFileAsBlob(fileName);
//       setFileBlob(blob);

//       // Create object URL for viewing
//       const url = URL.createObjectURL(blob);
//       setFileUrl(url);
//     } catch (err) {
//       setError("Failed to load file. Please try again.");
//       console.error("Error loading file:", err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleClose = () => {
//     // Clean up object URL to prevent memory leaks
//     if (fileUrl) {
//       URL.revokeObjectURL(fileUrl);
//     }

//     setOpen(false);
//     setSelectedFile(null);
//     setFileBlob(null);
//     setFileUrl("");
//     setError("");
//   };

//   const handleDownload = async (fileName) => {
//     try {
//       const blob = await fetchFileAsBlob(fileName);

//       // Create download link
//       const url = URL.createObjectURL(blob);
//       const link = document.createElement("a");
//       link.href = url;
//       link.download = fileName;
//       document.body.appendChild(link);
//       link.click();

//       // Cleanup
//       document.body.removeChild(link);
//       URL.revokeObjectURL(url);
//     } catch (error) {
//       console.error("Download failed:", error);
//       alert("Download failed. Please try again.");
//     }
//   };

//   const getFileExtension = (fileName) => {
//     return fileName.split(".").pop().toLowerCase();
//   };

//   const renderFileContent = () => {
//     if (loading) {
//       return (
//         <Box
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//           minHeight="400px"
//         >
//           <CircularProgress />
//           <Typography variant="body2" sx={{ ml: 2 }}>
//             Loading file...
//           </Typography>
//         </Box>
//       );
//     }

//     if (error) {
//       return (
//         <Box
//           display="flex"
//           flexDirection="column"
//           justifyContent="center"
//           alignItems="center"
//           minHeight="400px"
//         >
//           <Typography color="error" variant="h6">
//             {error}
//           </Typography>
//           <Button
//             variant="contained"
//             onClick={() => handleViewFile(selectedFile)}
//             sx={{ mt: 2 }}
//           >
//             Retry
//           </Button>
//         </Box>
//       );
//     }

//     if (!fileUrl) {
//       return (
//         <Box
//           display="flex"
//           justifyContent="center"
//           alignItems="center"
//           minHeight="400px"
//         >
//           <Typography>No file loaded</Typography>
//         </Box>
//       );
//     }

//     const fileExtension = getFileExtension(selectedFile);

//     // Handle different file types
//     switch (fileExtension) {
//       case "pdf":
//         return (
//           <iframe
//             src={fileUrl}
//             width="100%"
//             height="600px"
//             style={{ border: "none" }}
//             title={selectedFile}
//           />
//         );

//       case "jpg":
//       case "jpeg":
//       case "png":
//       case "gif":
//       case "bmp":
//       case "webp":
//         return (
//           <Box display="flex" justifyContent="center" alignItems="center" p={2}>
//             <img
//               src={fileUrl}
//               alt={selectedFile}
//               style={{
//                 maxWidth: "100%",
//                 maxHeight: "600px",
//                 objectFit: "contain",
//                 border: "1px solid #e0e0e0",
//                 borderRadius: "4px",
//               }}
//               loading="lazy"
//             />
//           </Box>
//         );

//       case "txt":
//       case "json":
//       case "xml":
//       case "csv":
//         return (
//           <iframe
//             src={fileUrl}
//             width="100%"
//             height="600px"
//             style={{ border: "1px solid #ccc" }}
//             title={selectedFile}
//           />
//         );

//       case "mp4":
//       case "avi":
//       case "mov":
//       case "wmv":
//         return (
//           <Box display="flex" justifyContent="center" p={2}>
//             <video
//               controls
//               style={{
//                 maxWidth: "100%",
//                 maxHeight: "600px",
//                 border: "1px solid #e0e0e0",
//                 borderRadius: "4px",
//               }}
//             >
//               <source src={fileUrl} type={`video/${fileExtension}`} />
//               Your browser does not support the video tag.
//             </video>
//           </Box>
//         );

//       case "mp3":
//       case "wav":
//       case "ogg":
//         return (
//           <Box
//             display="flex"
//             justifyContent="center"
//             alignItems="center"
//             minHeight="400px"
//           >
//             <audio controls style={{ width: "100%", maxWidth: "500px" }}>
//               <source src={fileUrl} type={`audio/${fileExtension}`} />
//               Your browser does not support the audio tag.
//             </audio>
//           </Box>
//         );

//       default:
//         return (
//           <Box
//             display="flex"
//             flexDirection="column"
//             alignItems="center"
//             minHeight="400px"
//             justifyContent="center"
//           >
//             <Typography variant="h6" gutterBottom>
//               Preview not available for this file type
//             </Typography>
//             <Typography variant="body2" color="textSecondary" gutterBottom>
//               File: {selectedFile}
//             </Typography>
//             <Typography variant="body2" color="textSecondary" gutterBottom>
//               Size:{" "}
//               {fileBlob
//                 ? `${(fileBlob.size / 1024 / 1024).toFixed(2)} MB`
//                 : "Unknown"}
//             </Typography>
//             <Button
//               variant="contained"
//               onClick={() => handleDownload(selectedFile)}
//               sx={{ mt: 2 }}
//               startIcon={<DownloadIcon />}
//             >
//               Download to View
//             </Button>
//           </Box>
//         );
//     }
//   };

//   return (
//     <Box>
//       <Card sx={{ mb: 2 }}>
//         <CardContent>
//           <Typography variant="h6">General Info</Typography>
//           <Typography>Name: {startup.startupName}</Typography>
//           <Typography>Email: {startup.email}</Typography>
//           <Typography>Contact: {startup.contactNumber}</Typography>
//           <Typography>Website: {startup.websiteUrl}</Typography>
//           <Typography>
//             Address: {startup.address}, {startup.district}, {startup.state} -{" "}
//             {startup.pincode}
//           </Typography>
//         </CardContent>
//       </Card>

//       <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>Founders</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           {founders.length > 0 ? (
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>
//                     <strong>Name</strong>
//                   </TableCell>
//                   <TableCell>
//                     <strong>Email</strong>
//                   </TableCell>
//                   <TableCell>
//                     <strong>Contact</strong>
//                   </TableCell>
                  
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {founders.map((f, i) => (
//                   <TableRow key={i}>
//                     <TableCell>{f.name}</TableCell>
//                     <TableCell>{f.email}</TableCell>
//                     <TableCell>{f.contactNumber}</TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           ) : (
//             <Typography>No founders data available.</Typography>
//           )}
//         </AccordionDetails>
//       </Accordion>

//       <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>Financials</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           {businessDetails?.financials && (
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>
//                     <strong>Category</strong>
//                   </TableCell>
//                   <TableCell align="right">2022–2023</TableCell>
//                   <TableCell align="right">2023–2024</TableCell>
//                   <TableCell align="right">2024–2025</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {Object.entries(businessDetails.financials).map(
//                   ([key, val], i) => (
//                     <TableRow key={i}>
//                       <TableCell>{key}</TableCell>
//                       <TableCell align="right">{val["2022_2023"]}</TableCell>
//                       <TableCell align="right">{val["2023_2024"]}</TableCell>
//                       <TableCell align="right">{val["2024_2025"]}</TableCell>
//                     </TableRow>
//                   )
//                 )}
//               </TableBody>
//             </Table>
//           )}

//           <Box mt={2}>
//             <Typography fontWeight="bold">
//               Customer Lifetime Value: {businessDetails?.customerLifetimeValue}
//             </Typography>
//           </Box>
//         </AccordionDetails>
//       </Accordion>

//       {/* <Accordion>
//         <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//           <Typography>Documents</Typography>
//         </AccordionSummary>
//         <AccordionDetails>
//           {viewableFiles.length > 0 ? (
//             <Table>
//               <TableHead>
//                 <TableRow>
//                   <TableCell>
//                     <strong>File Name</strong>
//                   </TableCell>
//                   <TableCell align="center">
//                     <strong>Preview</strong>
//                   </TableCell>
//                   <TableCell align="center">
//                     <strong>Download</strong>
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
              

//               <TableBody>
//                 {viewableFiles.map((file, i) => (
//                   <TableRow key={i}>
//                     <TableCell>{file}</TableCell>
//                     <TableCell align="center">
//                       <IconButton
//                         onClick={() => handleViewFile(file)}
//                         color="primary"
//                         title="View file"
//                       >
//                         <VisibilityIcon />
//                       </IconButton>
//                     </TableCell>
//                     <TableCell align="center">
//                       <IconButton
//                         onClick={() => handleDownload(file)}
//                         color="secondary"
//                         title="Download file"
//                       >
//                         <DownloadIcon />
//                       </IconButton>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           ) : (
//             <Typography>No documents uploaded.</Typography>
//           )}
//         </AccordionDetails>
//       </Accordion> */}

// <Accordion>
//   <AccordionSummary expandIcon={<ExpandMoreIcon />}>
//     <Typography>Documents</Typography>
//   </AccordionSummary>
//   <AccordionDetails>
//     {(() => {
//       const categorizedDocs = categorizeDocuments(startup);
      
//       if (categorizedDocs.length === 0) {
//         return <Typography>No documents uploaded.</Typography>;
//       }

//       return (
//         <Box>
//           {categorizedDocs.map((category, categoryIndex) => (
//             <Box key={categoryIndex} sx={{ mb: 3 }}>
//               {/* Category Header */}
//               <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
//                 {category.icon}
//                 <Typography variant="h6" sx={{ ml: 1, mr: 2 }}>
//                   {category.title}
//                 </Typography>
//                 <Chip 
//                   label={`${category.files.length} file${category.files.length > 1 ? 's' : ''}`}
//                   size="small"
//                   color="primary"
//                   variant="outlined"
//                 />
//               </Box>

//               {/* Files Table */}
//               <Table size="small" sx={{ mb: 2 }}>
//                 <TableHead>
//                   <TableRow>
//                     <TableCell><strong>File Name</strong></TableCell>
//                     <TableCell align="center"><strong>Preview</strong></TableCell>
//                     <TableCell align="center"><strong>Download</strong></TableCell>
//                   </TableRow>
//                 </TableHead>
//                 <TableBody>
//                   {category.files.map((file, fileIndex) => (
//                     <TableRow key={fileIndex}>
//                       <TableCell>{file}</TableCell>
//                       <TableCell align="center">
//                         <IconButton
//                           onClick={() => handleViewFile(file)}
//                           color="primary"
//                           title="View file"
//                           size="small"
//                         >
//                           <VisibilityIcon />
//                         </IconButton>
//                       </TableCell>
//                       <TableCell align="center">
//                         <IconButton
//                           onClick={() => handleDownload(file)}
//                           color="secondary"
//                           title="Download file"
//                           size="small"
//                         >
//                           <DownloadIcon />
//                         </IconButton>
//                       </TableCell>
//                     </TableRow>
//                   ))}
//                 </TableBody>
//               </Table>

//               {/* Divider between categories (except for the last one) */}
//               {categoryIndex < categorizedDocs.length - 1 && <Divider />}
//             </Box>
//           ))}
//         </Box>
//       );
//     })()}
//   </AccordionDetails>
// </Accordion>

//       {/* File Viewer Dialog */}
//       <Dialog
//         open={open}
//         onClose={handleClose}
//         maxWidth="lg"
//         fullWidth
//         PaperProps={{
//           sx: {
//             minHeight: "80vh",
//             maxHeight: "90vh",
//           },
//         }}
//       >
//         <DialogTitle
//           sx={{
//             display: "flex",
//             justifyContent: "space-between",
//             alignItems: "center",
//             backgroundColor: "#f5f5f5",
//             borderBottom: "1px solid #e0e0e0",
//           }}
//         >
//           <Typography variant="h6" component="div">
//             {selectedFile}
//             {fileBlob && (
//               <Typography
//                 variant="caption"
//                 display="block"
//                 color="textSecondary"
//               >
//                 Size: {(fileBlob.size / 1024 / 1024).toFixed(2)} MB
//               </Typography>
//             )}
//           </Typography>
//           <IconButton
//             onClick={handleClose}
//             sx={{
//               color: "grey.500",
//               "&:hover": {
//                 backgroundColor: "grey.100",
//               },
//             }}
//           >
//             <CloseIcon />
//           </IconButton>
//         </DialogTitle>

//         <DialogContent
//           sx={{
//             padding: 0,
//             backgroundColor: "#fafafa",
//           }}
//         >
//           {renderFileContent()}
//         </DialogContent>

//         <DialogActions
//           sx={{
//             backgroundColor: "#f5f5f5",
//             borderTop: "1px solid #e0e0e0",
//             padding: 2,
//           }}
//         >
//           <Button
//             onClick={() => handleDownload(selectedFile)}
//             variant="contained"
//             startIcon={<DownloadIcon />}
//             disabled={loading}
//             sx={{
//               backgroundColor: "#1976d2",
//               "&:hover": {
//                 backgroundColor: "#1565c0",
//               },
//             }}
//           >
//             Download
//           </Button>
//           <Button onClick={handleClose} variant="outlined" color="secondary">
//             Close
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// };

// export default AdminStartupDetails;

////////////////=================new

import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  CircularProgress,
  Button,
  Divider,
} from "@mui/material";
import * as XLSX from "xlsx";
import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  Chip,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import VerifiedIcon from "@mui/icons-material/Verified";
import ReceiptIcon from "@mui/icons-material/Receipt";
import ImageIcon from "@mui/icons-material/Image";
import SlideshowIcon from "@mui/icons-material/Slideshow";
import GavelIcon from "@mui/icons-material/Gavel";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";

const API = process.env.NEXT_PUBLIC_API_URL;

/* ---------------------- Excel Generator ---------------------- */
const generateStartupExcel = (startup) => {
  const rows = [];

  const addSection = (title, data) => {
    rows.push([title]);
    Object.entries(data).forEach(([key, value]) => {
      // Handle nested objects
      if (typeof value === "object" && value !== null && !Array.isArray(value)) {
        rows.push([key]);
        Object.entries(value).forEach(([subKey, subVal]) => {
          rows.push([`${key}.${subKey}`, subVal ?? ""]);
        });
      } else if (Array.isArray(value)) {
        // Handle arrays of files
        const fileNames = value
          .map((f) => f.fileOriginalName || f.fileName || "")
          .join(", ");
        rows.push([key, fileNames]);
      } else {
        rows.push([key, value ?? ""]);
      }
    });
    rows.push([]);
  };

  rows.push(["Startup Details Export"]);
  rows.push([`Startup ID: ${startup._id}`]);
  rows.push([`Name: ${startup.name}`]);
  rows.push([`Created At: ${new Date(startup.createdAt).toLocaleString()}`]);
  rows.push([]);

  if (startup.businessDetails) addSection("Business Details", startup.businessDetails);
  if (startup.financials) addSection("Financials", startup.financials);

  const worksheet = XLSX.utils.aoa_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "StartupDetails");

  XLSX.writeFile(workbook, `Startup_${startup._id}.xlsx`);
};

/* ---------------------- GridDisplay ---------------------- */
const GridDisplay = ({ startup }) => {
  const [openViewer, setOpenViewer] = useState(false);
  const [viewerFile, setViewerFile] = useState(null);

  // Fetch file as blob
  const fetchFileAsBlob = async (fileName) => {
    const response = await fetch(
      `${API}/startups/${startup._id}/files/${fileName}`
    );
    if (!response.ok) throw new Error("Failed to fetch file");
    return await response.blob();
  };

  // View file
  const handleViewFile = async (file) => {
    try {
      const blob = await fetchFileAsBlob(file.fileName);
      const url = URL.createObjectURL(blob);

      setViewerFile({
        url,
        type: file.fileType,
        name: file.fileOriginalName || file.fileName,
      });
      setOpenViewer(true);
    } catch (error) {
      console.error("View failed:", error);
    }
  };

  // Download file
  const handleDownload = async (file) => {
    try {
      const blob = await fetchFileAsBlob(file.fileName);
      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = url;
      link.download = file.fileOriginalName || file.fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  // Categorize documents
  const categorizeDocuments = (startup) => {
    const categories = [
      { title: "General Attachments", files: startup.attachments || [], icon: <AttachFileIcon /> },
      { title: "DIPP Recognition Documents", files: startup.dippRecognitionNumberFile || [], icon: <VerifiedIcon /> },
      { title: "GST Documents", files: startup.gstNumberFile || [], icon: <ReceiptIcon /> },
      { title: "Product Images", files: startup.productImages || [], icon: <ImageIcon /> },
      { title: "Pitch Deck Documents", files: startup.pitchDeckDocuments || [], icon: <SlideshowIcon /> },
      { title: "Financial Documents", files: startup.businessDetails?.financialDocuments || [], icon: <GavelIcon /> },
    ];

    return categories.filter((c) => c.files && c.files.length > 0);
  };

  const categories = categorizeDocuments(startup);

  return (
    <>
      <Grid container spacing={2}>
        {categories.map((category, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card>
              <CardHeader
                title={category.title}
                avatar={category.icon}
                sx={{ backgroundColor: "#f5f5f5" }}
              />
              <CardContent>
                {category.files.map((file, fIdx) => (
                  <div
                    key={fIdx}
                    style={{ display: "flex", alignItems: "center", marginBottom: "8px" }}
                  >
                    <Chip
                      icon={category.icon}
                      label={file.fileOriginalName || file.fileName}
                      sx={{ flexGrow: 1, marginRight: 1 }}
                    />
                    <Tooltip title="View File">
                      <IconButton onClick={() => handleViewFile(file)} color="primary" size="small">
                        <VisibilityIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Download File">
                      <IconButton onClick={() => handleDownload(file)} color="secondary" size="small">
                        <DownloadIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* File Viewer Dialog */}
      <Dialog open={openViewer} onClose={() => setOpenViewer(false)} maxWidth="md" fullWidth>
        <DialogTitle>{viewerFile?.name}</DialogTitle>
        <DialogContent dividers>
          {viewerFile?.type?.startsWith("image/") ? (
            <img src={viewerFile.url} alt={viewerFile.name} style={{ width: "100%", height: "auto" }} />
          ) : viewerFile?.type === "application/pdf" ? (
            <iframe
              src={viewerFile.url}
              title={viewerFile.name}
              width="100%"
              height="600px"
              style={{ border: "none" }}
            />
          ) : (
            <Typography>
              Preview not available for this file type. You can download it instead.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => handleDownload(viewerFile)}
            startIcon={<DownloadIcon />}
            color="secondary"
          >
            Download
          </Button>
          <Button onClick={() => setOpenViewer(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

/* ---------------------- Main Component ---------------------- */
const AdminStartupDetails = ({ startupId }) => {
  const [startup, setStartup] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStartup = async () => {
      try {
        const response = await fetch(`${API}/startups/${startupId}`);
        const data = await response.json();
        setStartup(data.data.startup);
      } catch (error) {
        console.error("Error fetching startup:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStartup();
  }, [startupId]);

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <CircularProgress />
      </Box>
    );
  }

  if (!startup) {
    return (
      <Box display="flex" justifyContent="center" mt={4}>
        <Typography variant="h6">Startup not found</Typography>
      </Box>
    );
  }

  return (
    <Container>
      <Box mt={4} mb={2}>
        <Typography variant="h4">{startup.name}</Typography>
        <Typography variant="subtitle1">ID: {startup._id}</Typography>
        <Typography variant="subtitle2">
          Created At: {new Date(startup.createdAt).toLocaleString()}
        </Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      {/* GridDisplay */}
      <GridDisplay startup={startup} />

      <Box mt={4}>
        <Button variant="contained" onClick={() => generateStartupExcel(startup)}>
          Export to Excel
        </Button>
      </Box>
    </Container>
  );
};

export default AdminStartupDetails;
