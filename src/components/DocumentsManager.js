// // import React, { useState } from 'react';
// // import {
// //   Box, Typography, Chip, IconButton, Tooltip, Button, Stack, 
// //   Divider, Card, CardContent, Grid, Alert, Dialog, DialogTitle,
// //   DialogContent, DialogActions, LinearProgress,
// //    CircularProgress,
// //   CloseIcon
// // } from '@mui/material';
// // import {
// //   AttachFile as AttachFileIcon,
// //   Delete as DeleteIcon,
// //   Visibility as VisibilityIcon,
// //   Download as DownloadIcon,
// //   CloudUpload as CloudUploadIcon,
// //   Edit as EditIcon,
// //   Add as AddIcon
// // } from '@mui/icons-material';

// import React, { useState } from 'react';
// import {
//   Box, Typography, Chip, IconButton, Tooltip, Button, Stack, 
//   Divider, Card, CardContent, Grid, Alert, Dialog, DialogTitle,
//   DialogContent, DialogActions, LinearProgress, CircularProgress
// } from '@mui/material';
// import {
//   AttachFile as AttachFileIcon,
//   Delete as DeleteIcon,
//   Visibility as VisibilityIcon,
//   Download as DownloadIcon,
//   CloudUpload as CloudUploadIcon,
//   Edit as EditIcon,
//   Add as AddIcon,
//   Close as CloseIcon
// } from '@mui/icons-material';

// import { API } from '../api';
// import { useRouter } from "next/router";
// import { useAuth } from "../context/AuthContext"; // adjust path if needed


// const DocumentsManager = ({ startup, onDocumentsUpdate }) => {

//   const admin = useAuth();

//   const [selectedFiles, setSelectedFiles] = useState({});
//   const [uploading, setUploading] = useState(false);
//   const [editingCategory, setEditingCategory] = useState(null);

//   const MAX_FILES_PER_CATEGORY = 3;
//   const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
//   const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
//   const ALLOWED_EXTENSIONS = ['.pdf', '.jpeg', '.jpg', '.png'];
// // Add these state variables after your existing state
// const [open, setOpen] = useState(false);
// const [selectedFile, setSelectedFile] = useState(null);
// const [fileBlob, setFileBlob] = useState(null);
// const [fileUrl, setFileUrl] = useState("");
// const [fileLoading, setFileLoading] = useState(false);
// const [error, setError] = useState("");
// const [message, setMessage] = useState(""); // message to be displayed once submitted

//           const vertical = "top";
//          const horizontal = "center";
//            const [done, setDone] = useState(null);
//              const [loading, setLoading] = useState(false);
//   // Get all documents with categories
//   const getAllDocuments = () => {
//     if (!startup) return [];
    
//     const documents = [];
    
//     const addDocuments = (files, category, fieldName) => {
//       if (Array.isArray(files) && files.length > 0) {
//         files.forEach(file => {
//           documents.push({ file, category, fieldName });
//         });
//       }
//     };
   
//     addDocuments(startup.attachments, 'General Attachments', 'attachments');
//     addDocuments(startup.dippRecognitionNumberFile, 'DIPP Recognition', 'dippRecognitionNumberFile');
//     addDocuments(startup.gstNumberFile, 'GST Documents', 'gstNumberFile');
//     addDocuments(startup.productImages, 'Product Images', 'productImages');
//     addDocuments(startup.pitchDeckDocuments, 'Pitch Deck', 'pitchDeckDocuments');
//     addDocuments(startup.patentDocuments, 'Patent Documents', 'patentDocuments');
//     addDocuments(startup.fundingDocuments, 'Funding Documents', 'fundingDocuments');
//     addDocuments(startup.trlDocuments, 'TRL Documents', 'trlDocuments');
//     addDocuments(startup.tradeRegistrationDocuments, 'Trade Registration', 'tradeRegistrationDocuments');
//     addDocuments(startup.businessDetails?.financialDocuments, 'Financial Documents', 'financialDocuments');
    
//     return documents;
//   };


//   const allDocuments = getAllDocuments();
//    console.log("addDocuments:",allDocuments);
//   // Group documents by category
//   const groupedDocuments = allDocuments.reduce((acc, doc) => {
//     if (!acc[doc.category]) {
//       acc[doc.category] = [];
//     }
//     acc[doc.category].push(doc);
//     return acc;
//   }, {});

//   // File validation
//   const validateFiles = (files, category) => {
//     const existingCount = groupedDocuments[category]?.length || 0;
//     const newFilesCount = files.length;
    
//     if (existingCount + newFilesCount > MAX_FILES_PER_CATEGORY) {
//       alert(`Maximum ${MAX_FILES_PER_CATEGORY} files allowed per category. You have ${existingCount} files already.`);
//       return false;
//     }

//     for (const file of files) {
//       if (file.size > MAX_FILE_SIZE) {
//         alert(`${file.name} exceeds the maximum file size of 2MB.`);
//         return false;
//       }
      
//       if (!ALLOWED_TYPES.includes(file.type)) {
//         alert(`${file.name} is not a supported format. Only PDF, JPEG, JPG, PNG are allowed.`);
//         return false;
//       }
//     }
    
//     return true;
//   };

//   // Handle file upload
//   const handleFileUpload = async (e, category, fieldName) => {
//     const files = Array.from(e.target.files);
//     if (!files.length) return;

//     if (!validateFiles(files, category)) {
//       e.target.value = '';
//       return;
//     }

//     try {
//       setUploading(true);
      
//       const formData = new FormData();
//       files.forEach(file => formData.append('files', file));
//       formData.append('category', fieldName);
//       formData.append('startupId', startup._id);

//       const response = await fetch(`${API}/startups/upload-documents`, {
//         method: 'POST',
//         headers: {
//           'Authorization': `Bearer ${admin?.accessToken}`,
//         },
//         body: formData,
//       });

//       const result = await response.json();
      
//       if (result.success) {
//         onDocumentsUpdate(result.data.startup);
//         setMessage(`✅ Files uploaded successfully to ${category}!`);
//         // setOpen(true);
//         setDone(1);
//       } else {
//         throw new Error(result.message || 'Upload failed');
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       setMessage(`❌ Error uploading files: ${error.message}`);
//       setOpen(true);
//       setDone(-1);
//     } finally {
//       setUploading(false);
//       e.target.value = '';
//     }
//   };

//   // Handle file deletion
//   const handleDeleteFile = async (fileToDelete, category) => {
//     if (!window.confirm(`Are you sure you want to delete "${fileToDelete.file.split('/').pop()}"?`)) {
//       return;
//     }

//     try {
//       const response = await fetch(`${API}/startups/${startup._id}/delete-document`, {
//         method: 'DELETE',
//         headers: {
//           'Content-Type': 'application/json',
//           'Authorization': `Bearer ${admin?.accessToken}`,
//         },
//         body: JSON.stringify({
//           filename: fileToDelete.file,
//           fieldName: fileToDelete.fieldName
//         }),
//       });

//       const result = await response.json();
      
//       if (result.success) {
//         onDocumentsUpdate(result.data.startup);
//         setMessage(`✅ File deleted successfully!`);
//         // setOpen(true);
//         setDone(1);
//       } else {
//         throw new Error(result.message || 'Delete failed');
//       }
//     } catch (error) {
//       console.error('Delete error:', error);
//       setMessage(`❌ Error deleting file: ${error.message}`);
//       setOpen(true);
//       setDone(-1);
//     }
//   };

// // **🔹 REPLACE YOUR EXISTING fetchFileAsBlob, handleViewFile, handleClose, handleDownload FUNCTIONS**

// const fetchFileAsBlob = async (fileName) => {
//   try {
//     const response = await fetch(`${API}/startups/getFile/${fileName}`, {
//       method: "GET",
//       headers: { Authorization: `Bearer ${admin?.accessToken}` },
//     });

//     if (!response.ok) {
//       throw new Error(`HTTP error! status: ${response.status}`);
//     }

//     const blob = await response.blob();
//     return blob;
//   } catch (error) {
//     console.error("Error fetching file:", error);
//     throw error;
//   }
// };

// const handleViewFile = async (fileName) => {
//   setFileLoading(true);
//   setError("");
//   setSelectedFile(fileName);
//   setOpen(true);

//   try {
//     const blob = await fetchFileAsBlob(fileName);
//     setFileBlob(blob);

//     const url = URL.createObjectURL(blob);
//     setFileUrl(url);
//   } catch (err) {
//     setError("Failed to load file. Please try again.");
//     console.error("Error loading file:", err);
//   } finally {
//     setFileLoading(false);
//   }
// };

// const handleClose = () => {
//   if (fileUrl) {
//     URL.revokeObjectURL(fileUrl);
//   }

//   setOpen(false);
//   setSelectedFile(null);
//   setFileBlob(null);
//   setFileUrl("");
//   setError("");
// };

// const handleDownload = async (fileName) => {
//   try {
//     const blob = await fetchFileAsBlob(fileName);

//     const url = URL.createObjectURL(blob);
//     const link = document.createElement("a");
//     link.href = url;
//     link.download = fileName.split('/').pop();
//     document.body.appendChild(link);
//     link.click();

//     document.body.removeChild(link);
//     URL.revokeObjectURL(url);
//   } catch (error) {
//     console.error("Download failed:", error);
//     alert("Download failed. Please try again.");
//   }
// };

// const getFileExtension = (fileName) => {
//   return fileName.split(".").pop().toLowerCase();
// };

// const renderFileContent = () => {
//   if (fileLoading) {
//     return (
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         minHeight="400px"
//       >
//         <CircularProgress />
//         <Typography variant="body2" sx={{ ml: 2 }}>
//           Loading file...
//         </Typography>
//       </Box>
//     );
//   }

//   if (error) {
//     return (
//       <Box
//         display="flex"
//         flexDirection="column"
//         justifyContent="center"
//         alignItems="center"
//         minHeight="400px"
//       >
//         <Typography color="error" variant="h6">
//           {error}
//         </Typography>
//         <Button
//           variant="contained"
//           onClick={() => handleViewFile(selectedFile)}
//           sx={{ mt: 2 }}
//         >
//           Retry
//         </Button>
//       </Box>
//     );
//   }

//   if (!fileUrl) {
//     return (
//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         minHeight="400px"
//       >
//         <Typography>No file loaded</Typography>
//       </Box>
//     );
//   }

//   const fileExtension = getFileExtension(selectedFile);

//   switch (fileExtension) {
//     case "pdf":
//       return (
//         <iframe
//           src={fileUrl}
//           width="100%"
//           height="600px"
//           style={{ border: "none" }}
//           title={selectedFile}
//         />
//       );

//     case "jpg":
//     case "jpeg":
//     case "png":
//     case "gif":
//     case "bmp":
//     case "webp":
//       return (
//         <Box display="flex" justifyContent="center" alignItems="center" p={2}>
//           <img
//             src={fileUrl}
//             alt={selectedFile}
//             style={{
//               maxWidth: "100%",
//               maxHeight: "600px",
//               objectFit: "contain",
//               border: "1px solid #e0e0e0",
//               borderRadius: "4px",
//             }}
//             loading="lazy"
//           />
//         </Box>
//       );

//     case "txt":
//     case "json":
//     case "xml":
//     case "csv":
//       return (
//         <iframe
//           src={fileUrl}
//           width="100%"
//           height="600px"
//           style={{ border: "1px solid #ccc" }}
//           title={selectedFile}
//         />
//       );

//     default:
//       return (
//         <Box
//           display="flex"
//           flexDirection="column"
//           alignItems="center"
//           minHeight="400px"
//           justifyContent="center"
//         >
//           <Typography variant="h6" gutterBottom>
//             Preview not available for this file type
//           </Typography>
//           <Typography variant="body2" color="textSecondary" gutterBottom>
//             File: {selectedFile?.split('/').pop()}
//           </Typography>
//           <Typography variant="body2" color="textSecondary" gutterBottom>
//             Size:{" "}
//             {fileBlob
//               ? `${(fileBlob.size / 1024 / 1024).toFixed(2)} MB`
//               : "Unknown"}
//           </Typography>
//           <Button
//             variant="contained"
//             onClick={() => handleDownload(selectedFile)}
//             sx={{ mt: 2 }}
//             startIcon={<DownloadIcon />}
//           >
//             Download to View
//           </Button>
//         </Box>
//       );
//   }
// };

//   return (
//     <Box>
//       <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
//         <AttachFileIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
//         All Documents & Attachments ({allDocuments.length})
//       </Typography>
//       <Divider sx={{ mb: 3 }} />
      
//       {uploading && (
//         <Box sx={{ mb: 2 }}>
//           <LinearProgress />
//           <Typography variant="body2" color="textSecondary" sx={{ mt: 1 }}>
//             Uploading files...
//           </Typography>
//         </Box>
//       )}

//       {Object.keys(groupedDocuments).length > 0 ? (
//         Object.entries(groupedDocuments).map(([category, documents]) => (
//           <Box key={category} sx={{ mb: 4 }}>
//             <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
//               <Typography variant="subtitle1" fontWeight="bold" color="secondary">
//                 {category} ({documents.length}/{MAX_FILES_PER_CATEGORY})
//               </Typography>
              
//               {documents.length < MAX_FILES_PER_CATEGORY && (
//                 <Box>
//                   <input
//                     type="file"
//                     multiple
//                     accept={ALLOWED_EXTENSIONS.join(',')}
//                     onChange={(e) => handleFileUpload(e, category, documents[0].fieldName)}
//                     style={{ display: 'none' }}
//                     id={`upload-${category.replace(/\s+/g, '-').toLowerCase()}`}
//                     disabled={uploading}
//                   />
//                   <label htmlFor={`upload-${category.replace(/\s+/g, '-').toLowerCase()}`}>
//                     <Button
//                       variant="outlined"
//                       component="span"
//                       size="small"
//                       startIcon={<AddIcon />}
//                       disabled={uploading}
//                       sx={{ textTransform: 'none' }}
//                     >
//                       Add Files
//                     </Button>
//                   </label>
//                 </Box>
//               )}
//             </Box>

//             <Grid container spacing={2}>
//               {documents.map((doc, idx) => (
//                 <Grid item xs={12} sm={6} md={4} key={idx}>
//                   <Card 
//                     variant="outlined" 
//                     sx={{ 
//                       borderRadius: 2,
//                       transition: 'all 0.2s',
//                       '&:hover': { 
//                         transform: 'translateY(-2px)', 
//                         boxShadow: 4,
//                         borderColor: 'primary.main'
//                       }
//                     }}
//                   >
//                     <CardContent sx={{ p: 2 }}>
//                       <Box display="flex" alignItems="center" justifyContent="space-between">
//                         <Box flex={1} mr={1}>
//                           <Typography 
//                             variant="body2" 
//                             sx={{ 
//                               wordBreak: 'break-word',
//                               display: '-webkit-box',
//                               WebkitLineClamp: 2,
//                               WebkitBoxOrient: 'vertical',
//                               overflow: 'hidden'
//                             }}
//                           >
//                             {doc.file.split("/").pop()}
//                           </Typography>
//                         </Box>
//                         <Stack direction="row" spacing={0.5}>
//                           <Tooltip title="View File">
//                             <IconButton 
//                               onClick={() => handleViewFile(doc.file)}
//                               size="small"
//                               color="primary"
//                             >
//                               <VisibilityIcon fontSize="small" />
//                             </IconButton>
//                           </Tooltip>
//                           <Tooltip title="Download File">
//                             <IconButton 
//                               onClick={() => handleDownload(doc.file)}
//                               size="small"
//                               color="secondary"
//                             >
//                               <DownloadIcon fontSize="small" />
//                             </IconButton>
//                           </Tooltip>
//                           <Tooltip title="Delete File">
//                             <IconButton 
//                               onClick={() => handleDeleteFile(doc, category)}
//                               size="small"
//                               color="error"
//                               disabled={uploading}
//                             >
//                               <DeleteIcon fontSize="small" />
//                             </IconButton>
//                           </Tooltip>
//                         </Stack>
//                       </Box>
//                     </CardContent>
//                   </Card>
//                 </Grid>
//               ))}
//             </Grid>
            
//             <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
//               Maximum {MAX_FILES_PER_CATEGORY} files per category. Each file must be under 2MB. 
//               Supported formats: PDF, JPEG, JPG, PNG
//             </Typography>
//           </Box>
//         ))
//       ) : (
//         <Alert severity="info">No documents uploaded yet.</Alert>
//       )}

//        {/* **🔹 ADD THIS MODAL AT THE END** */}
//     <Dialog 
//       open={open} 
//       onClose={handleClose}
//       maxWidth="lg"
//       fullWidth
//       PaperProps={{
//         sx: {
//           height: '90vh',
//           maxHeight: '90vh',
//         }
//       }}
//     >
//       <DialogTitle>
//         <Box display="flex" justifyContent="space-between" alignItems="center">
//           <Typography variant="h6">
//             {selectedFile ? selectedFile.split('/').pop() : 'File Viewer'}
//           </Typography>
//           <IconButton onClick={handleClose} size="small">
//             <CloseIcon />
//           </IconButton>
//         </Box>
//       </DialogTitle>
      
//       <DialogContent sx={{ p: 0, overflow: 'hidden' }}>
//         {renderFileContent()}
//       </DialogContent>
      
//       <DialogActions>
//         <Button onClick={handleClose} color="secondary">
//           Close
//         </Button>
//         {selectedFile && (
//           <Button 
//             onClick={() => handleDownload(selectedFile)} 
//             color="primary"
//             startIcon={<DownloadIcon />}
//           >
//             Download
//           </Button>
//         )}
//       </DialogActions>
//     </Dialog>
//     </Box>
//   );
// };

// export default DocumentsManager;


////////////////======new with fileOriginalName

import React, { useState } from 'react';
import {
  Box, Typography, IconButton, Tooltip, Button, Stack,
  Divider, Card, CardContent, Grid, Alert, Dialog, DialogTitle,
  DialogContent, DialogActions, LinearProgress, CircularProgress
} from '@mui/material';
import {
  AttachFile as AttachFileIcon,
  Delete as DeleteIcon,
  Visibility as VisibilityIcon,
  Download as DownloadIcon,
  Add as AddIcon,
  Close as CloseIcon
} from '@mui/icons-material';

import { API } from '../api';
import { useAuth } from "../context/AuthContext"; // adjust path if needed


const DocumentsManager = ({ startup, onDocumentsUpdate }) => {
  const admin = useAuth();

  const [uploading, setUploading] = useState(false);
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [fileBlob, setFileBlob] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [done, setDone] = useState(null);

  const MAX_FILES_PER_CATEGORY = 3;
  const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB
  const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
  const ALLOWED_EXTENSIONS = ['.pdf', '.jpeg', '.jpg', '.png'];

  // Collect all documents
  const getAllDocuments = () => {
    if (!startup) return [];
    const documents = [];

    const addDocuments = (files, category, fieldName) => {
      if (Array.isArray(files) && files.length > 0) {
        files.forEach(file => {
          documents.push({ file, category, fieldName });
        });
      }
    };

    addDocuments(startup.attachments, 'General Attachments', 'attachments');
    addDocuments(startup.dippRecognitionNumberFile, 'DIPP Recognition', 'dippRecognitionNumberFile');
    addDocuments(startup.gstNumberFile, 'GST Documents', 'gstNumberFile');
    addDocuments(startup.productImages, 'Product Images', 'productImages');
    addDocuments(startup.pitchDeckDocuments, 'Pitch Deck', 'pitchDeckDocuments');
    addDocuments(startup.patentDocuments, 'Patent Documents', 'patentDocuments');
    addDocuments(startup.fundingDocuments, 'Funding Documents', 'fundingDocuments');
    addDocuments(startup.trlDocuments, 'TRL Documents', 'trlDocuments');
    addDocuments(startup.tradeRegistrationDocuments, 'Trade Registration', 'tradeRegistrationDocuments');
    addDocuments(startup.businessDetails?.financialDocuments, 'Financial Documents', 'financialDocuments');

    return documents;
  };

  const allDocuments = getAllDocuments();

  // Group by category
  const groupedDocuments = allDocuments.reduce((acc, doc) => {
    if (!acc[doc.category]) acc[doc.category] = [];
    acc[doc.category].push(doc);
    return acc;
  }, {});

  // File validation
  const validateFiles = (files, category) => {
    const existingCount = groupedDocuments[category]?.length || 0;
    const newFilesCount = files.length;

    if (existingCount + newFilesCount > MAX_FILES_PER_CATEGORY) {
      alert(`Maximum ${MAX_FILES_PER_CATEGORY} files allowed per category. You have ${existingCount} files already.`);
      return false;
    }

    for (const file of files) {
      if (file.size > MAX_FILE_SIZE) {
        alert(`${file.name} exceeds the maximum file size of 2MB.`);
        return false;
      }

      if (!ALLOWED_TYPES.includes(file.type)) {
        alert(`${file.name} is not a supported format. Only PDF, JPEG, JPG, PNG are allowed.`);
        return false;
      }
    }
    return true;
  };

  // Upload handler
  const handleFileUpload = async (e, category, fieldName) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    if (!validateFiles(files, category)) {
      e.target.value = '';
      return;
    }

    try {
      setUploading(true);

      const formData = new FormData();
      files.forEach(file => formData.append('files', file));
      formData.append('category', fieldName);
      formData.append('startupId', startup._id);

      const response = await fetch(`${API}/startups/upload-documents`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${admin?.accessToken}` },
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        onDocumentsUpdate(result.data.startup);
        setMessage(`✅ Files uploaded successfully to ${category}!`);
        setDone(1);
      } else {
        throw new Error(result.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      setMessage(`❌ Error uploading files: ${error.message}`);
      setOpen(true);
      setDone(-1);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  // Delete handler
  const handleDeleteFile = async (fileToDelete, category) => {
    if (!window.confirm(`Are you sure you want to delete "${fileToDelete.file.fileOriginalName || fileToDelete.file.fileName}"?`)) {
      return;
    }

    try {
      const response = await fetch(`${API}/startups/${startup._id}/delete-document`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${admin?.accessToken}`,
        },
        body: JSON.stringify({
          filename: fileToDelete.file.fileName,
          fieldName: fileToDelete.fieldName
        }),
      });

      const result = await response.json();

      if (result.success) {
        onDocumentsUpdate(result.data.startup);
        setMessage(`✅ File deleted successfully!`);
        setDone(1);
      } else {
        throw new Error(result.message || 'Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      setMessage(`❌ Error deleting file: ${error.message}`);
      setOpen(true);
      setDone(-1);
    }
  };

  // Fetch file
  const fetchFileAsBlob = async (fileName) => {
    const response = await fetch(`${API}/startups/getFile/${fileName}`, {
      method: "GET",
      headers: { Authorization: `Bearer ${admin?.accessToken}` },
    });
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.blob();
  };

  // View handler
  const handleViewFile = async (fileName) => {
    setFileLoading(true);
    setError("");
    setSelectedFile(fileName);
    setOpen(true);

    try {
      const blob = await fetchFileAsBlob(fileName);
      setFileBlob(blob);
      setFileUrl(URL.createObjectURL(blob));
    } catch (err) {
      setError("Failed to load file. Please try again.");
    } finally {
      setFileLoading(false);
    }
  };

  const handleClose = () => {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    setOpen(false);
    setSelectedFile(null);
    setFileBlob(null);
    setFileUrl("");
    setError("");
  };

  // Download handler
  const handleDownload = async (fileName) => {
    try {
      const blob = await fetchFileAsBlob(fileName);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName.split('/').pop();
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      alert("Download failed. Please try again.");
    }
  };

  const getFileExtension = (fileName) => fileName.split(".").pop().toLowerCase();

  const renderFileContent = () => {
    if (fileLoading) {
      return (
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <CircularProgress />
          <Typography variant="body2" sx={{ ml: 2 }}>Loading file...</Typography>
        </Box>
      );
    }
    if (error) {
      return (
        <Box display="flex" flexDirection="column" justifyContent="center" alignItems="center" minHeight="400px">
          <Typography color="error" variant="h6">{error}</Typography>
          <Button variant="contained" onClick={() => handleViewFile(selectedFile)} sx={{ mt: 2 }}>Retry</Button>
        </Box>
      );
    }
    if (!fileUrl) {
      return <Typography>No file loaded</Typography>;
    }

    const fileExtension = getFileExtension(selectedFile);
    switch (fileExtension) {
      case "pdf":
        return <iframe src={fileUrl} width="100%" height="600px" style={{ border: "none" }} title={selectedFile} />;
      case "jpg":
      case "jpeg":
      case "png":
      case "gif":
      case "bmp":
      case "webp":
        return <Box display="flex" justifyContent="center" alignItems="center" p={2}>
          <img src={fileUrl} alt={selectedFile} style={{ maxWidth: "100%", maxHeight: "600px", objectFit: "contain" }} />
        </Box>;
      default:
        return (
          <Box display="flex" flexDirection="column" alignItems="center" minHeight="400px" justifyContent="center">
            <Typography variant="h6" gutterBottom>Preview not available</Typography>
            <Button variant="contained" onClick={() => handleDownload(selectedFile)} sx={{ mt: 2 }} startIcon={<DownloadIcon />}>
              Download to View
            </Button>
          </Box>
        );
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom color="primary" fontWeight="bold">
        <AttachFileIcon sx={{ mr: 1 }} /> All Documents & Attachments ({allDocuments.length})
      </Typography>
      <Divider sx={{ mb: 3 }} />

      {uploading && <LinearProgress sx={{ mb: 2 }} />}

      {Object.keys(groupedDocuments).length > 0 ? (
        Object.entries(groupedDocuments).map(([category, documents]) => (
          <Box key={category} sx={{ mb: 4 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="subtitle1" fontWeight="bold" color="secondary">
                {category} ({documents.length}/{MAX_FILES_PER_CATEGORY})
              </Typography>
              {documents.length < MAX_FILES_PER_CATEGORY && (
                <Box>
                  <input
                    type="file"
                    multiple
                    accept={ALLOWED_EXTENSIONS.join(',')}
                    onChange={(e) => handleFileUpload(e, category, documents[0].fieldName)}
                    style={{ display: 'none' }}
                    id={`upload-${category.replace(/\s+/g, '-').toLowerCase()}`}
                    disabled={uploading}
                  />
                  <label htmlFor={`upload-${category.replace(/\s+/g, '-').toLowerCase()}`}>
                    <Button variant="outlined" component="span" size="small" startIcon={<AddIcon />} disabled={uploading}>
                      Add Files
                    </Button>
                  </label>
                </Box>
              )}
            </Box>

            <Grid container spacing={2}>
              {documents.map((doc, idx) => (
                <Grid item xs={12} sm={6} md={4} key={idx}>
                  <Card variant="outlined" sx={{ borderRadius: 2, '&:hover': { boxShadow: 4, borderColor: 'primary.main' } }}>
                    <CardContent sx={{ p: 2 }}>
                      <Box display="flex" alignItems="center" justifyContent="space-between">
                        <Typography variant="body2" sx={{ wordBreak: 'break-word' }}>
                          {doc.file?.fileOriginalName || doc.file?.fileName}
                        </Typography>
                        <Stack direction="row" spacing={0.5}>
                          <Tooltip title="View File">
                            <IconButton onClick={() => handleViewFile(doc.file.fileName)} size="small" color="primary">
                              <VisibilityIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Download File">
                            <IconButton onClick={() => handleDownload(doc.file.fileName)} size="small" color="secondary">
                              <DownloadIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Delete File">
                            <IconButton onClick={() => handleDeleteFile(doc, category)} size="small" color="error" disabled={uploading}>
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))
      ) : (
        <Alert severity="info">No documents uploaded yet.</Alert>
      )}

      {/* File Viewer Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth PaperProps={{ sx: { height: '90vh' } }}>
        <DialogTitle>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Typography variant="h6">{selectedFile ? selectedFile.split('/').pop() : 'File Viewer'}</Typography>
            <IconButton onClick={handleClose} size="small"><CloseIcon /></IconButton>
          </Box>
        </DialogTitle>
        <DialogContent sx={{ p: 0, overflow: 'hidden' }}>{renderFileContent()}</DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">Close</Button>
          {selectedFile && (
            <Button onClick={() => handleDownload(selectedFile)} color="primary" startIcon={<DownloadIcon />}>
              Download
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DocumentsManager;
