import { sectorMap } from "../../utils/sectorMap";
import React, { useState, useRef, useEffect, useMemo } from "react";
import {
  Paper,
  Typography,
  Divider,
  Grid,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  Box,
  Stepper,
  Step,
  StepLabel,
  Snackbar,
  Alert,
  Card,
  CardContent,
  Tooltip,
  IconButton,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  useTheme,
  useMediaQuery,
  List,
  ListItem,
  ListItemText,
  Modal,
  FormControlLabel,
  Checkbox,
  FormHelperText,
  LinearProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
} from "@mui/material";
import { Autocomplete } from "@mui/material";
import { useFormik } from "formik";
import { FormikProvider, FieldArray, Form } from "formik";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import * as Yup from "yup";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext";
import get from "lodash/get";
import MathCaptcha from "../../components/MathCaptcha";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import SaveIcon from "@mui/icons-material/Save";
import PreviewIcon from "@mui/icons-material/Preview";
import SendIcon from "@mui/icons-material/Send";
import RestoreIcon from "@mui/icons-material/Restore";
import { keyframes } from "@emotion/react";

import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";
import DescriptionIcon from "@mui/icons-material/Description";

// Scroll animation
const scrollUp = keyframes`
  0% { transform: translateY(0%); }
  100% { transform: translateY(-100%); }
`;

// Helper for validating financial year objects
function financialYearSchema() {
  return Yup.object().shape({
    "2022_2023": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .notRequired(),
    "2023_2024": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .notRequired(),
    "2024_2025": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .notRequired(),
  });
}

// Letters, numbers, spaces — no special characters (for general names, sectors, addresses)
const alphaNumSpace = /^[A-Za-z0-9\s\-.,()]+$/;

// Alphanumeric — no spaces or special characters (for PAN, GST, etc.)
const alphaNumNoSpace = /^[A-Za-z0-9]+$/;

// const SvalidationSchema = Yup.object().shape({
//   startupName: Yup.string()
//     .max(255, "Maximum 255 characters")
//     .matches(alphaNumSpace, "Invalid characters")
//     .required("Startup Name is required"),

//   incorporationOrRegistrationNumber: Yup.string()
//     .max(255)
//     .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
//     .required("Registration Number is required"),

//   incorporationOrRegistrationDate: Yup.date()
//     .required("Incorporation/Registration Date is required")
//     .max(new Date(), "Date cannot be in the future"),

//   dippRecognitionNumber: Yup.string()
//     .max(255)
//     .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
//     .required("DIPP Recognition Number is required"),

//   gstNumber: Yup.string()
//     .max(255)
//     .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
//     .required("GST Number is required"),

//   email: Yup.string()
//     .max(255)
//     .email("Invalid email")
//     .required("Email is required"),

//   contactNumber: Yup.string()
//     .matches(/^\d{10}$/, "Must be a 10-digit number")
//     .required("Contact Number is required"),

//   address: Yup.string()
//     .max(255)
//     .matches(alphaNumSpace, "Invalid characters")
//     .required("Address is required"),

//   pincode: Yup.string()
//     .matches(/^[1-9][0-9]{5}$/, "Invalid PIN Code")
//     .required("PIN Code is required"),

//   state: Yup.string()
//     .max(255)
//     .matches(alphaNumSpace, "Invalid characters")
//     .required("State is required"),

//   district: Yup.string()
//     .max(255)
//     .matches(alphaNumSpace, "Invalid characters")
//     .required("District is required"),

//   companyPan: Yup.string()
//     .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Invalid PAN format")
//     .required("Company PAN is required"),

//   websiteUrl: Yup.string()
//     .url("Invalid URL")
//     .max(255)
//     .notRequired()
//     .nullable(),

//   startupDescription: Yup.string()
//     .max(200, "Description must not exceed 200 characters")
//     .matches(
//       /^[a-zA-Z0-9\s.,!?()-]*$/,
//       "Description contains invalid characters"
//     )
//     .required("Startup description is required"),

//   founders: Yup.array().of(
//     Yup.object().shape({
//       name: Yup.string()
//         .max(255)
//         .matches(alphaNumSpace, "Invalid characters")
//         .required("Name is required"),
//       gender: Yup.string()
//         .oneOf(["Male", "Female", "Other"], "Invalid gender")
//         .required("Gender is required"),
//       email: Yup.string().required("Email is required").email("Invalid email"),
//       contactNumber: Yup.string()
//         .required("Contact number is required")
//         .matches(/^\d{10}$/, "Must be a 10-digit number"),
//       residentialAddress: Yup.string()
//         .max(255)
//         .matches(alphaNumSpace, "Invalid characters")
//         .required("Address is required"),
//     })
//   ),

//   businessDetails: Yup.object().shape({
//     financials: Yup.object().shape({
//       volumeOfSale: financialYearSchema(),
//       netRevenue: financialYearSchema(),
//       netProfit: financialYearSchema(),
//       turnover: financialYearSchema(),
//       activeUsers: financialYearSchema(),
//     }),
//   }),

//   declaration: Yup.boolean()
//     .oneOf([true], "You must accept the declaration")
//     .required("Declaration is required"),

//   technologyReadinessLevel: Yup.string()
//     .max(255, "Must not exceed 255 characters")
//     .matches(alphaNumSpace, "Invalid characters")
//     .notRequired(),

//   otherInfo: Yup.string()
//     .max(255, "Must not exceed 255 characters")
//     .matches(alphaNumSpace, "Invalid characters")
//     .notRequired(),
// });

//Initial values for Startup Form

// Create a function that returns the validation schema based on applicationStatus
const getValidationSchema = (applicationStatus) => {
  return Yup.object().shape({
    startupName: Yup.string()
      .max(255, "Maximum 255 characters")
      .matches(alphaNumSpace, "Invalid characters")
      .required("Startup Name is required"),

    incorporationOrRegistrationNumber: Yup.string()
      .max(255)
      .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
      .required("Registration Number is required"),

    incorporationOrRegistrationDate: Yup.date()
      .required("Incorporation/Registration Date is required")
      .max(new Date(), "Date cannot be in the future"),

    dippRecognitionNumber: Yup.string()
      .max(255)
      .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
      .required("DIPP Recognition Number is required"),

    gstNumber: Yup.string()
      .max(255)
      .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
      .required("GST Number is required"),
    spokName: Yup.string()
      .max(255, "Maximum 255 characters")
      .matches(alphaNumSpace, "Invalid characters")
      .required("SPoC Name is required"),
    email: Yup.string()
      .max(255)
      .email("Invalid email")
      .required("Email is required"),

    contactNumber: Yup.string()
      .matches(/^\d{10}$/, "Must be a 10-digit number")
      .required("Contact Number is required"),

    address: Yup.string()
      .max(255)
      .matches(alphaNumSpace, "Invalid characters")
      .required("Address is required"),

    pincode: Yup.string()
      .matches(/^[1-9][0-9]{5}$/, "Invalid PIN Code")
      .required("PIN Code is required"),

    state: Yup.string()
      .max(255)
      .matches(alphaNumSpace, "Invalid characters")
      .required("State is required"),

    district: Yup.string()
      .max(255)
      .matches(alphaNumSpace, "Invalid characters")
      .required("District is required"),

    companyPan: Yup.string()
      .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Invalid PAN format")
      .required("Company PAN is required"),

    websiteUrl: Yup.string()
      .url("Invalid URL")
      .max(255)
      .notRequired()
      .nullable(),

    startupDescription: Yup.string()
      .min(5, "Description must be at least 5 characters")
      .max(1000, "Description cannot exceed 1000 characters")
      .matches(
        /^[a-zA-Z0-9\s.,!?()-]*$/,
        "Description contains invalid characters"
      )
      .required("Startup description is required"),

    // **🔹 CONDITIONAL FOUNDERS VALIDATION BASED ON APPLICATION STATUS**
    founders:
      // applicationStatus !== "draft"
      //   ?
         Yup.array()
            .of(
              Yup.object().shape({
                name: Yup.string()
                  .max(255)
                  .matches(alphaNumSpace, "Invalid characters")
                  .required("Name is required"),
                gender: Yup.string()
                  .oneOf(["Male", "Female", "Other"], "Invalid gender")
                  .required("Gender is required"),
                email: Yup.string()
                  .required("Email is required")
                  .email("Invalid email"),
                contactNumber: Yup.string()
                  .required("Contact number is required")
                  .matches(/^\d{10}$/, "Must be a 10-digit number"),
                residentialAddress: Yup.string()
                  .max(255)
                  .matches(alphaNumSpace, "Invalid characters")
                  .required("Address is required"),
              })
            )
            .min(1, "At least one founder is required")
            .required("Founders information is required"),
        // : Yup.array().notRequired(), // Allow empty for drafts

    businessDetails: Yup.object().shape({
      financials: Yup.object().shape({
        volumeOfSale: financialYearSchema(),
        netRevenue: financialYearSchema(),
        netProfit: financialYearSchema(),
        turnover: financialYearSchema(),
        activeUsers: financialYearSchema(),
        employeesHired: financialYearSchema(),
      }),
    }),

    declaration: Yup.boolean()
      .oneOf([true], "You must accept the declaration")
      .required("Declaration is required"),

    // technologyReadinessLevel: Yup.string()
    //   .max(255, "Must not exceed 255 characters")
    //   .matches(alphaNumSpace, "Invalid characters")
    //   .notRequired(),

    otherInfo: Yup.string()
      .max(255, "Must not exceed 255 characters")
      .matches(alphaNumSpace, "Invalid characters")
      .notRequired(),
  });
};

const SInitialValues = {
  startupName: "",
  incorporationOrRegistrationNumber: "",
  incorporationOrRegistrationDate: "",
  dippRecognitionNumber: "",
  gstNumber: "",
  spokName: "",
  email: "",
  contactNumber: "",
  address: "",
  pincode: "",
  state: "",
  district: "",
  companyPan: "",
  websiteUrl: "",
  startupDescription: "",
  founders: [
    {
      name: "",
      gender: "",
      email: "",
      contactNumber: "",
      residentialAddress: "",
    },
  ],
  businessDetails: {
    financials: {
      volumeOfSale: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      netRevenue: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      netProfit: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      turnover: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      activeUsers: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      employeesHired: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
    },
    financialDocuments: [],
  },
  declaration: true,
  tradeRegistrations: "",
  otherInfo: "",
  awardTitle: "",
  awardCategory: "",
  awardId: "",
  awardDomain: "",
};

const steps = [
  "Startup Info",
  "Founder/CO Founder Info",
  "Startup Business Details",
];

export default function Enrichform() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const admin = useAuth();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [openIdeaModal, setOpenIdeaModal] = React.useState(false);
  const [ideaText, setIdeaText] = React.useState("");
  const [ideaFiles, setIdeaFiles] = React.useState([]);
  const [newsItems, setNewsItems] = useState([]);
  const [instructionsItems, setInstructionsItems] = useState([]);

  const [expiryDate, setExpiryDate] = useState(null);
  const [expired, setExpired] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showNoPermission, setShowNoPermission] = useState(false);
  const { role, isAuthLoading } = useAuth();
  const router = useRouter();
  const [captchaOk, setCaptchaOk] = useState(false);

  // New state for save/submit functionality
  const [applicationStatus, setApplicationStatus] = useState("new"); // new, draft, preview, submitted
  const [currentStartupId, setCurrentStartupId] = useState(null);
  const [progress, setProgress] = useState({
    basicDetails: false,
    founders: false,
    businessDetails: false,
    documents: false,
    declaration: false,
  });
  const [completionPercentage, setCompletionPercentage] = useState(0);
  const [lastSavedStep, setLastSavedStep] = useState("basicDetails");
  const [isLoading, setIsLoading] = useState(false);
  const [openPreviewDialog, setOpenPreviewDialog] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [openResumeDialog, setOpenResumeDialog] = useState(false);
  const [hasDraft, setHasDraft] = useState(false);

  //Satish Addition Start

  const [showDippFilesDialog, setShowDippFilesDialog] = useState(false);
  const [existingDippFiles, setExistingDippFiles] = useState([]);

  const [showPitchFilesDialog, setShowPitchFilesDialog] = useState(false);
  const [existingPitchFiles, setExistingPitchFiles] = useState([]);

  const [showProductFilesDialog, setShowProductFilesDialog] = useState(false);
  const [existingProductFiles, setExistingProductFiles] = useState([]);

  const [showFinancialFilesDialog, setShowFinancialFilesDialog] =useState(false);
  const [existingFinancialFiles, setExistingFinancialFiles] = useState([]);

  // Add these handler functions outside your component or at the top
  const handleViewFile = async (fileName, token) => {
    try {
      const response = await fetch(`${API}/startups/getfile/${fileName}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
        // Clean up the URL after some time
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      } else {
        console.error("Failed to fetch file");
      }
    } catch (error) {
      console.error("Error viewing file:", error);
    }
  };

  const handleDownload = async (fileName, token) => {
    try {
      const response = await fetch(`${API}/startups/getfile/${fileName}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      } else {
        console.error("Failed to download file");
      }
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  //Satish Addition End

  // 🔹 Effects
  useEffect(() => {
    if (!role) return;
    if (role !== "admin" && role !== "user") {
      router.push("/");
    }
  }, [role, router]);

  useEffect(() => {
    let timer;
    if (!role) {
      timer = setTimeout(() => setShowNoPermission(true), 1500);
    } else {
      setShowNoPermission(false);
    }
    return () => clearTimeout(timer);
  }, [role]);

  // Check for existing draft on component mount

  useEffect(() => {
    async function fetchExpiry() {
      try {
        const res = await axios.get(`${API}/expiry-date`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admin?.accessToken}`,
          },
        });

        const data = res?.data;

        if (data?.expiryDate) {
          const exp = new Date(data?.expiryDate);
          setExpiryDate(exp);

          if (new Date() > exp) {
            setExpired(true);
            setModalOpen(true);
          }
        }
      } catch (err) {
        console.error(
          "Failed to fetch expiry date",
          err.response?.data?.message || err.message
        );
      }
    }

    fetchExpiry();
  }, []);

useEffect(() => {
  const fetchAnnouncements = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken') || admin?.accessToken;
      
      const res = await axios.get(`${API}/announcements`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        withCredentials: true
      });

      if (Array.isArray(res?.data)) {
        const activeAnnouncements = res?.data.filter((item) => item.active);
        setNewsItems(activeAnnouncements);
      } else {
        console.error("Unexpected API response:", res?.data);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        console.log('🔄 Token expired for announcements, attempting refresh...');
        
        try {
          const newAccessToken = await handleTokenRefresh(err);
          
          // Retry the request with new token
          const retryRes = await axios.get(`${API}/announcements`, {
            headers: { Authorization: `Bearer ${newAccessToken}` },
            withCredentials: true
          });

          if (Array.isArray(retryRes?.data)) {
            const activeAnnouncements = retryRes?.data.filter((item) => item.active);
            setNewsItems(activeAnnouncements);
          }
        } catch (refreshErr) {
          console.error("Failed to refresh token for announcements:", refreshErr);
          // Error already handled in handleTokenRefresh (redirect to login, etc.)
        }
      } else {
        console.error("Error fetching announcements:", err);
        if (setSnackbar) {
          setSnackbar({
            open: true,
            message: "Failed to fetch announcements",
            severity: "error"
          });
        }
      }
    }
  };

  fetchAnnouncements();
}, [admin?.accessToken]);

useEffect(() => {
  const fetchInstructions = async () => {
    try {
      const accessToken = localStorage.getItem('accessToken') || admin?.accessToken;
      
      const res = await axios.get(`${API}/instructions`, {
        headers: { Authorization: `Bearer ${accessToken}` },
        withCredentials: true
      });

      if (Array.isArray(res?.data)) {
        const activeInstructions = res.data.filter((item) => item.active);
        setInstructionsItems(activeInstructions);
      } else {
        console.error("Unexpected API response:", res?.data);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        console.log('🔄 Token expired for instructions, attempting refresh...');
        
        try {
          const newAccessToken = await handleTokenRefresh(err);
          
          // Retry the request with new token
          const retryRes = await axios.get(`${API}/instructions`, {
            headers: { Authorization: `Bearer ${newAccessToken}` },
            withCredentials: true
          });

          if (Array.isArray(retryRes?.data)) {
            const activeInstructions = retryRes.data.filter((item) => item.active);
            setInstructionsItems(activeInstructions);
          }
        } catch (refreshErr) {
          console.error("Failed to refresh token for instructions:", refreshErr);
          // Error already handled in handleTokenRefresh (redirect to login, etc.)
        }
      } else {
        console.error("Error fetching instructions:", err);
        if (setSnackbar) {
          setSnackbar({
            open: true,
            message: "Failed to fetch instructions",
            severity: "error"
          });
        }
      }
    }
  };

  fetchInstructions();
}, [admin?.accessToken]);



const handleTokenRefresh = async (err) => {
  const errorMsgLower = (err.response?.data?.message || "").toLowerCase();

  if (errorMsgLower.includes("expired") || errorMsgLower.includes("invalid")) {
    try {
      console.log('🔄 Token expired, attempting refresh...');
      
      // ✅ No need to get refresh token from localStorage anymore
      // The httpOnly cookie will be sent automatically
      const refreshRes = await axios.post(`${API}/users/refresh-token`, {}, {
        withCredentials: true // CRITICAL: Ensure cookies are sent
      });

      console.log('Refresh response:', refreshRes.data);

      // Check if refresh was successful
      if (!refreshRes.data.success || !refreshRes.data.accessToken) {
        throw new Error("No access token returned from refresh");
      }

      const newAccessToken = refreshRes.data.accessToken;
      console.log('✅ New access token received');

      // Update stored access token
      localStorage.setItem("accessToken", newAccessToken);

      // Update the admin object in state and storage
      const updatedAdmin = { ...admin, accessToken: newAccessToken };
      localStorage.setItem("admin", JSON.stringify(updatedAdmin));

      // Store role separately for quick access (get from existing data)
      const userRole = admin?.role || localStorage.getItem("userRole");
      localStorage.setItem("userRole", userRole);

      // Update context/state so the UI uses the new token immediately
      if (setRole) setRole(userRole);
      if (setToken) setToken(newAccessToken);
      // ✅ Don't call setRefreshToken since it's in httpOnly cookie now

      return newAccessToken; // Return the new token for retry logic

    } catch (refreshErr) {
      console.error("❌ Refresh token failed:", refreshErr.message);
      console.error("Full refresh error:", refreshErr.response?.data);
      
      // Clear all stored authentication data
      localStorage.removeItem("admin");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("userRole");
      // ✅ No need to remove refreshToken from localStorage since it's in httpOnly cookie
      
      // Show error message
      if (setSnackbar) {
        setSnackbar({
          open: true,
          message: "Session expired. Please login again.",
          severity: "error"
        });
      }
      
      // Redirect to login page
      router.push("/login");
      throw refreshErr; // Re-throw to indicate refresh failed
    }
  } else {
    console.log('❌ Token invalid or other error, forcing logout');
    
    // Token was invalid or something else went wrong — force logout
    localStorage.removeItem("admin");
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userRole");
    
    if (setSnackbar) {
      setSnackbar({
        open: true,
        message: "Authentication failed. Please login again.",
        severity: "error"
      });
    }
    
    router.push("/login");
    throw new Error("Authentication failed");
  }
};


  const checkForExistingDraft = async () => {
    try {
      const response = await axios.get(`${API}/startups/draft`, {
        headers: { Authorization: `Bearer ${admin?.accessToken}` },
      });
      
      if (response.data.success && response.data.data) {
        setHasDraft(true);
        setOpenResumeDialog(true);
        // Store the draft data for later use
        window.draftData = response.data.data;
      }
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error("Error checking for draft:", error);
      }
    }
  };

  // Resume from draft
  // const resumeFromDraft = async () => {
  //   try {
  //     const draftData = window.draftData;

  //     if (draftData.startup) {
  //       // Load the draft data into formik
  //       const startup = draftData.startup;

  //       setCurrentStartupId(startup._id);
  //       setApplicationStatus("draft");
  //       setProgress(startup.progress || {});
  //       setCompletionPercentage(startup.completionPercentage || 0);
  //       setLastSavedStep(startup.lastSavedStep || "basicDetails");

  //       // Set formik values
  //       sformik.setValues({
  //         ...SInitialValues,
  //         ...startup,
  //         incorporationOrRegistrationDate: startup.incorporationOrRegistrationDate ?
  //           new Date(startup.incorporationOrRegistrationDate).toISOString().split('T')[0] : "",
  //       });

  //       // Navigate to the last saved step
  //       const stepMap = {
  //         "basicDetails": 0,
  //         "founders": 1,
  //         "businessDetails": 2
  //       };
  //       setActiveStep(stepMap[startup.lastSavedStep] || 0);

  //       setMessage("Draft loaded successfully! Continue from where you left off.");
  //       setOpen(true);
  //       setDone(1);
  //     }

  //     setOpenResumeDialog(false);
  //     delete window.draftData;
  //   } catch (error) {
  //     console.error("Error resuming draft:", error);
  //     setMessage("Error loading draft. Starting fresh.");
  //     setOpen(true);
  //     setDone(-1);
  //     setOpenResumeDialog(false);
  //   }
  // };

  // Resume from draft
  const resumeFromDraft = async () => {
    try {
      const draftData = window.draftData;

      if (draftData.startup) {
        const startup = draftData.startup;

        setCurrentStartupId(startup._id);
        setApplicationStatus("draft");
        setProgress(startup.progress || {});
        setCompletionPercentage(startup.completionPercentage || 0);
        setLastSavedStep(startup.lastSavedStep || "basicDetails");

        // Set formik values
        sformik.setValues({
          ...SInitialValues,
          ...startup,
          incorporationOrRegistrationDate:
            startup.incorporationOrRegistrationDate
              ? new Date(startup.incorporationOrRegistrationDate)
                  .toISOString()
                  .split("T")[0]
              : "",
          // **🔹 ENSURE FOUNDERS ARRAY HAS AT LEAST ONE EMPTY FOUNDER**
          founders:
            startup.founders && startup.founders.length > 0
              ? startup.founders
              : [
                  {
                    name: "",
                    gender: "",
                    email: "",
                    contactNumber: "",
                    residentialAddress: "",
                  },
                ],
        });

        // Clear selected files state
        setSelectedFiles({
          panFile: {},
          aadharFile: {},
          dippRecognitionNumberFile: [],
          gstNumberFile: [],
          attachments: [],
          productImages: [],
          pitchDeckDocuments: [],
          financialDocuments: [],
          patentDocuments: [],
          fundingDocuments: [],
          trlDocuments: [],
          tradeRegistrationDocuments: [],
        });

        setExistingDippFiles(startup.dippRecognitionNumberFile);

        // inside resumeFromDraft after setting formik values
        // setSelectedFiles({
        //   panFile: {},
        //   aadharFile: {},
        //   dippRecognitionNumberFile: startup.dippRecognitionNumberFile?.map(f => ({
        //     name: f,
        //     url: `${API}/uploads/${f}`,   // 👈 adjust path to your file storage
        //     isExisting: true,             // 👈 mark as existing (not a new File object)
        //   })) || [],
        //   gstNumberFile: startup.gstNumberFile?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   attachments: startup.attachments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   productImages: startup.productImages?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   pitchDeckDocuments: startup.pitchDeckDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   financialDocuments: startup.businessDetails?.financialDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   patentDocuments: startup.patentDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   fundingDocuments: startup.fundingDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   trlDocuments: startup.trlDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   tradeRegistrationDocuments: startup.tradeRegistrationDocuments?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        //   submitIdeaFiles: startup.submitIdeaFiles?.map(f => ({ name: f, url: `${API}/uploads/${f}`, isExisting: true })) || [],
        // });

        setFileNames({
          panFile: {},
          aadharFile: {},
          dippRecognitionNumberFile: [],
          gstNumberFile: [],
          attachments: [],
          submitIdeaFiles: [],
          productImages: [],
          pitchDeckDocuments: [],
          financialDocuments: [],
          patentDocuments: [],
          fundingDocuments: [],
          trlDocuments: [],
          tradeRegistrationDocuments: [],
        });

        // **🔹 ALWAYS START FROM STEP 0 TO LET USER REVIEW ALL STEPS**
        // Instead of jumping to lastSavedStep, start from beginning
        setActiveStep(0);

        // **🔹 OR if you want to jump to last saved step:**
        // const stepMap = {
        //   "basicDetails": 0,
        //   "founders": 1,
        //   "businessDetails": 2
        // };
        // setActiveStep(stepMap[startup.lastSavedStep] || 0);

        setMessage(
          "✅ Draft loaded successfully! You can review and edit all sections."
        );
        setOpen(true);
        setDone(1);
      }

      setOpenResumeDialog(false);
      delete window.draftData;
    } catch (error) {
      console.error("Error resuming draft:", error);
      setMessage("Error loading draft. Starting fresh.");
      setOpen(true);
      setDone(-1);
      setOpenResumeDialog(false);
    }
  };

  // Start fresh (ignore draft)
  const startFresh = () => {
    setOpenResumeDialog(false);
    setHasDraft(false);
    delete window.draftData;
  };

  const [activeStep, setActiveStep] = useState(0);
  const [isOk, setOk] = useState(false);
  const [message, setMessage] = useState("");
  const [open, setOpen] = React.useState(false);
  const vertical = "top";
  const horizontal = "center";
  const [done, setDone] = useState(null);

  const handleClose = () => {
    setOpen(false);
  };

  const [selectedFiles, setSelectedFiles] = useState({
    panFile: {},
    aadharFile: {},
    dippRecognitionNumberFile: [],
    gstNumberFile: [],
    attachments: [],
    productImages: [],
    pitchDeckDocuments: [],
    financialDocuments: [],
    patentDocuments: [],
    fundingDocuments: [],
    trlDocuments: [],
    tradeRegistrationDocuments: [],
  });

  const [fileNames, setFileNames] = useState({
    panFile: {},
    aadharFile: {},
    dippRecognitionNumberFile: [],
    gstNumberFile: [],
    attachments: [],
    submitIdeaFiles: [],
    productImages: [],
    pitchDeckDocuments: [],
    financialDocuments: [],
    patentDocuments: [],
    fundingDocuments: [],
    trlDocuments: [],
    tradeRegistrationDocuments: [],
  });

  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);
  const [initialValues, setInitialValues] = useState(SInitialValues);
  const [awardData, setAwardData] = useState(null);

  const updatedInitialValues = useMemo(
    () => ({
      ...SInitialValues,
      awardTitle: awardData?.awardTitle || SInitialValues.awardTitle,
      awardCategory: awardData?.awardCategory || SInitialValues.awardCategory,
      awardId: awardData?.awardId || SInitialValues.awardId,
      awardDomain: awardData?.awardDomain || SInitialValues.awardDomain,
    }),
    [awardData]
  );

  useEffect(() => {
    setInitialValues(updatedInitialValues);
  }, [updatedInitialValues]);

  useEffect(() => {
    if (router?.isReady && router?.query) {
      const { awardId, awardTitle, awardCategory, awardDomain } = router?.query;

      if (awardId || awardTitle || awardCategory || awardDomain) {
        setAwardData({
          awardId,
          awardTitle,
          awardCategory,
          awardDomain,
        });
      }
    }
  }, [router?.isReady, router?.query]);

  const [user, setUser] = useState(null);
  const [applicationUpdateStatus, setUApplicationUpdateStatus] = useState(null);


  // Check for existing draft on component mount
  useEffect(() => {
    if (admin?.accessToken && user?.id) {
      checkForExistingDraft();
    }
  }, [admin?.accessToken, user?.id]); // Add user.id as dependency
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log("storedUser:", parsedUser);
      setUser(parsedUser);
    }
  }, []);

  // Satish Starts
  useEffect(() => {
    async function fetchUser() {
      try {
        const userString = localStorage.getItem("user");
        const userToken = localStorage.getItem("accessToken");

        if (!userString) return;

        const userObj = JSON.parse(userString);

        if (!userObj?.id) return;

        const response = await axios.get(
          `${API}/startups/user/${userObj?.id}`,
          {
            headers: {
              Authorization: `Bearer ${userToken}`,
            },
          }
        );
        const userData = response.data;
        console.log("Fetched user data:", userData);
setCurrentStartupId(userData?.startup._id)
setUApplicationUpdateStatus(userData?.startup.status)
        if(userData?.startup?.status==="draft")
        {
          console.log("i am inside if")
                  setUser(userData);

        // Map userData.startup to initial form values
        if (userData?.startup) {
          const startup = userData.startup;

          // Prepare founders array (if missing, fallback to initial)
          const founders =
            Array.isArray(startup.founders) && startup.founders.length > 0
              ? startup.founders.map((f) => ({
                  name: f.name || "",
                  gender: f.gender || "",
                  email: f.email || "",
                  contactNumber: f.contactNumber || "",
                  residentialAddress: f.residentialAddress || "",
                }))
              : SInitialValues.founders;

          // Parse or fallback empty array for file fields stored as JSON strings (e.g. dippRecognitionNumberFile)
          const parseJsonStringArray = (arr) => {
            if (Array.isArray(arr)) {
              return arr.flatMap((item) => {
                try {
                  const parsed = JSON.parse(item);
                  return Array.isArray(parsed) ? parsed : [];
                } catch {
                  return [];
                }
              });
            }
            return [];
          };

          setInitialValues({
            startupName: startup.startupName || "",
            incorporationOrRegistrationNumber:
              startup.incorporationOrRegistrationNumber || "",
            incorporationOrRegistrationDate:
              startup.incorporationOrRegistrationDate
                ? startup.incorporationOrRegistrationDate.substring(0, 10)
                : "", // yyyy-mm-dd for date input
            dippRecognitionNumber: startup.dippRecognitionNumber || "",
            gstNumber: startup.gstNumber || "",
            email: startup.email || "",
            contactNumber: startup.contactNumber || "",
            spokName: startup.spokName || "",
            address: startup.address || "",
            pincode: startup.pincode || "",
            state: startup.state || "",
            district: startup.district || "",
            companyPan: startup.companyPan || "",
            websiteUrl: startup.websiteUrl || "",
            startupDescription: startup.startupDescription || "",
            founders: founders,
            businessDetails: {
              financials: {
                volumeOfSale: startup.businessDetails?.financials
                  ?.volumeOfSale || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                netRevenue: startup.businessDetails?.financials?.netRevenue || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                netProfit: startup.businessDetails?.financials?.netProfit || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                turnover: startup.businessDetails?.financials?.turnover || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                activeUsers: startup.businessDetails?.financials
                  ?.activeUsers || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                 employeesHired: startup.businessDetails?.financials
                  ?.employeesHired || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
              },
              financialDocuments:
                startup.businessDetails?.financialDocuments || [],
            },
            declaration: startup.declaration ?? true,
            technologyReadinessLevel: startup.technologyReadinessLevel || "",
            otherInfo: startup.otherInfo || "",
            awardTitle: startup.awardTitle || "",
            awardCategory: startup.awardCategory || "",
            awardId: startup.awardId || "",
            awardDomain: startup.awardDomain || "",
            tradeRegistrations: startup.tradeRegistrations || "",
            // Map any other needed fields here similarly
          });
        }
        }

      } catch (err) {
        console.error("Failed to fetch user data", err);
      }
    }

    fetchUser();

    // Draft loading still here
    const savedDraft = localStorage.getItem("registrationDraft");
    if (savedDraft) {
      try {
        setInitialValues(JSON.parse(savedDraft));
      } catch (err) {
        console.error("Error parsing saved draft:", err);
      }
    }
  }, []);

  // After setting user in fetchUser, parse and store DPIIT files list:
  // useEffect(() => {
  //   if (user?.startup?.dippRecognitionNumberFile?.length) {
  //     try {
  //       // Files stored as array of JSON string, flatten and parse each file list
  //       const parsed = user.startup.dippRecognitionNumberFile.flatMap(item => {
  //         try {
  //           return JSON.parse(item);
  //         } catch {
  //           return [];
  //         }
  //       });
  //       setExistingDippFiles(parsed);
  //     } catch {
  //       setExistingDippFiles([]);
  //     }
  //   }
  // }, [user]);

  useEffect(() => {
    if (user?.startup?.dippRecognitionNumberFile?.length) {
      try {
        // Files stored as array of JSON string, flatten and parse each file list
        const parsed = user.startup.dippRecognitionNumberFile.flatMap(
          (item) => {
            try {
              return JSON.parse(item);
            } catch {
              return [];
            }
          }
        );
        console.log(
          "Existing DPIIT Files:",
          user.startup.dippRecognitionNumberFile
        );

        setExistingDippFiles(user.startup.dippRecognitionNumberFile);
        setExistingPitchFiles(user.startup.pitchDeckDocuments)
        setExistingProductFiles(user.startup.productImages)
        setExistingFinancialFiles(user.startup.businessDetails.financialDocuments)


        // Console log the existing DPIIT files
        console.log("Number of DPIIT files:", parsed.length);
      } catch (error) {
        console.error("Error parsing DPIIT files:", error);
        setExistingDippFiles([]);
      }
    } else {
      console.log("No DPIIT files found or user data not available");
    }
  }, [user]);

  //Satish Ends

  const fieldStepMap = {
    email: 1,
    startupName: 1,
    incorporationOrRegistrationNumber: 1,
    dippRecognitionNumber: 1,
    gstNumber: 1,
    contactNumber: 1,
    address: 1,
    pincode: 1,
    state: 1,
    district: 1,
    companyPan: 1,
    websiteUrl: 1,
  };

  // Inside your component, create the validation schema based on current status
  const validationSchema = useMemo(
    () => getValidationSchema(applicationStatus),
    [applicationStatus]
  );

  const sformik = useFormik({
    enableReinitialize: true,
    initialValues,
    validationSchema, // Use the dynamic schema
    onSubmit: async (values, helpers) => {
      if (applicationStatus === "preview") {
        // If in preview mode, do final submit
        await handleFinalSubmit(values, helpers);
      } else {
        // Regular validation and submit logic
        const errors = await helpers.validateForm();

        if (Object.keys(errors).length > 0) {
          let errorSteps = Object.keys(errors).map(
            (field) => fieldStepMap[field]
          );
          let firstErrorStep = Math.min(...errorSteps.filter(Boolean));

          const touchedFields = {};
          Object.keys(errors).forEach((field) => {
            touchedFields[field] = true;
          });
          helpers.setTouched(touchedFields);

          setActiveStep(firstErrorStep);
          setMessage("Please fix errors in the highlighted step");
          setOpen(true);
          setDone(-1);
          return;
        }

        if (!captchaOk) {
          setMessage("Please verify captcha");
          setOpen(true);
          setDone(-1);
          return;
        }

        if (expired || (expiryDate && new Date() > expiryDate)) {
          setModalOpen(true);
          return;
        }

        // Show preview before final submit
        await handlePreview(values);
      }
    },
  });

  // const handleSaveDraft = async (values) => {
  //   if (isLoading) return;

  //   setIsLoading(true);

  //   try {
  //     const formData = new FormData();

  //     const stepNames = ["basicDetails", "founders", "businessDetails"];
  //     const currentStepName = stepNames[activeStep] || "basicDetails";

  //     formData.append("step", currentStepName);

  //     // **🔹 CLEAN VALUES BEFORE PROCESSING**
  //     const cleanedValues = { ...values };

  //     // **🔹 REMOVE PROBLEMATIC FIELDS THAT CAUSE CASTING ERRORS**
  //     delete cleanedValues.progress;
  //     delete cleanedValues.completionPercentage;
  //     delete cleanedValues._id;
  //     delete cleanedValues.__v;
  //     delete cleanedValues.createdAt;
  //     delete cleanedValues.updatedAt;
  //     delete cleanedValues.lastModified;
  //     delete cleanedValues.draftSavedAt;
  //     delete cleanedValues.declarationDate;

  //     // Clean founders array
  //     if (cleanedValues.founders && Array.isArray(cleanedValues.founders)) {
  //       cleanedValues.founders = cleanedValues.founders.filter(founder => {
  //         return (
  //           founder.name &&
  //           founder.name.trim() !== '' &&
  //           founder.gender &&
  //           ['Male', 'Female', 'Other'].includes(founder.gender) &&
  //           founder.email &&
  //           founder.email.trim() !== ''
  //         );
  //       });

  //       if (cleanedValues.founders.length === 0) {
  //         delete cleanedValues.founders;
  //       }
  //     }

  //     // **🔹 APPEND VALUES WITHOUT PROBLEMATIC FIELDS**
  //     for (let key in cleanedValues) {
  //       const value = cleanedValues[key];

  //       if (key === "founders" && Array.isArray(value)) {
  //         value.forEach((founder, index) => {
  //           for (let founderKey in founder) {
  //             if (founder[founderKey] !== '' && founder[founderKey] !== null && founder[founderKey] !== undefined) {
  //               // **🔹 SKIP FOUNDER _id FIELD**
  //               if (founderKey === '_id') continue;

  //               formData.append(
  //                 `founders[${index}][${founderKey}]`,
  //                 founder[founderKey]
  //               );
  //             }
  //           }
  //         });
  //       } else if (key === "businessDetails") {
  //         // **🔹 CLEAN BUSINESS DETAILS OBJECT**
  //         const cleanBusinessDetails = { ...value };

  //         // Remove problematic nested fields
  //         if (cleanBusinessDetails._id) delete cleanBusinessDetails._id;
  //         if (cleanBusinessDetails.__v) delete cleanBusinessDetails.__v;

  //         // Remove financialDocuments from JSON since files are handled separately
  //         if (cleanBusinessDetails.financialDocuments) {
  //           delete cleanBusinessDetails.financialDocuments;
  //         }

  //         formData.append("businessDetails", JSON.stringify(cleanBusinessDetails));
  //       } else if (value !== '' && value !== null && value !== undefined) {
  //         // **🔹 SKIP SYSTEM FIELDS AND OBJECTS THAT CAUSE ISSUES**
  //         if (typeof value === 'object' && !Array.isArray(value)) {
  //           console.log(`Skipping object field: ${key}`);
  //           continue;
  //         }

  //         formData.append(key, value);
  //       }
  //     }

  //     // **🔹 APPEND USERID ONLY ONCE**
  //     if (user?.id) {
  //       formData.append("userId", user.id);
  //     }

  //     // **🔹 APPEND FILES**
  //     for (let field in selectedFiles) {
  //       if (field === "panFile" || field === "aadharFile") continue;

  //       if (selectedFiles[field] && selectedFiles[field].length > 0) {
  //         console.log(`📎 Appending ${selectedFiles[field].length} files for field: ${field}`);

  //         selectedFiles[field].forEach((file) => {
  //           formData.append(field, file);
  //         });
  //       }
  //     }

  //     // **🔹 DEBUG: LOG WHAT'S BEING SENT**
  //     console.log('=== FormData Debug ===');
  //     for (let pair of formData.entries()) {
  //       if (pair[1] instanceof File) {
  //         console.log(`${pair[0]}: FILE - ${pair[1].name}`);
  //       } else {
  //         console.log(`${pair[0]}: ${pair[1]}`);
  //       }
  //     }
  //     console.log('=====================');

  //     const response = await axios.post(`${API}/startups/save-draft`, formData, {
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //         Authorization: `Bearer ${admin?.accessToken}`,
  //       },
  //     });

  //     if (response.data.success) {
  //       setCurrentStartupId(response.data.data.startup._id);
  //       setApplicationStatus("draft");
  //       setProgress(response.data.data.progress || {});
  //       setCompletionPercentage(response.data.data.completionPercentage || 0);

  //       setMessage("✅ Draft saved successfully!");
  //       setOpen(true);
  //       setDone(1);
  //     }
  //   } catch (error) {
  //     console.error("Error saving draft:", error);

  //     let errorMessage = "Error saving draft";
  //     if (error.response?.data?.errors) {
  //       errorMessage = Array.isArray(error.response.data.errors)
  //         ? error.response.data.errors[0]
  //         : error.response.data.errors;
  //     }

  //     setMessage(errorMessage);
  //     setOpen(true);
  //     setDone(-1);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // Preview functionality
  // const handlePreview = async (values) => {
  //   if (!currentStartupId) {
  //     setMessage("Please save as draft first before previewing");
  //     setOpen(true);
  //     setDone(-1);
  //     return;
  //   }

  //   setIsLoading(true);

  //   try {
  //     const response = await axios.put(
  //       `${API}/startups/${currentStartupId}/preview`,
  //       {},
  //       {
  //         headers: { Authorization: `Bearer ${admin?.accessToken}` },
  //       }
  //     );

  //     if (response.data.success) {
  //       setApplicationStatus("preview");
  //       setPreviewData(response.data.data.startup);
  //       setOpenPreviewDialog(true);
  //     }
  //   } catch (error) {
  //     console.error("Error in preview:", error);
  //     const errorMessages = error.response?.data?.errors || ["Error preparing preview"];
  //     setMessage(errorMessages.join(", "));
  //     setOpen(true);
  //     setDone(-1);
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

  // Preview functionality with strict validation

  // const handleSaveDraft = async (values) => {
  //   if (isLoading) return;

  //   setIsLoading(true);

  //   try {
  //     const formData = new FormData();

  //     const stepNames = ["basicDetails", "founders", "businessDetails"];
  //     const currentStepName = stepNames[activeStep] || "basicDetails";

  //     formData.append("step", currentStepName);

  //     // **🔹 CLEAN VALUES BEFORE PROCESSING**
  //     const cleanedValues = { ...values };

  //     // **🔹 REMOVE PROBLEMATIC FIELDS THAT CAUSE CASTING ERRORS**
  //     delete cleanedValues.progress;
  //     delete cleanedValues.completionPercentage;
  //     delete cleanedValues._id;
  //     delete cleanedValues.__v;
  //     delete cleanedValues.createdAt;
  //     delete cleanedValues.updatedAt;
  //     delete cleanedValues.lastModified;
  //     delete cleanedValues.draftSavedAt;
  //     delete cleanedValues.declarationDate;

  //     // Clean founders array
  //     if (cleanedValues.founders && Array.isArray(cleanedValues.founders)) {
  //       cleanedValues.founders = cleanedValues.founders.filter(founder => {
  //         return (
  //           founder.name &&
  //           founder.name.trim() !== '' &&
  //           founder.gender &&
  //           ['Male', 'Female', 'Other'].includes(founder.gender) &&
  //           founder.email &&
  //           founder.email.trim() !== ''
  //         );
  //       });

  //       if (cleanedValues.founders.length === 0) {
  //         delete cleanedValues.founders;
  //       }
  //     }

  //     // **🔹 APPEND VALUES WITHOUT PROBLEMATIC FIELDS**
  //     for (let key in cleanedValues) {
  //       const value = cleanedValues[key];

  //       if (key === "founders" && Array.isArray(value)) {
  //         value.forEach((founder, index) => {
  //           for (let founderKey in founder) {
  //             if (founder[founderKey] !== '' && founder[founderKey] !== null && founder[founderKey] !== undefined) {
  //               // **🔹 SKIP FOUNDER _id FIELD**
  //               if (founderKey === '_id') continue;

  //               formData.append(
  //                 `founders[${index}][${founderKey}]`,
  //                 founder[founderKey]
  //               );
  //             }
  //           }
  //         });
  //       } else if (key === "businessDetails") {
  //         // **🔹 CLEAN BUSINESS DETAILS OBJECT**
  //         const cleanBusinessDetails = { ...value };

  //         // Remove problematic nested fields
  //         if (cleanBusinessDetails._id) delete cleanBusinessDetails._id;
  //         if (cleanBusinessDetails.__v) delete cleanBusinessDetails.__v;

  //         // Remove financialDocuments from JSON since files are handled separately
  //         if (cleanBusinessDetails.financialDocuments) {
  //           delete cleanBusinessDetails.financialDocuments;
  //         }

  //         formData.append("businessDetails", JSON.stringify(cleanBusinessDetails));
  //       } else if (value !== '' && value !== null && value !== undefined) {
  //         // **🔹 SKIP SYSTEM FIELDS AND OBJECTS THAT CAUSE ISSUES**
  //         if (typeof value === 'object' && !Array.isArray(value)) {
  //           console.log(`Skipping object field: ${key}`);
  //           continue;
  //         }

  //         formData.append(key, value);
  //       }
  //     }

  //     // **🔹 APPEND USERID ONLY ONCE**
  //     if (user?.id) {
  //       formData.append("userId", user.id);
  //     }

  //     // **🔹 APPEND FILES**
  //     for (let field in selectedFiles) {
  //       if (field === "panFile" || field === "aadharFile") continue;

  //       if (selectedFiles[field] && selectedFiles[field].length > 0) {
  //         console.log(`📎 Appending ${selectedFiles[field].length} files for field: ${field}`);

  //         selectedFiles[field].forEach((file) => {
  //           formData.append(field, file);
  //         });
  //       }
  //     }

  //     // **🔹 DEBUG: LOG WHAT'S BEING SENT**
  //     console.log('=== FormData Debug ===');
  //     for (let pair of formData.entries()) {
  //       if (pair[1] instanceof File) {
  //         console.log(`${pair[0]}: FILE - ${pair[1].name}`);
  //       } else {
  //         console.log(`${pair[0]}: ${pair[1]}`);
  //       }
  //     }
  //     console.log('=====================');

  //     const response = await axios.post(`${API}/startups/save-draft`, formData, {
  //       headers: {
  //         "Content-Type": "multipart/form-data",
  //         Authorization: `Bearer ${admin?.accessToken}`,
  //       },
  //     });

  //     if (response.data.success) {
  //       setCurrentStartupId(response.data.data.startup._id);
  //       setApplicationStatus("draft");
  //       setProgress(response.data.data.progress || {});
  //       setCompletionPercentage(response.data.data.completionPercentage || 0);

  //       setMessage("✅ Draft saved successfully!");
  //       setOpen(true);
  //       setDone(1);
  //     }
  //   } catch (error) {
  //   console.error("Error saving draft:", error);

  //   let errorMessage = "Error saving draft";
  //   if (error.response?.data?.errors) {
  //     const errors = error.response.data.errors;
  //     errorMessage = Array.isArray(errors) ? errors[0] : errors;

  //     // Special handling for "already registered" error
  //     if (errorMessage.includes('already registered')) {
  //       setMessage("⚠️ You have already registered a startup. Only one registration per user is allowed.");
  //       setOpen(true);
  //       setDone(-1);

  //       // Optionally redirect to dashboard after showing message
  //       setTimeout(() => {
  //         // You can redirect to view existing startup or dashboard
  //         // window.location.href = '/dashboard';
  //       }, 3000);

  //       return;
  //     }
  //   }

  //   setMessage(errorMessage);
  //   setOpen(true);
  //   setDone(-1);
  // }finally {
  //     setIsLoading(false);
  //   }
  // };


// ⏳ Cutoff date
const cutoffDate = new Date("2025-12-31");
const isDisabled = new Date() > cutoffDate;
const handleUpdateDraftStatus = async (status = "draft") => {
  try {
    if (!window.confirm(`Are you sure you want to update status to "${status}"?`)) {
      return;
    }

    // 🔹 Update status
    const response = await fetch(
      `${API}/startups/${currentStartupId}/update-status`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin?.accessToken}`,
        },
        body: JSON.stringify({ status }),
      }
    );

    const result = await response.json();

    if (!result.success) {
      throw new Error(result.message || "Update failed");
    }

    setMessage(`✅ Status updated to "${status}"!`);
    setDone(1);

    // 🔹 Refresh user data after status change
    try {
      const userString = localStorage.getItem("user");
      const userToken = localStorage.getItem("accessToken");

      if (!userString || !userToken) return;

      const userObj = JSON.parse(userString);
      if (!userObj?.id) return;

      const res = await fetch(`${API}/startups/user/${userObj.id}`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      const userData = await res.json();
      console.log("Fetched user data:", userData);

      if (userData?.startup?._id) {
        setCurrentStartupId(userData.startup._id);
      }

      // ✅ Only if draft → repopulate form values
      if (userData?.startup?.status === "draft") {
        setUser(userData);

        const startup = userData.startup;

        // Prepare founders
        const founders =
          Array.isArray(startup.founders) && startup.founders.length > 0
            ? startup.founders.map((f) => ({
                name: f.name || "",
                gender: f.gender || "",
                email: f.email || "",
                contactNumber: f.contactNumber || "",
                residentialAddress: f.residentialAddress || "",
              }))
            : SInitialValues.founders;

        setInitialValues({
          startupName: startup.startupName || "",
          incorporationOrRegistrationNumber:
            startup.incorporationOrRegistrationNumber || "",
          incorporationOrRegistrationDate: startup.incorporationOrRegistrationDate
            ? startup.incorporationOrRegistrationDate.substring(0, 10)
            : "",
          dippRecognitionNumber: startup.dippRecognitionNumber || "",
          gstNumber: startup.gstNumber || "",
          email: startup.email || "",
          contactNumber: startup.contactNumber || "",
          spokName: startup.spokName || "",

          address: startup.address || "",
          pincode: startup.pincode || "",
          state: startup.state || "",
          district: startup.district || "",
          companyPan: startup.companyPan || "",
          websiteUrl: startup.websiteUrl || "",
          startupDescription: startup.startupDescription || "",
          founders,
          businessDetails: {
            financials: {
              volumeOfSale:
                startup.businessDetails?.financials?.volumeOfSale || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
              netRevenue:
                startup.businessDetails?.financials?.netRevenue || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
              netProfit:
                startup.businessDetails?.financials?.netProfit || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
              turnover:
                startup.businessDetails?.financials?.turnover || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
              activeUsers:
                startup.businessDetails?.financials?.activeUsers || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
                
                 employeesHired:
                startup.businessDetails?.financials?.employeesHired || {
                  "2022_2023": "",
                  "2023_2024": "",
                  "2024_2025": "",
                },
            },
            financialDocuments:
              startup.businessDetails?.financialDocuments || [],
          },
          declaration: startup.declaration ?? true,
          technologyReadinessLevel: startup.technologyReadinessLevel || "",
          otherInfo: startup.otherInfo || "",
          awardTitle: startup.awardTitle || "",
          awardCategory: startup.awardCategory || "",
          awardId: startup.awardId || "",
          awardDomain: startup.awardDomain || "",
          tradeRegistrations: startup.tradeRegistrations || "",
        });
      }
    } catch (err) {
      console.error("Failed to fetch user data", err);
    }

    // 🔹 Load local draft (if available)
    const savedDraft = localStorage.getItem("registrationDraft");
    if (savedDraft) {
      try {
        setInitialValues(JSON.parse(savedDraft));
      } catch (err) {
        console.error("Error parsing saved draft:", err);
      }
    }
  } catch (error) {
    console.error("Update failed:", error);
  }
};


  const handleDeleteExistingFile = async (
    index,
    fieldName,
    filename,
    startupId
  ) => {
    try {
      // Optimistically update UI before API response

      setExistingDippFiles((prev) => {
        const updated = [...prev];
        updated.splice(index, 1);
        return updated;
      });
      setSelectedFiles((prev) => ({
        ...prev,
        [fieldName]: prev[fieldName].filter(
          (file) => file.name !== filename && file !== filename
        ),
      }));

      // // Call backend API
      // await axios.delete(`${API}/startup/${startupId}/delete-document`, {
      //   data: { filename, fieldName },
      //   headers: { Authorization: `Bearer ${admin?.accessToken}` },
      // });

      // console.log(`✅ Deleted ${filename} from ${fieldName}`);
      if (
        !window.confirm(
          `Are you sure you want to delete "${filename.split("/").pop()}"?`
        )
      ) {
        return;
      }
      const response = await fetch(
        `${API}/startups/${startupId}/delete-document`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${admin?.accessToken}`,
          },
          body: JSON.stringify({
            filename: filename,
            fieldName: fieldName,
          }),
        }
      );

      const result = await response.json();

      if (result.success) {
        setMessage(`✅ File deleted successfully!`);
        setDone(1);
      } else {
        throw new Error(result.message || "Delete failed");
      }
    } catch (error) {
      console.error("Delete file failed:", error);

      // Rollback UI if deletion fails
      setSelectedFiles((prev) => ({
        ...prev,
        [fieldName]: [...prev[fieldName], { name: filename, isExisting: true }],
      }));
    }
  };

  const handleSaveDraft = async (values) => {
    if (isLoading) return;
    setIsLoading(true);

    try {
      const formData = new FormData();


       // Run validation before saving
    const errors = await sformik.validateForm();

  if (activeStep !== 1) {
  delete errors.founders;  // skip declaration error unless on last step
}

    if (activeStep !== 2) {
  delete errors.declaration;  // skip declaration error unless on last step
}

  if (Object.keys(errors).length > 0) {
  const firstErrorField = Object.keys(errors)[0];
  let firstErrorMessage = errors[firstErrorField];

  function extractNestedErrorMessage(errorValue, parentKey = "") {
    if (Array.isArray(errorValue)) {
      // For arrays (like founders)
      for (let i = 0; i < errorValue.length; i++) {
        const item = errorValue[i];
        if (item && typeof item === "object") {
          for (const key of Object.keys(item)) {
            const msg = item[key];
            if (msg) {
              return `${parentKey}${parentKey ? " " : ""} ${i+1}  ${key}: ${msg}`;
            }
          }
        } else if (typeof item === "string" && item.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}[${i}]: ${item}`;
        }
      }
    } else if (typeof errorValue === "object") {
      // For plain objects
      for (const key of Object.keys(errorValue)) {
        const val = errorValue[key];
        if (typeof val === "string" && val.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}${key}: ${val}`;
        } else if (typeof val === "object") {
          // recursive drill down
          const nestedMsg = extractNestedErrorMessage(val, `${parentKey}${parentKey ? "." : ""}${key}`);
          if (nestedMsg) return nestedMsg;
        }
      }
    } else if (typeof errorValue === "string" && errorValue.trim().length > 0) {
      return `${parentKey}: ${errorValue}`;
    }
    return null;
  }

  const detailedMessage = extractNestedErrorMessage(firstErrorMessage, firstErrorField) || firstErrorMessage;

  setMessage(`Error in ${detailedMessage}`);
  setOpen(true);
  setDone(-1);
  setIsLoading(false);
  return; // stop further submission
}



      const stepNames = ["basicDetails", "founders", "businessDetails"];
      const currentStepName = stepNames[activeStep] || "basicDetails";
      formData.append("step", currentStepName);

      // 🔹 Clean values
      const cleanedValues = { ...values };
      delete cleanedValues.progress;
      delete cleanedValues.completionPercentage;
      delete cleanedValues._id;
      delete cleanedValues.__v;
      delete cleanedValues.createdAt;
      delete cleanedValues.updatedAt;
      delete cleanedValues.lastModified;
      delete cleanedValues.draftSavedAt;
      delete cleanedValues.declarationDate;

      // 🔹 Clean founders
      if (cleanedValues.founders && Array.isArray(cleanedValues.founders)) {
        cleanedValues.founders = cleanedValues.founders.filter((founder) => {
          return (
            founder.name &&
            founder.name.trim() !== "" &&
            founder.gender &&
            ["Male", "Female", "Other"].includes(founder.gender) &&
            founder.email &&
            founder.email.trim() !== ""
          );
        });

        if (cleanedValues.founders.length === 0) {
          delete cleanedValues.founders;
        }
      }

      // 🔹 Define file fields (must be skipped in value loop)
      const fileFields = [
        "dippRecognitionNumberFile",
        "gstNumberFile",
        "attachments",
        "productImages",
        "pitchDeckDocuments",
        "financialDocuments",
        "patentDocuments",
        "fundingDocuments",
        "trlDocuments",
        "tradeRegistrationDocuments",
        "submitIdeaFiles",
      ];

      // 🔹 Append non-file values
      for (let key in cleanedValues) {
        const value = cleanedValues[key];

        // ⛔ Skip file fields here (handled later)
        if (fileFields.includes(key)) {
          continue;
        }

        if (key === "founders" && Array.isArray(value)) {
          formData.append("founders", JSON.stringify(value));
        } else if (key === "businessDetails") {
          const cleanBusinessDetails = { ...value };
          if (cleanBusinessDetails._id) delete cleanBusinessDetails._id;
          if (cleanBusinessDetails.__v) delete cleanBusinessDetails.__v;
          if (cleanBusinessDetails.financialDocuments) {
            delete cleanBusinessDetails.financialDocuments;
          }
          formData.append(
            "businessDetails",
            JSON.stringify(cleanBusinessDetails)
          );
        } else if (value !== "" && value !== null && value !== undefined) {
          if (typeof value === "object" && !Array.isArray(value)) {
            console.log(`Skipping object field: ${key}`);
            continue;
          }
          formData.append(key, value);
        }
      }

      // 🔹 Always append userId
      if (user?.id) {
        formData.append("userId", user.id);
      }

      // 🔹 Append only actual uploaded files
      for (let field in selectedFiles) {
        if (field === "panFile" || field === "aadharFile") continue;

        if (selectedFiles[field] && selectedFiles[field].length > 0) {
          console.log(
            `📎 Appending ${selectedFiles[field].length} files for field: ${field}`
          );

          selectedFiles[field].forEach((file) => {
            formData.append(field, file);
          });
        }
      }
      //     for (let field in selectedFiles) {
      //   if (field === "panFile" || field === "aadharFile") continue;

      //   if (selectedFiles[field] && selectedFiles[field].length > 0) {
      //     selectedFiles[field].forEach((file) => {
      //       if (file instanceof File) {
      //         formData.append(field, file); // upload new files
      //       }
      //     });
      //   }
      // }

      // 🔹 Debug what’s being sent
      console.log("=== FormData Debug ===");
      for (let pair of formData.entries()) {
        if (pair[1] instanceof File) {
          console.log(`${pair[0]}: FILE - ${pair[1].name}`);
        } else {
          console.log(`${pair[0]}: ${pair[1]}`);
        }
      }
      console.log("=====================");

      const response = await axios.post(
        `${API}/startups/save-draft`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${admin?.accessToken}`,
          },
        }
      );

      if (response.data.success) {
        setCurrentStartupId(response.data.data.startup._id);
        setApplicationStatus("draft");
        setProgress(response.data.data.progress || {});
        setCompletionPercentage(response.data.data.completionPercentage || 0);

        setMessage("✅ Draft saved successfully!");
        setOpen(true);
        setDone(1);
      }
    } catch (error) {
      console.error("Error saving draft:", error);

      let errorMessage = "Error saving draft";
      if (error.response?.data?.errors) {
        const errors = error.response.data.errors;
        errorMessage = Array.isArray(errors) ? errors[0] : errors;

        if (errorMessage.includes("already registered")) {
          setMessage(
            "⚠️ You have already registered a startup. Only one registration per user is allowed."
          );
          setOpen(true);
          setDone(-1);

          setTimeout(() => {
            // window.location.href = '/dashboard';
          }, 3000);

          return;
        }
      }

      setMessage(errorMessage);
      setOpen(true);
      setDone(-1);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePreview = async (values) => {
    if (!currentStartupId) {
      setMessage("Please save as draft first before previewing");
      setOpen(true);
      setDone(-1);
      return;
    }

    // **🔹 STRICT VALIDATION FOR PREVIEW**
    const errors = await sformik.validateForm();

    // Run validation before saving


  if (activeStep !== 1) {
  delete errors.founders;  // skip declaration error unless on last step
}


    if (activeStep !== 2) {
  delete errors.declaration;  // skip declaration error unless on last step
}

     if (Object.keys(errors).length > 0) {
  const firstErrorField = Object.keys(errors)[0];
  let firstErrorMessage = errors[firstErrorField];

  function extractNestedErrorMessage(errorValue, parentKey = "") {
    if (Array.isArray(errorValue)) {
      // For arrays (like founders)
      for (let i = 0; i < errorValue.length; i++) {
        const item = errorValue[i];
        if (item && typeof item === "object") {
          for (const key of Object.keys(item)) {
            const msg = item[key];
            if (msg) {
              return `${parentKey}${parentKey ? " " : ""} ${i+1}  ${key}: ${msg}`;
            }
          }
        } else if (typeof item === "string" && item.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}[${i}]: ${item}`;
        }
      }
    } else if (typeof errorValue === "object") {
      // For plain objects
      for (const key of Object.keys(errorValue)) {
        const val = errorValue[key];
        if (typeof val === "string" && val.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}${key}: ${val}`;
        } else if (typeof val === "object") {
          // recursive drill down
          const nestedMsg = extractNestedErrorMessage(val, `${parentKey}${parentKey ? "." : ""}${key}`);
          if (nestedMsg) return nestedMsg;
        }
      }
    } else if (typeof errorValue === "string" && errorValue.trim().length > 0) {
      return `${parentKey}: ${errorValue}`;
    }
    return null;
  }

  const detailedMessage = extractNestedErrorMessage(firstErrorMessage, firstErrorField) || firstErrorMessage;

  setMessage(`Error in ${detailedMessage}`);
  setOpen(true);
  setDone(-1);
  setIsLoading(false);
  return; // stop further submission
}


    // Check founders specifically
    if (!values.founders || values.founders.length === 0) {
      setMessage("At least one founder is required before preview");
      setOpen(true);
      setDone(-1);
      return;
    }

    if (Object.keys(errors).length > 0) {
      setMessage("Please complete all required fields before preview");
      setOpen(true);
      setDone(-1);
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.put(
        `${API}/startups/${currentStartupId}/preview`,
        {},
        {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        }
      );

      if (response.data.success) {
        setApplicationStatus("preview");
        setPreviewData(response.data.data.startup);
        setOpenPreviewDialog(true);
      }
    } catch (error) {
      console.error("Error in preview:", error);
      const errorMessages = error.response?.data?.errors || [
        "Error preparing preview",
      ];
      setMessage(errorMessages.join(", "));
      setOpen(true);
      setDone(-1);
    } finally {
      setIsLoading(false);
    }
  };

  // Final submit functionality
  const handleFinalSubmit = async (values, helpers) => {
    if (!currentStartupId) {
      setMessage("Please save as draft first before submitting");
      setOpen(true);
      setDone(-1);
      return;
    }
    if (!captchaOk) {
      setMessage("Please verify captcha");
      setOpen(true);
      setDone(-1);
      return;
    }
    setIsLoading(true);



    try {

      const errors = await sformik.validateForm();

    // Run validation before saving


  if (activeStep !== 1) {
  delete errors.founders;  // skip declaration error unless on last step
}


    if (activeStep !== 2) {
  delete errors.declaration;  // skip declaration error unless on last step
}

      if (Object.keys(errors).length > 0) {
  const firstErrorField = Object.keys(errors)[0];
  let firstErrorMessage = errors[firstErrorField];

  function extractNestedErrorMessage(errorValue, parentKey = "") {
    if (Array.isArray(errorValue)) {
      // For arrays (like founders)
      for (let i = 0; i < errorValue.length; i++) {
        const item = errorValue[i];
        if (item && typeof item === "object") {
          for (const key of Object.keys(item)) {
            const msg = item[key];
            if (msg) {
              return `${parentKey}${parentKey ? " " : ""} ${i+1}  ${key}: ${msg}`;
            }
          }
        } else if (typeof item === "string" && item.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}[${i}]: ${item}`;
        }
      }
    } else if (typeof errorValue === "object") {
      // For plain objects
      for (const key of Object.keys(errorValue)) {
        const val = errorValue[key];
        if (typeof val === "string" && val.trim().length > 0) {
          return `${parentKey}${parentKey ? "." : ""}${key}: ${val}`;
        } else if (typeof val === "object") {
          // recursive drill down
          const nestedMsg = extractNestedErrorMessage(val, `${parentKey}${parentKey ? "." : ""}${key}`);
          if (nestedMsg) return nestedMsg;
        }
      }
    } else if (typeof errorValue === "string" && errorValue.trim().length > 0) {
      return `${parentKey}: ${errorValue}`;
    }
    return null;
  }

  const detailedMessage = extractNestedErrorMessage(firstErrorMessage, firstErrorField) || firstErrorMessage;

  setMessage(`Error in ${detailedMessage}`);
  setOpen(true);
  setDone(-1);
  setIsLoading(false);
  return; // stop further submission
}

      const response = await axios.put(
        `${API}/startups/${currentStartupId}/submit`,
        {},
        {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        }
      );

      if (response.data.success) {
        setApplicationStatus("submitted");
        setOpenPreviewDialog(false);

        setOpen(true);
        setMessage("🎉 Application submitted successfully!");
        setDone(1);
helpers.resetForm(); // resets to initialValues instantly
  setSelectedFiles({
            panFile: {},
            aadharFile: {},
            dippRecognitionNumberFile: [],
            gstNumberFile: [],
            attachments: [],
            productImages: [],
            pitchDeckDocuments: [],
            financialDocuments: [],
            patentDocuments: [],
            fundingDocuments: [],
            trlDocuments: [],
            tradeRegistrationDocuments: [],
          });
        // Reset form after successful submission
        setTimeout(() => {
          setActiveStep(0);
          setApplicationStatus("new");
          setCurrentStartupId(null);
          setProgress({});
          setCompletionPercentage(0);
        }, 3000);
      }
    } catch (error) {
      console.error("Error in final submit:", error);
      const errorMessages = error.response?.data?.errors || [
        "Error submitting application",
      ];
      setMessage(errorMessages.join(", "));
      setOpen(true);
      setDone(-1);
    } finally {
      setIsLoading(false);
    }
  };

  const [openConfirmation, setOpenConfirmation] = useState(false);

  const handleClickOpen = () => {
    setOpenConfirmation(true);
  };

  const handleConfirm = () => {
    setOpenConfirmation(false);
    handleSaveDraft(sformik.values);
  };

  const handleCancel = () => {
    setOpenConfirmation(false);
  };

  const selectedIndustry = sformik.values.industry;
  const sectorOptions = sectorMap[selectedIndustry] || [];

  const step0Fields = [
    "awardDomain",
    "awardTitle",
    "startupName",
    "incorporationOrRegistrationNumber",
    "dippRecognitionNumber",
    "gstNumber",
    "email",
    "contactNumber",
    "address",
    "pincode",
    "state",
    "district",
    "companyPan",
    "websiteUrl",
  ];

  const getStep1Fields = () => {
    return sformik.values.founders.flatMap((_, index) => [
      `founders[${index}].name`,
      `founders[${index}].gender`,
      `founders[${index}].email`,
      `founders[${index}].contactNumber`,
      `founders[${index}].residentialAddress`,
    ]);
  };

  // const isStepValid = () => {
  //   return getStepFields().every((field) => {
  //     const val = get(sformik.values, field);
  //     const err = get(sformik.errors, field);
  //     return val && !err;
  //   });
  // };

  // const getStepFields = () => {
  //   switch (activeStep) {
  //     case 0:
  //       return step0Fields;
  //     case 1:
  //       return getStep1Fields();
  //     case 2:
  //       return getStep3Fields();
  //     default:
  //       return [];
  //   }
  // };

  // Check if all required fields for current step are valid
  // Lenient validation for draft mode
  const isStepValidForDraft = () => {
    switch (activeStep) {
      case 0: // Basic Details
        return sformik.values.startupName && sformik.values.awardDomain;
      case 1: // Founders - Always allow progression in draft mode
        return true;
      case 2: // Business Details
        return true;
      default:
        return true;
    }
  };

  // Check if all required fields for current step are valid
  const isStepValid = () => {
    // For draft mode, be more lenient
    if (applicationStatus === "draft") {
      return isStepValidForDraft();
    }

    // For preview/submit, strict validation
    return getStepFields().every((field) => {
      const val = get(sformik.values, field);
      const err = get(sformik.errors, field);
      return val && !err;
    });
  };

  // const getStepFields = () => {
  //   switch (activeStep) {
  //     case 0:
  //       return step0Fields;
  //     case 1:
  //       // Only validate founders if any exist AND not in draft mode
  //       if (applicationStatus !== 'draft' && sformik.values.founders && sformik.values.founders.length > 0) {
  //         return getStep1Fields();
  //       }
  //       return []; // No validation for empty founders in draft mode
  //     case 2:
  //       return getStep3Fields();
  //     default:
  //       return [];
  //   }
  // };

  const getStepFields = () => {
    switch (activeStep) {
      case 0:
        return step0Fields;
      case 1:
        // **🔹 ALWAYS RETURN FOUNDER FIELDS TO ENSURE STEP RENDERS**
        return getStep1Fields();
      case 2:
        return getStep3Fields();
      default:
        return [];
    }
  };

  const financialMetrics = [
    "volumeOfSale",
    "netRevenue",
    "netProfit",
    "turnover",
    "activeUsers",
  ];

  const financialYears = ["2022_2023", "2023_2024", "2024_2025"];

  const getStep3Fields = () => {
    const financialFields = financialMetrics.flatMap((metric) =>
      financialYears.map(
        (year) => `businessDetails.financials.${metric}.${year}`
      )
    );

    return [
      ...financialFields,
      // "technologyReadinessLevel",
      "tradeRegistrations",
      "otherInfo",
    ];
  };

  // const handleNext = async () => {
  //   getStepFields().forEach((field) => {
  //     sformik.setFieldTouched(field, true, false);
  //   });

  //   await sformik.validateForm();

  //   if (isStepValid()) {
  //     setActiveStep((prev) => prev + 1);
  //   } else {
  //     console.log(
  //       "Please fill in all required fields correctly before proceeding."
  //     );
  //   }
  // };

  // Handle Next click
  const handleNext = async () => {
    // For draft mode, use lenient validation
    if (applicationStatus === "draft") {
      if (isStepValidForDraft()) {
        setActiveStep((prev) => prev + 1);
      } else {
        setMessage("Please fill in the minimum required fields to continue.");
        setOpen(true);
        setDone(-1);
      }
      return;
    }

    // For preview/submit mode, use strict validation
    getStepFields().forEach((field) => {
      sformik.setFieldTouched(field, true, false);
    });

    await sformik.validateForm();

    if (isStepValid()) {
      setActiveStep((prev) => prev + 1);
    } else {
      setMessage(
        "Please fill in all required fields correctly before proceeding."
      );
      setOpen(true);
      setDone(-1);
    }
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const [isFetching, setIsFetching] = useState(false);

  const handlePincodeChange = async (e) => {
    const pincode = e.target.value;
    console.log("pincode:", pincode);
    sformik.setFieldValue("pincode", pincode);

    if (pincode.length === 6) {
      try {
        setIsFetching(true);
        const res = await axios.get(
          `https://api.postalpincode.in/pincode/${pincode}`
        );
        const data = res.data[0];

        if (data.Status === "Success" && data.PostOffice?.length > 0) {
          const state = data.PostOffice[0].State;
          const postOfficeNames = data.PostOffice.map((po) => po.Name);

          sformik.setFieldValue("state", state);
          setStateOptions([state]);
          setCityOptions(postOfficeNames);
        } else {
          setCityOptions([]);
          setStateOptions([]);
        }
      } catch (err) {
        console.error("Failed to fetch location from pincode", err);
      } finally {
        setIsFetching(false);
      }
    }
  };

  const handleFileUpload = (e, field, index = null) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const MAX_FILE_SIZE_MB = 2;
    const MAX_FILES = 3;
    const ALLOWED_TYPES = [
      "image/jpeg",
      "image/png",
      "image/jpg",
      "application/pdf",
    ];

    const validFiles = files.filter((file) => {
      const isValidType = ALLOWED_TYPES.includes(file.type);
      const isValidSize = file.size <= MAX_FILE_SIZE_MB * 1024 * 1024;

      if (!isValidType) {
        alert(
          `File "${file.name}" has an invalid file type. Only JPEG, JPG, PNG, or PDF are allowed.`
        );
        return false;
      }

      if (!isValidSize) {
        alert(`File "${file.name}" exceeds 2MB limit and will be skipped.`);
        return false;
      }

      return true;
    });

    setSelectedFiles((prev) => {
      if (field === "panFile" || field === "aadharFile") {
        const founderFiles = prev[field]?.[index] || [];
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [index]: [...founderFiles, ...validFiles].slice(0, MAX_FILES),
          },
        };
      } else {
        const existingFiles = prev[field] || [];
        return {
          ...prev,
          [field]: [...existingFiles, ...validFiles].slice(0, MAX_FILES),
        };
      }
    });

    setFileNames((prev) => {
      if (field === "panFile" || field === "aadharFile") {
        const founderNames = prev[field]?.[index] || [];
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [index]: [...founderNames, ...validFiles.map((f) => f.name)].slice(
              0,
              MAX_FILES
            ),
          },
        };
      } else {
        const existingNames = prev[field] || [];
        return {
          ...prev,
          [field]: [...existingNames, ...validFiles.map((f) => f.name)].slice(
            0,
            MAX_FILES
          ),
        };
      }
    });
  };

  const handleRemoveFile = (field, indexToRemove, founderIndex = null) => {
    setSelectedFiles((prev) => {
      if (field === "panFile" || field === "aadharFile") {
        const updatedFiles = (prev[field]?.[founderIndex] || []).filter(
          (_, idx) => idx !== indexToRemove
        );
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [founderIndex]: updatedFiles,
          },
        };
      } else {
        return {
          ...prev,
          [field]: prev[field].filter((_, idx) => idx !== indexToRemove),
        };
      }
    });

    setFileNames((prev) => {
      if (field === "panFile" || field === "aadharFile") {
        const updatedNames = (prev[field]?.[founderIndex] || []).filter(
          (_, idx) => idx !== indexToRemove
        );
        return {
          ...prev,
          [field]: {
            ...prev[field],
            [founderIndex]: updatedNames,
          },
        };
      } else {
        return {
          ...prev,
          [field]: prev[field].filter((_, idx) => idx !== indexToRemove),
        };
      }
    });
  };

  const [openDomain, setOpenDomain] = useState(false);
  const [selectedDomain, setSelectedDomain] = useState("");

  const handleDomainChange = (e) => {
    setSelectedDomain(e.target.value);
    setOpenDomain(true);
  };

  const handleDoaminConfirm = () => {
    sformik.setFieldValue("awardDomain", selectedDomain);
    sformik.setFieldValue("awardTitle", "");
    setOpenDomain(false);
  };

  const handleDomainCancel = () => {
    setSelectedDomain("");
    setOpenDomain(false);
  };

  const [openCategory, setOpenCategory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value);
    setOpenCategory(true);
  };

  const handleCategoryConfirm = () => {
    sformik.setFieldValue("awardTitle", selectedCategory);
    setOpenCategory(false);
  };

  const handleCategoryCancel = () => {
    setSelectedCategory("");
    setOpenCategory(false);
  };



  const PreviewComponent = ({ data }) => {
  if (!data) return null;

  const fy = ["2022_2023", "2023_2024", "2024_2025"];
  const financialLabels = {
    volumeOfSale: "Volume of Sale",
    netRevenue: "Net Revenue",
    netProfit: "Net Profit",
    turnover: "Turnover",
    activeUsers: "Active Users",
    customerAcquisitionCost: "Customer Acquisition Cost",
    employeesHired: "No of Employees",
    rndExpenses: "R&D Expenses",
  };

  const hasFinancials =
    data.businessDetails &&
    data.businessDetails.financials &&
    Object.keys(data.businessDetails.financials).length > 0;

  // Handle financial documents (fileSchema)
  const financialDocs =
    data.businessDetails?.financialDocuments &&
    Array.isArray(data.businessDetails.financialDocuments)
      ? data.businessDetails.financialDocuments
      : [];

  // 🔹 Define which fields use fileSchema vs string arrays
  const fileSchemaFields = [
    { key: "dippRecognitionNumberFile", label: "DPIIT Certificate" },
    { key: "productImages", label: "Product Images" },
    { key: "pitchDeckDocuments", label: "Pitch Deck Documents" },
  ];

  const stringFileFields = [
    { key: "gstNumberFile", label: "GST Document" },
    { key: "attachments", label: "Other Attachments" },
    { key: "patentDocuments", label: "Patent Documents" },
    { key: "fundingDocuments", label: "Funding Documents" },
    { key: "trlDocuments", label: "TRL Documents" },
    { key: "tradeRegistrationDocuments", label: "Trade Registration Documents" },
    { key: "submitIdeaFiles", label: "Submitted Idea Files" },
  ];

  // 🔹 Helper function to render file information
  const renderFileInfo = (file, idx, isFileSchema = false) => {
    if (isFileSchema) {
      // For fileSchema objects
      return (
        <TableRow key={idx}>
          <TableCell>
            <Box>
              <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                {file.fileOriginalName || file.fileName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {file.fileType} • {(parseInt(file.fileSize) / 1024).toFixed(1)} KB
              </Typography>
              {file.createdAt && (
                <Typography variant="caption" color="text.secondary" display="block">
                  Uploaded: {new Date(file.createdAt).toLocaleDateString()}
                </Typography>
              )}
            </Box>
          </TableCell>
        </TableRow>
      );
    } else {
      // For string arrays
      return (
        <TableRow key={idx}>
          <TableCell>{file}</TableCell>
        </TableRow>
      );
    }
  };

  return (
    <Box sx={{ maxHeight: 600, overflow: "auto" }}>
      <Typography variant="h5" gutterBottom color="primary">
        Application Preview
      </Typography>

      <Divider sx={{ mb: 3 }} />

      {/* Basic Information */}
      <Typography variant="h6" gutterBottom color="secondary">
        Basic Information
      </Typography>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table size="small">
          <TableBody>
            <TableRow>
              <TableCell>
                <strong>Status:</strong>
              </TableCell>
              <TableCell>{data.status || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Startup Name:</strong>
              </TableCell>
              <TableCell>{data.startupName || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Email:</strong>
              </TableCell>
              <TableCell>{data.email || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Contact:</strong>
              </TableCell>
              <TableCell>{data.contactNumber || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Domain:</strong>
              </TableCell>
              <TableCell>{data.awardDomain || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Category:</strong>
              </TableCell>
              <TableCell>{data.awardTitle || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Address:</strong>
              </TableCell>
              <TableCell>
                {[data.address, data.district, data.state]
                  .filter(Boolean)
                  .join(", ")}
                {data.pincode ? ` - ${data.pincode}` : ""}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Website:</strong>
              </TableCell>
              <TableCell>{data.websiteUrl || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>DPIIT/Registration No.:</strong>
              </TableCell>
              <TableCell>{data.dippRecognitionNumber || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>GST No.:</strong>
              </TableCell>
              <TableCell>{data.gstNumber || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Company PAN:</strong>
              </TableCell>
              <TableCell>{data.companyPan || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Incorporation Date:</strong>
              </TableCell>
              <TableCell>
                {data.incorporationOrRegistrationDate
                  ? new Date(
                      data.incorporationOrRegistrationDate
                    ).toLocaleDateString()
                  : "-"}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Description:</strong>
              </TableCell>
              <TableCell>{data.startupDescription || "-"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Other Info:</strong>
              </TableCell>
              <TableCell>{data.otherInfo || "-"}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Founders */}
      <Typography variant="h6" gutterBottom color="secondary">
        Founders
      </Typography>
      {Array.isArray(data.founders) && data.founders.length > 0 ? (
        data.founders.map((founder, index) => (
          <TableContainer component={Paper} key={index} sx={{ mb: 2 }}>
            <Table size="small">
              <TableBody>
                <TableRow>
                  <TableCell>
                    <strong>Founder {index + 1}:</strong>
                  </TableCell>
                  <TableCell>{founder.name || "-"}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Gender:</strong>
                  </TableCell>
                  <TableCell>{founder.gender || "-"}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Email:</strong>
                  </TableCell>
                  <TableCell>{founder.email || "-"}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Contact:</strong>
                  </TableCell>
                  <TableCell>{founder.contactNumber || "-"}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>
                    <strong>Address:</strong>
                  </TableCell>
                  <TableCell>{founder.residentialAddress || "-"}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        ))
      ) : (
        <Typography variant="body2" sx={{ mb: 2 }}>
          No founders added yet.
        </Typography>
      )}

      {/* Business Details */}
      <Typography variant="h6" gutterBottom color="secondary" sx={{ mt: 3 }}>
        Business Details
      </Typography>

      {/* Financial Metrics */}
      {hasFinancials ? (
        Object.keys(financialLabels).map((key) => {
          const row = data.businessDetails.financials?.[key];
          if (!row) return null;
          return (
            <TableContainer component={Paper} key={key} sx={{ mb: 2 }}>
              <Table size="small">
                <TableBody>
                  <TableRow>
                    <TableCell colSpan={2}>
                      <strong>{financialLabels[key]}</strong>
                    </TableCell>
                  </TableRow>
                  {fy.map((year) => (
                    <TableRow key={`${key}-${year}`}>
                      <TableCell width="40%">
                        <strong>{year.replace("_", "-")}</strong>
                      </TableCell>
                      <TableCell>{row?.[year] ?? "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          );
        })
      ) : (
        <Typography variant="body2" sx={{ mb: 2 }}>
          No financial metrics provided.
        </Typography>
      )}

      {/* Financial Documents (fileSchema) */}
      <Typography variant="subtitle1" gutterBottom sx={{ mt: 2 }}>
        Financial Documents
      </Typography>
      {financialDocs.length > 0 ? (
        <TableContainer component={Paper} sx={{ mb: 3 }}>
          <Table size="small">
            <TableBody>
              {financialDocs.map((file, idx) => renderFileInfo(file, idx, true))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant="body2" sx={{ mb: 3 }}>
          No financial documents attached.
        </Typography>
      )}

      {/* FileSchema Fields */}
      {fileSchemaFields.map(({ key, label }) => {
        const files = Array.isArray(data[key]) ? data[key] : [];
        if (!files.length) return null;
        return (
          <Box key={key} sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              {label}
            </Typography>
            <TableContainer component={Paper}>
              <Table size="small">
                <TableBody>
                  {files.map((file, idx) => renderFileInfo(file, idx, true))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      })}

      {/* String File Fields */}
      {stringFileFields.map(({ key, label }) => {
        const files = Array.isArray(data[key]) ? data[key] : [];
        if (!files.length) return null;
        return (
          <Box key={key} sx={{ mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom>
              {label}
            </Typography>
            <TableContainer component={Paper}>
              <Table size="small">
                <TableBody>
                  {files.map((file, idx) => renderFileInfo(file, idx, false))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        );
      })}
      <br></br>

      {/* Declaration */}
      <Typography variant="h6" gutterBottom color="secondary" sx={{ mt: 3 }}>
        Declaration
      </Typography>
      <TableContainer component={Paper} sx={{ mb: 3 }}>
        <Table size="small">
          <TableBody>
            <TableRow>
              <TableCell>
                <strong>Declaration Accepted:</strong>
              </TableCell>
              <TableCell>{data.declaration ? "Yes" : "No"}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Declaration Date:</strong>
              </TableCell>
              <TableCell>
                {data.declarationDate
                  ? new Date(data.declarationDate).toLocaleString()
                  : "-"}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Submitted At:</strong>
              </TableCell>
              <TableCell>
                {data.submittedAt
                  ? new Date(data.submittedAt).toLocaleString()
                  : "-"}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell>
                <strong>Last Modified:</strong>
              </TableCell>
              <TableCell>
                {data.lastModified
                  ? new Date(data.lastModified).toLocaleString()
                  : "-"}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      {/* Completion Bar */}
      {typeof data.completionPercentage === "number" && (
        <Box sx={{ mt: 2 }}>
          <Typography variant="body2" gutterBottom>
            Completion: {data.completionPercentage}%
          </Typography>
          <LinearProgress
            variant="determinate"
            value={data.completionPercentage}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>
      )}
    </Box>
  );
};


  function getStepContent(step) {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            {/* Domain Selection Field */}
           <Grid item xs={12} sm={12}>
  <FormControl
    fullWidth
    error={
      sformik.touched.awardDomain &&
      Boolean(sformik.errors.awardDomain)
    }
  >
    <InputLabel id="awardDomain">
      <span style={{ color: "red" }}>*</span>Select Domain
    </InputLabel>
    <Select
      id="awardDomain"
      name="awardDomain"
      value={sformik.values.awardDomain}
      onChange={handleDomainChange}
      onBlur={sformik.handleBlur}
    >
      <MenuItem value="">Select Domain</MenuItem>
      <MenuItem value="Health and Family Welfare">
        Health and Family Welfare
      </MenuItem>
      <MenuItem value="Social Justice and Empowerment">
        Social Justice and Empowerment
      </MenuItem>
      <MenuItem value="Power">Power</MenuItem>
      <MenuItem value="Agriculture and Farmers Welfare">
        Agriculture and Farmers Welfare
      </MenuItem>
      <MenuItem value="Financial Services">
        Financial Services
      </MenuItem>
      <MenuItem value="Tourism">Tourism</MenuItem>
      <MenuItem value="SCM">Supply Chain Management</MenuItem>
      <MenuItem value="Corporate Affairs">Corporate Affairs</MenuItem>
      <MenuItem value="Electronics and Information Technology">
        Electronics and Information Technology
      </MenuItem>
      <MenuItem value="IT & Communication">
        IT & Communication
      </MenuItem>
      <MenuItem value="Law and Justice">Law and Justice</MenuItem>
      <MenuItem value="Education">Education</MenuItem>
      <MenuItem value="Bidding and Tender">Bidding and Tender</MenuItem>
    </Select>
    {sformik.touched.awardDomain && sformik.errors.awardDomain && (
      <FormHelperText>{sformik.errors.awardDomain}</FormHelperText>
    )}
  </FormControl>
</Grid>


            {/* Category Selection Field - Only show if domain is selected */}
            {sformik.values.awardDomain &&
              (!sformik?.values?.awardTitle ? (
                // Render Select when awardTitle is null or undefined but domain is selected
                <Grid item xs={12} sm={12}>
                  <FormControl
                    fullWidth
                    error={
                      sformik.touched.awardTitle &&
                      Boolean(sformik.errors.awardTitle)
                    }
                  >
                    <InputLabel id="awardTitle">
                      <span style={{ color: "red" }}>*</span>Select Category
                    </InputLabel>
                    <Select
                      id="awardTitle"
                      name="awardTitle"
                      value={sformik.values.awardTitle}
                      error={
                        sformik.touched.awardTitle &&
                        Boolean(sformik.errors.awardTitle)
                      }
                      helperText={
                        sformik.touched.awardTitle && sformik.errors.awardTitle
                      }
                      onChange={handleCategoryChange}
                      onBlur={sformik.handleBlur}
                    >
                      <MenuItem value="">Select Category</MenuItem>

                      {/* Health & Family Welfare Categories */}
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Digital Health Profile and healthcare management">
                          Digital Health Profile and healthcare management
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Clinical Trials and Research Registry">
                          Clinical Trials and Research Registry
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Medical Device Integration and IoT security">
                          Medical Device Integration and IoT security
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Streamlined Medical Insurance & billing">
                          Streamlined Medical Insurance & billing
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Enhancing Telemedicine with Blockchain">
                          Enhancing Telemedicine with Blockchain
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Social Justice and Empowerment Categories */}
                      {sformik.values.awardDomain ===
                        "Social Justice and Empowerment" && (
                        <MenuItem value="Certification">Certification</MenuItem>
                      )}
                      {/* {sformik.values.awardDomain ===
                        "Social Justice and Empowerment" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Power Categories */}
                      {sformik.values.awardDomain === "Power" && (
                        <MenuItem value="Power efficiency">
                          Power efficiency
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Power" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Agriculture and Farmers Welfare Categories */}
                      {sformik.values.awardDomain ===
                        "Agriculture and Farmers Welfare" && (
                        <MenuItem value="Blockchain based eco system for farmers">
                          Blockchain based eco system for farmers
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Agriculture and Farmers Welfare" && (
                        <MenuItem value="Agri Food Certification for producers and consumers">
                          Agri Food Certification for producers and consumers
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain ===
                        "Agriculture and Farmers Welfare" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Financial Services Categories - FIXED: Combined both items */}
                      {sformik.values.awardDomain === "Financial Services" && (
                        <MenuItem value="Preventing Insurance Fraud">
                          Preventing Insurance Fraud
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Financial Services" && (
                        <MenuItem value="Disbursement of funds to verified MSMEs and startups">
                          Disbursement of funds to verified MSMEs and startups
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Financial Services" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Tourism Categories */}
                      {sformik.values.awardDomain === "Tourism" && (
                        <MenuItem value="India as a leading global destination by 2047">
                          India as a leading global destination by 2047
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Tourism" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* SCM Categories - FIXED: Combined both items */}
                      {sformik.values.awardDomain === "SCM" && (
                        <MenuItem value="Blockchain-Based Port Logistics and Shipment Tracking">
                          Blockchain-Based Port Logistics and Shipment Tracking
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "SCM" && (
                        <MenuItem value="Supply Chain Management – Coffee Board">
                          Supply Chain Management – Coffee Board
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "SCM" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Corporate Affairs Categories */}
                      {sformik.values.awardDomain === "Corporate Affairs" && (
                        <MenuItem value="Sustainability Provenance (CSR Reporting on a Blockchain)">
                          Sustainability Provenance (CSR Reporting on a
                          Blockchain)
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Corporate Affairs" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Electronics and Information Technology Categories */}
                      {sformik.values.awardDomain ===
                        "Electronics and Information Technology" && (
                        <MenuItem value="Leveraging blockchain for various IT solutions and e-governance services of the state">
                          Leveraging blockchain for various IT solutions and
                          e-governance services of the state
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain ===
                        "Electronics and Information Technology" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* IT & Communication Categories */}
                      {sformik.values.awardDomain === "IT & Communication" && (
                        <MenuItem value="Media & Entertainment – Streamlining royalty Payments">
                          Media & Entertainment – Streamlining royalty Payments
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "IT & Communication" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Law and Justice Categories */}
                      {sformik.values.awardDomain === "Law and Justice" && (
                        <MenuItem value="Judicial Data and Court Record Management">
                          Judicial Data and Court Record Management
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Law and Justice" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Education Categories */}
                      {sformik.values.awardDomain === "Education" && (
                        <MenuItem value="Cross-Border Education credential verification">
                          Cross-Border Education credential verification
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Education" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}

                      {/* Bidding and Tender Categories - ADDED: Missing condition */}
                      {sformik.values.awardDomain === "Bidding and Tender" && (
                        <MenuItem value="Competitive Bidding and Tender Transparency Systems">
                          Competitive Bidding and Tender Transparency Systems
                        </MenuItem>
                      )}
                      {/* {sformik.values.awardDomain === "Bidding and Tender" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )} */}
                    </Select>
                  </FormControl>
                </Grid>
              ) : (
                // Render TextField when awardTitle has a value
                <Grid item xs={12} sm={12}>
                  <TextField
                    fullWidth
                    id="awardTitle"
                    name="awardTitle"
                    // disabled
                    label={
                      <span>
                        <span style={{ color: "red" }}>*</span>
                        Selected Category
                      </span>
                    }
                    value={sformik.values.awardTitle}
                    onChange={sformik.handleChange}
                    onBlur={sformik.handleBlur}
                    error={
                      sformik.touched.awardTitle &&
                      Boolean(sformik.errors.awardTitle)
                    }
                    helperText={
                      sformik.touched.awardTitle && sformik.errors.awardTitle
                    }
                    InputProps={{
                      sx: {
                        "& input": {
                          fontWeight: "bold",
                        },
                      },
                    }}
                  />
                </Grid>
              ))}

            {/* {sformik.values.awardTitle === "Own Idea" && (
              <Grid item xs={12} sm={12}>
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<LightbulbIcon />}
                  onClick={() => setOpenIdeaModal(true)}
                >
                  Submit Idea (Optional)
                </Button>
              </Grid>
            )} */}

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                id="startupName"
                name="startupName"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Startup Name
                  </span>
                }
                value={sformik.values.startupName}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.startupName &&
                  Boolean(sformik.errors.startupName)
                }
                helperText={
                  sformik.touched.startupName && sformik.errors.startupName
                }
              />
            </Grid>

            {/* Existing Incorporation/Registration Number */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="incorporationOrRegistrationNumber"
                name="incorporationOrRegistrationNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>{" "}
                    Incorporation/Registration Number
                  </span>
                }
                value={sformik.values.incorporationOrRegistrationNumber}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.incorporationOrRegistrationNumber &&
                  Boolean(sformik.errors.incorporationOrRegistrationNumber)
                }
                helperText={
                  sformik.touched.incorporationOrRegistrationNumber &&
                  sformik.errors.incorporationOrRegistrationNumber
                }
              />
            </Grid>

            {/* New Incorporation/Registration Date */}
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="incorporationOrRegistrationDate"
                name="incorporationOrRegistrationDate"
                type="date"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>{" "}
                    Incorporation/Registration Date
                  </span>
                }
                InputLabelProps={{
                  shrink: true,
                }}
                value={sformik.values.incorporationOrRegistrationDate}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.incorporationOrRegistrationDate &&
                  Boolean(sformik.errors.incorporationOrRegistrationDate)
                }
                helperText={
                  sformik.touched.incorporationOrRegistrationDate &&
                  sformik.errors.incorporationOrRegistrationDate
                }
              />
            </Grid>

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                id="dippRecognitionNumber"
                name="dippRecognitionNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    DPIIT Recognition Number / Companies Act / Societies Act
                  </span>
                }
                value={sformik.values.dippRecognitionNumber}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.dippRecognitionNumber &&
                  Boolean(sformik.errors.dippRecognitionNumber)
                }
                helperText={
                  sformik.touched.dippRecognitionNumber &&
                  sformik.errors.dippRecognitionNumber
                }
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload DPIIT Recognition Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) =>
                      handleFileUpload(e, "dippRecognitionNumberFile")
                    }
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats: <strong>PDF, JPG, JPEG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong>.
                </Typography>
              </Box>

              {selectedFiles.dippRecognitionNumberFile?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.dippRecognitionNumberFile.map(
                    (file, index) => {
                      const fileUrl = URL.createObjectURL(file);
                      return (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 1,
                            gap: 1,
                            flexWrap: "wrap",
                          }}
                        >
                          {/* Preview image or generic icon */}
                          {file.type.startsWith("image/") ? (
                            <img
                              src={fileUrl}
                              alt="preview"
                              width={24}
                              height={24}
                              style={{ marginRight: 8 }}
                            />
                          ) : (
                            <PictureAsPdfIcon sx={{ mr: 1 }} />
                          )}

                          <Typography noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
                            {file.name}
                          </Typography>

                          {/* View button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={() => window.open(fileUrl, "_blank")}
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            View
                          </Button>

                          {/* Delete button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteIcon />}
                            color="error"
                            onClick={() =>
                              handleRemoveFile(
                                "dippRecognitionNumberFile",
                                index
                              )
                            }
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            Delete
                          </Button>
                        </Box>
                      );
                    }
                  )}
                </Box>
              )}

              {existingDippFiles.length > 0 && (
                <Button
                  variant="outlined"
                  onClick={() => setShowDippFilesDialog(true)}
                  sx={{ mt: 2 }}
                >
                  View Previous Uploaded DPIIT Recognition Files
                </Button>
              )}
            </Grid>

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                id="gstNumber"
                name="gstNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    GST Number
                  </span>
                }
                value={sformik.values.gstNumber}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.gstNumber && Boolean(sformik.errors.gstNumber)
                }
                helperText={
                  sformik.touched.gstNumber && sformik.errors.gstNumber
                }
              />
            </Grid>
            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                id="spokName"
                name="spokName"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    SPoC Name
                  </span>
                }
                value={sformik.values.spokName}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.spokName && Boolean(sformik.errors.spokName)
                }
                helperText={sformik.touched.spokName && sformik.errors.spokName}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="contactNumber"
                name="contactNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    SPoC Contact Number
                  </span>
                }
                value={sformik.values.contactNumber}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.contactNumber &&
                  Boolean(sformik.errors.contactNumber)
                }
                helperText={
                  sformik.touched.contactNumber && sformik.errors.contactNumber
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    SPoC Email
                  </span>
                }
                value={sformik.values.email}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={sformik.touched.email && Boolean(sformik.errors.email)}
                helperText={sformik.touched.email && sformik.errors.email}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                id="address"
                name="address"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Registered Office Address
                  </span>
                }
                value={sformik.values.address}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.address && Boolean(sformik.errors.address)
                }
                helperText={sformik.touched.address && sformik.errors.address}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="pincode"
                name="pincode"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Pincode
                  </span>
                }
                value={sformik.values.pincode}
                onChange={handlePincodeChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.pincode && Boolean(sformik.errors.pincode)
                }
                helperText={sformik.touched.pincode && sformik.errors.pincode}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Tooltip
                title="Select pincode number to get state and city visible"
                arrow
                placement="top"
              >
                <div>
                  <Autocomplete
                    fullWidth
                    id="state"
                    name="state"
                    options={stateOptions}
                    getOptionLabel={(option) => option}
                    value={sformik.values.state || ""}
                    onChange={(event, value) =>
                      sformik.setFieldValue("state", value)
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={
                          <span>
                            <span style={{ color: "red" }}>*</span>
                            State
                          </span>
                        }
                        disabled
                        error={
                          sformik.touched.state && Boolean(sformik.errors.state)
                        }
                        helperText={
                          sformik.touched.state && sformik.errors.state
                        }
                      />
                    )}
                  />
                </div>
              </Tooltip>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Tooltip
                title="Select pincode number to get state and city visible"
                arrow
                placement="top"
              >
                <div>
                  <Autocomplete
                    fullWidth
                    id="district"
                    name="district"
                    options={cityOptions}
                    getOptionLabel={(option) => option}
                    value={sformik.values.district || ""}
                    onChange={(e, value) =>
                      sformik.setFieldValue("district", value)
                    }
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={
                          <span>
                            <span style={{ color: "red" }}>*</span>
                            City
                          </span>
                        }
                        error={
                          sformik.touched.district &&
                          Boolean(sformik.errors.district)
                        }
                        helperText={
                          sformik.touched.district && sformik.errors.district
                        }
                      />
                    )}
                  />
                </div>
              </Tooltip>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="companyPan"
                name="companyPan"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Company PAN
                  </span>
                }
                value={sformik.values.companyPan}
                onChange={(e) => {
                  const upper = e.target.value.toUpperCase();
                  sformik.setFieldValue("companyPan", upper);
                }}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.companyPan &&
                  Boolean(sformik.errors.companyPan)
                }
                helperText={
                  sformik.touched.companyPan && sformik.errors.companyPan
                }
                inputProps={{
                  maxLength: 10,
                  style: { textTransform: "uppercase" },
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                id="websiteUrl"
                name="websiteUrl"
                label="Website URL"
                value={sformik.values.websiteUrl}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.websiteUrl &&
                  Boolean(sformik.errors.websiteUrl)
                }
                helperText={
                  sformik.touched.websiteUrl && sformik.errors.websiteUrl
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                minRows={3}
                id="startupDescription"
                name="startupDescription"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span> Product/Service
                    Description
                  </span>
                }
                value={sformik.values.startupDescription}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.startupDescription &&
                  Boolean(sformik.errors.startupDescription)
                }
                helperText={
                  sformik.touched.startupDescription &&
                  sformik.errors.startupDescription
                }
              />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="body1" color="textSecondary">
                <span style={{ color: "red" }}>*</span> Submit Pitch deck,
                Product/Service or any other relevant document
              </Typography>
            </Grid>

          <Grid item xs={12} sm={6}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload Pitch Deck Document Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) =>
                      handleFileUpload(e, "pitchDeckDocuments")
                    }
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats: <strong>PDF, JPG, JPEG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong>.
                </Typography>
              </Box>

              {selectedFiles.pitchDeckDocuments?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.pitchDeckDocuments.map(
                    (file, index) => {
                      const fileUrl = URL.createObjectURL(file);
                      return (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 1,
                            gap: 1,
                            flexWrap: "wrap",
                          }}
                        >
                          {/* Preview image or generic icon */}
                          {file.type.startsWith("image/") ? (
                            <img
                              src={fileUrl}
                              alt="preview"
                              width={24}
                              height={24}
                              style={{ marginRight: 8 }}
                            />
                          ) : (
                            <PictureAsPdfIcon sx={{ mr: 1 }} />
                          )}

                          <Typography noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
                            {file.name}
                          </Typography>

                          {/* View button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={() => window.open(fileUrl, "_blank")}
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            View
                          </Button>

                          {/* Delete button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteIcon />}
                            color="error"
                            onClick={() =>
                              handleRemoveFile(
                                "pitchDeckDocuments",
                                index
                              )
                            }
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            Delete
                          </Button>
                        </Box>
                      );
                    }
                  )}
                </Box>
              )}

              {existingPitchFiles.length > 0 && (
                <Button
                  variant="outlined"
                  onClick={() => setShowPitchFilesDialog(true)}
                  sx={{ mt: 2 }}
                >
                  View Previous Uploaded Pitch Deck Document Files
                </Button>
              )}
            </Grid>

          <Grid item xs={12} sm={6}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload Product/Service Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) =>
                      handleFileUpload(e, "productImages")
                    }
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats: <strong>PDF, JPG, JPEG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong>.
                </Typography>
              </Box>

              {selectedFiles.productImages?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.productImages.map(
                    (file, index) => {
                      const fileUrl = URL.createObjectURL(file);
                      return (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 1,
                            gap: 1,
                            flexWrap: "wrap",
                          }}
                        >
                          {/* Preview image or generic icon */}
                          {file.type.startsWith("image/") ? (
                            <img
                              src={fileUrl}
                              alt="preview"
                              width={24}
                              height={24}
                              style={{ marginRight: 8 }}
                            />
                          ) : (
                            <PictureAsPdfIcon sx={{ mr: 1 }} />
                          )}

                          <Typography noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
                            {file.name}
                          </Typography>

                          {/* View button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={() => window.open(fileUrl, "_blank")}
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            View
                          </Button>

                          {/* Delete button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteIcon />}
                            color="error"
                            onClick={() =>
                              handleRemoveFile(
                                "productImages",
                                index
                              )
                            }
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            Delete
                          </Button>
                        </Box>
                      );
                    }
                  )}
                </Box>
              )}

              {existingProductFiles.length > 0 && (
                <Button
                  variant="outlined"
                  onClick={() => setShowProductFilesDialog(true)}
                  sx={{ mt: 2 }}
                >
                  View Previous Uploaded Product/Service Files
                </Button>
              )}
            </Grid>
          </Grid>
        );

      case 1:
        return (
          <FormikProvider value={sformik}>
            <Form onSubmit={sformik.handleSubmit}>
              <FieldArray name="founders">
                {({ push, remove }) => (
                  <>
                    {sformik.values.founders.map((founder, index) => (
                      <Grid
                        container
                        spacing={3}
                        key={index}
                        sx={{
                          border: "1px solid #ccc",
                          padding: 2,
                          marginBottom: 2,
                        }}
                      >
                        <Grid item xs={12}>
                          <Typography variant="subtitle1">
                            Founder {index + 1}
                          </Typography>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            id={`founders[${index}].name`}
                            name={`founders[${index}].name`}
                            label={
                              <span>
                                <span style={{ color: "red" }}>*</span>
                                Name of the Founder
                              </span>
                            }
                            value={founder.name}
                            onChange={sformik.handleChange}
                            onBlur={sformik.handleBlur}
                            error={
                              sformik.touched.founders?.[index]?.name &&
                              Boolean(sformik.errors.founders?.[index]?.name)
                            }
                            helperText={
                              sformik.touched.founders?.[index]?.name &&
                              sformik.errors.founders?.[index]?.name
                            }
                          />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <FormControl
                            fullWidth
                            error={
                              sformik.touched.founders?.[index]?.gender &&
                              Boolean(sformik.errors.founders?.[index]?.gender)
                            }
                          >
                            <InputLabel id={`gender-label-${index}`}>
                              <span style={{ color: "red" }}>*</span>Gender
                            </InputLabel>
                            <Select
                              labelId={`gender-label-${index}`}
                              id={`founders[${index}].gender`}
                              name={`founders[${index}].gender`}
                              value={founder.gender}
                              onChange={sformik.handleChange}
                              onBlur={sformik.handleBlur}
                            >
                              <MenuItem value="">Select Gender</MenuItem>
                              <MenuItem value="Female">Female</MenuItem>
                              <MenuItem value="Male">Male</MenuItem>
                              <MenuItem value="Other">Other</MenuItem>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            id={`founders[${index}].email`}
                            name={`founders[${index}].email`}
                            label={
                              <span>
                                <span style={{ color: "red" }}>*</span>
                                Email
                              </span>
                            }
                            value={founder.email}
                            onChange={sformik.handleChange}
                            onBlur={sformik.handleBlur}
                            error={
                              sformik.touched.founders?.[index]?.email &&
                              Boolean(sformik.errors.founders?.[index]?.email)
                            }
                            helperText={
                              sformik.touched.founders?.[index]?.email &&
                              sformik.errors.founders?.[index]?.email
                            }
                          />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                          <TextField
                            fullWidth
                            id={`founders[${index}].contactNumber`}
                            name={`founders[${index}].contactNumber`}
                            label={
                              <span>
                                <span style={{ color: "red" }}>*</span>
                                Contact Number
                              </span>
                            }
                            value={founder.contactNumber}
                            onChange={sformik.handleChange}
                            onBlur={sformik.handleBlur}
                            error={
                              sformik.touched.founders?.[index]
                                ?.contactNumber &&
                              Boolean(
                                sformik.errors.founders?.[index]?.contactNumber
                              )
                            }
                            helperText={
                              sformik.touched.founders?.[index]
                                ?.contactNumber &&
                              sformik.errors.founders?.[index]?.contactNumber
                            }
                            inputProps={{ maxLength: 10 }}
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            id={`founders[${index}].residentialAddress`}
                            name={`founders[${index}].residentialAddress`}
                            label={
                              <span>
                                <span style={{ color: "red" }}>*</span>
                                Residential Address
                              </span>
                            }
                            value={founder.residentialAddress}
                            onChange={sformik.handleChange}
                            onBlur={sformik.handleBlur}
                            error={
                              sformik.touched.founders?.[index]
                                ?.residentialAddress &&
                              Boolean(
                                sformik.errors.founders?.[index]
                                  ?.residentialAddress
                              )
                            }
                            helperText={
                              sformik.touched.founders?.[index]
                                ?.residentialAddress &&
                              sformik.errors.founders?.[index]
                                ?.residentialAddress
                            }
                          />
                        </Grid>

                        <Grid item xs={12}>
                          <IconButton
                            onClick={() => remove(index)}
                            disabled={sformik.values.founders.length === 1}
                            color="error"
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Grid>
                      </Grid>
                    ))}

                    {/* 🔹 ADD THIS "Add Founder" BUTTON */}
                    <Grid container spacing={3}>
                      <Grid item xs={12}>
                        <Button
                          type="button"
                          variant="contained"
                          color="primary"
                          onClick={() =>
                            push({
                              name: "",
                              gender: "",
                              email: "",
                              contactNumber: "",
                              residentialAddress: "",
                            })
                          }
                          sx={{ mt: 2 }}
                        >
                          Add Another Founder
                        </Button>
                      </Grid>
                    </Grid>
                  </>
                )}
              </FieldArray>
            </Form>
          </FormikProvider>
        );

      case 2:
        return (
          <>
            <Grid item xs={12}>
              <Typography variant="body1" color="textSecondary" gutterBottom>
                <strong>Please Upload Financial Statements</strong> (P&L
                Statements and Balance Sheet) for:
              </Typography>
              <ul style={{ paddingLeft: "1.5rem", marginTop: 0 }}>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    FY 22-23
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    FY 23-24
                  </Typography>
                </li>
                <li>
                  <Typography variant="body2" color="textSecondary">
                    FY 24-25
                  </Typography>
                </li>
              </ul>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Combine all financial statements into a single PDF before
                uploading.
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                If your startup is <strong>less than 3 years old</strong>,
                upload all available financial statements.
              </Typography>
              <Typography variant="body2" color="textSecondary" gutterBottom>
                Startups that are <strong>less than a year old</strong> and do
                not have audited financials are <strong>exempt</strong> from
                this requirement.
              </Typography>
              <Typography variant="body2" color="textSecondary">
                In case audited financials for FY 24-25 are not available, you
                may upload{" "}
                <strong>
                  provisional statements issued by a Chartered Accountant
                </strong>
                .
              </Typography>
            </Grid>
            <br />

                <Grid item xs={12} sm={6}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload Financial Documents
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) =>
                      handleFileUpload(e, "financialDocuments")
                    }
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats: <strong>PDF, JPG, JPEG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong>.
                </Typography>
              </Box>

              {selectedFiles?.financialDocuments?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles?.financialDocuments.map(
                    (file, index) => {
                      const fileUrl = URL.createObjectURL(file);
                      return (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            mb: 1,
                            gap: 1,
                            flexWrap: "wrap",
                          }}
                        >
                          {/* Preview image or generic icon */}
                          {file.type.startsWith("image/") ? (
                            <img
                              src={fileUrl}
                              alt="preview"
                              width={24}
                              height={24}
                              style={{ marginRight: 8 }}
                            />
                          ) : (
                            <PictureAsPdfIcon sx={{ mr: 1 }} />
                          )}

                          <Typography noWrap sx={{ flexGrow: 1, minWidth: 0 }}>
                            {file.name}
                          </Typography>

                          {/* View button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<VisibilityIcon />}
                            onClick={() => window.open(fileUrl, "_blank")}
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            View
                          </Button>

                          {/* Delete button with icon + label */}
                          <Button
                            size="small"
                            variant="outlined"
                            startIcon={<DeleteIcon />}
                            color="error"
                            onClick={() =>
                              handleRemoveFile(
                                "financialDocuments",
                                index
                              )
                            }
                            sx={{ whiteSpace: "nowrap" }}
                          >
                            Delete
                          </Button>
                        </Box>
                      );
                    }
                  )}
                </Box>
              )}

              {existingFinancialFiles.length > 0 && (
                <Button
                  variant="outlined"
                  onClick={() => setShowFinancialFilesDialog(true)}
                  sx={{ mt: 2 }}
                >
                  View Previous Uploaded Financial Documents
                </Button>
              )}
            </Grid>
            <br />
            <Grid container spacing={3}>
              {[
                {
                  id: "volumeOfSale",
                  label:
                    "What is your Startups Volume of Sale for the  following Financial Years?(in Lakhs)",
                },
                {
                  id: "netRevenue",
                  label:
                    "What is your Startups Net Revenue for the following Financial Years?(in Lakhs)",
                },
                {
                  id: "netProfit",
                  label:
                    "What is your Startups Net Profit for the following Financial Years?(in Lakhs)",
                },
                {
                  id: "turnover",
                  label:
                    "What is your Startups Turnover for the following Financial Years?(in Lakhs)",
                },
                {
                  id: "activeUsers",
                  label:
                    "What are the Number of Active Users of Your Service/Product for the following Financial Years?",
                },

                {
                  id: "employeesHired",
                  label:
                    "What are the Number of Employees for the following Financial Years?",
                },
              ].map((field) => (
                <React.Fragment key={field.id}>
                  <Grid item xs={12}>
                    <span>{field.label}</span>
                  </Grid>
                  {["2022_2023", "2023_2024", "2024_2025"].map((year) => {
  const label = year.replace("_", "-"); // convert 2022_2023 → 2022-2023
  return (
    <Grid item xs={12} sm={4} key={`${field.id}-${year}`}>
      <TextField
        fullWidth
        id={`businessDetails.financials.${field.id}.${year}`}
        name={`businessDetails.financials.${field.id}.${year}`}
        label={label}   // 👈 hyphen label
        value={
          sformik.values.businessDetails.financials?.[field.id]?.[year] || ""
        }
        onChange={sformik.handleChange}
        onBlur={() => {
          sformik.setFieldTouched(
            `businessDetails.financials.${field.id}.${year}`,
            true,
            true
          );
        }}
        error={Boolean(
          sformik.touched.businessDetails?.financials?.[field.id]?.[year] &&
            sformik.errors.businessDetails?.financials?.[field.id]?.[year]
        )}
        helperText={
          sformik.touched.businessDetails?.financials?.[field.id]?.[year] &&
          sformik.errors.businessDetails?.financials?.[field.id]?.[year]
        }
      />
    </Grid>
  );
})}

                </React.Fragment>
              ))}

              {/* <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="technologyReadinessLevel"
                  name="technologyReadinessLevel"
                  label="What is the TECHNOLOGY READINESS LEVELs(TRLs) of Your Startup"
                  value={sformik.values.technologyReadinessLevel}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.technologyReadinessLevel &&
                    Boolean(sformik.errors.technologyReadinessLevel)
                  }
                  helperText={
                    sformik.touched.technologyReadinessLevel &&
                    sformik.errors.technologyReadinessLevel
                  }
                />
              </Grid> */}

              {/* Other Info (kept outside of businessDetails as per original) */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="otherInfo"
                  name="otherInfo"
                  label="Any other information you deem necessary"
                  value={sformik.values.otherInfo}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.otherInfo &&
                    Boolean(sformik.errors.otherInfo)
                  }
                  helperText={
                    sformik.touched.otherInfo && sformik.errors.otherInfo
                  }
                />
              </Grid>
            </Grid>

            {/* Declaration */}
            <Grid item xs={12}>
  <Box sx={{ 
    p: 2,
    borderRadius: 2,
    backgroundColor: 'rgba(0,0,0,0.04)',
    border: sformik.errors.declaration ? '1px solid #d32f2f' : '1px solid transparent'
  }}>
    <FormControlLabel
      control={
        <Checkbox
          checked={sformik.values.declaration}
          onChange={(e) =>
            sformik.setFieldValue("declaration", e.target.checked)
          }
          sx={{
            '&.Mui-checked': {
              color: '#1976d2'
            }
          }}
        />
      }
      label={
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Declaration *
          </Typography>
          <Typography variant="body2" sx={{ color: '#666', mt: 0.5 }}>
            I hereby declare that the information provided is true and
            correct to the best of my knowledge. I understand that any 
            misrepresentation may lead to disqualification.
          </Typography>
        </Box>
      }
      sx={{
        alignItems: 'flex-start',
        margin: 0
      }}
    />
    {sformik.touched.declaration && sformik.errors.declaration && (
      <FormHelperText error sx={{ ml: 4, mt: 1 }}>
        {sformik.errors.declaration}
      </FormHelperText>
    )}
  </Box>
</Grid>

          </>
        );

      default:
        return "Unknown step";
    }
  }

  if (expired) {
    return (
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        aria-labelledby="expiry-dialog-title"
        aria-describedby="expiry-dialog-description"
      >
        <DialogTitle id="expiry-dialog-title">Registration Closed</DialogTitle>
        <DialogContent>
          <DialogContentText id="expiry-dialog-description">
            The registration period has expired. You can no longer submit the
            form.
            {expiryDate && (
              <>
                <br />
                Registration closed on: {expiryDate.toLocaleString()}
              </>
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModalOpen(false)} autoFocus>
            Close
          </Button>
        </DialogActions>
      </Dialog>
    );
  }

  // ✅ Conditional return only after all hooks are defined
  if (!role) {
    return (
      <Box sx={{ textAlign: "center", mt: 10 }}>
        {showNoPermission ? (
          <Box sx={{ textAlign: "center", mt: 10 }}>
            <Typography variant="h5" color="error" gutterBottom>
              🚫 You are not authorized to access this page
            </Typography>
            <Typography variant="body1">
              Please <strong>login</strong> with an account to continue.
            </Typography>
          </Box>
        ) : (
          <Typography variant="h6">Checking permissions...</Typography>
        )}
      </Box>
    );
  }

  return (
    <>
      <ToastContainer />

      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical, horizontal }}
      >
        <Alert
          onClose={handleClose}
          severity={done == 1 ? "success" : "error"}
          sx={{
            width: "100%",
            color: "white",
            backgroundColor: done == 1 ? "success.light" : "error.light",
          }}
        >
          {message}
        </Alert>
      </Snackbar>

      <Box sx={{ my: 5 }}>
        <Grid container spacing={3} justifyContent="center">
          {/* Left Side - Form */}
          <Grid item xs={12} md={8}>
            <Paper
              elevation={6}
              sx={{
                width: "100%",
                p: 4,
                borderRadius: 3,
                backgroundColor: "#fdfdfd",
              }}
            >
              {/* Header with Status */}
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Typography
                  variant="h4"
                  fontWeight="bold"
                  sx={{ fontFamily: "Arial, monospace" }}
                >
                  Startup Registration
                </Typography>
                {/* <Button
  variant="outlined"
  onClick={() => handleUpdateDraftStatus("draft")}
>
Edit
</Button> */}
{console.log("applicationUpdateStatus", applicationUpdateStatus)}
{console.log("applicationUpdateStatus", applicationUpdateStatus)}

{(applicationUpdateStatus === "preview" || applicationUpdateStatus === "submitted") && (
  <Button
    variant="outlined"
    onClick={() => handleUpdateDraftStatus("draft")}
    disabled={new Date() > new Date("2025-12-31")} // disables after this date
  >
    Edit
  </Button>
)}


                {applicationStatus !== "new" && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Chip
                      label={applicationStatus.toUpperCase()}
                      color={
                        applicationStatus === "submitted"
                          ? "success"
                          : applicationStatus === "preview"
                          ? "warning"
                          : "default"
                      }
                      size="small"
                    />
                    {completionPercentage > 0 && (
                      <Typography variant="body2" color="textSecondary">
                        {completionPercentage}% Complete
                      </Typography>
                    )}
                  </Box>
                )}
              </Box>

              {/* Progress Bar */}
              {completionPercentage > 0 && (
                <Box sx={{ mb: 3 }}>
                  <LinearProgress
                    variant="determinate"
                    value={completionPercentage}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                </Box>
              )}

              <Divider sx={{ mb: 4 }} />

              {/* Stepper */}
              <Stepper activeStep={activeStep} alternativeLabel sx={{ mb: 5 }}>
                {steps.map((label) => (
                  <Step key={label}>
                    <StepLabel>{label}</StepLabel>
                  </Step>
                ))}
              </Stepper>

             {/* Step Content in Card */}
<form onSubmit={sformik.handleSubmit}>
  <Card elevation={3} sx={{ borderRadius: 2, mb: 3 }}>
    <CardContent>{getStepContent(activeStep)}</CardContent>
  </Card>

  {/* reCAPTCHA - Moved above buttons for better UX */}
  {activeStep === steps.length - 1 && applicationStatus === "preview" && (
    <Card 
      elevation={2} 
      sx={{ 
        borderRadius: 2, 
        mb: 3,
        border: '1px solid #e0e0e0',
        backgroundColor: '#fafafa'
      }}
    >
      <CardContent sx={{ py: 3 }}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          gap: 2
        }}>
          <Typography 
            variant="h6" 
            component="h3"
            sx={{ 
              color: '#333',
              fontWeight: 600,
              textAlign: 'center',
              fontSize: { xs: '1rem', sm: '1.1rem' }
            }}
          >
            Security Verification Required
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: '#666',
              textAlign: 'center',
              mb: 1,
              maxWidth: '400px'
            }}
          >
            Please complete the math verification to proceed with your submission
          </Typography>
          <Box sx={{ 
            width: '100%',
            maxWidth: '300px',
            display: 'flex',
            justifyContent: 'center'
          }}>
            <MathCaptcha onCaptchaSolved={setCaptchaOk} />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )}

  {/* Buttons */}
  <Box
    sx={{
      display: "flex",
      flexDirection: { xs: "column", sm: "row" },
      justifyContent: "space-between",
      alignItems: { xs: "stretch", sm: "center" },
      gap: 2,
      mt: 2,
      flexWrap: "wrap",
    }}
  >
    <Button
      variant="outlined"
      disabled={activeStep === 0}
      onClick={handleBack}
      sx={{ 
        minWidth: 120, 
        width: { xs: "100%", sm: "auto" },
        order: { xs: 3, sm: 1 }
      }}
    >
      Back
    </Button>

    <Box sx={{ 
      display: "flex", 
      gap: 1, 
      flexWrap: "wrap",
      justifyContent: { xs: "center", sm: "flex-end" },
      order: { xs: 1, sm: 2 },
      width: { xs: "100%", sm: "auto" }
    }}>
      <Button
        onClick={handleClickOpen}
        disabled={
          isLoading ||
          applicationStatus === "submitted" ||
          !sformik.values.startupName || // Only require startup name
          !sformik.values.awardDomain // Only require domain selection
        }
        startIcon={<SaveIcon />}
        sx={{
          minWidth: 140,
          backgroundColor: "#850407",
          color: "#fff",
          width: { xs: "100%", sm: "auto" },
          "&:hover": {
            backgroundColor: "#f57c00",
          },
          "&.Mui-disabled": {
            backgroundColor: "#ccc",
            color: "#888",
          },
        }}
      >
        {isLoading ? "Saving..." : "Save Draft"}
      </Button>

      {/* Preview Button - Show when on last step and have saved draft */}
      {activeStep === steps.length - 1 &&
        currentStartupId &&
        applicationStatus !== "submitted" && (
          <Button
            variant="outlined"
            onClick={() => handlePreview(sformik.values)}
            disabled={isLoading}
            startIcon={<PreviewIcon />}
            sx={{ 
              minWidth: 120,
              width: { xs: "100%", sm: "auto" }
            }}
          >
            {isLoading ? "Loading..." : "Preview"}
          </Button>
        )}
    </Box>

    {/* Next/Submit Button */}
    <Box sx={{ 
      order: { xs: 2, sm: 3 },
      width: { xs: "100%", sm: "auto" }
    }}>
      {activeStep < steps.length - 1 ? (
        <Button
          variant="contained"
          color="primary"
          onClick={handleNext}
          disabled={!isStepValid()}
          sx={{ width: { xs: "100%", sm: "auto" }, minWidth: 120 }}
        >
          Next
        </Button>
      ) : applicationStatus === "preview" ? (
        <Button
          variant="contained"
          color="success"
          type="submit"
          disabled={isLoading || expired || !captchaOk}
          startIcon={<SendIcon />}
          sx={{ 
            width: { xs: "100%", sm: "auto" },
            minWidth: 140,
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 600
          }}
        >
          {isLoading
            ? "Submitting..."
            : expired
            ? "Registration Closed"
            : "Final Submit"}
        </Button>
      ) : null}
    </Box>
  </Box>
</form>

            </Paper>

            {/* Footer Note */}
            <Card
              elevation={3}
              sx={{
                mt: 4,
                backgroundColor: "#fff5f5",
                borderLeft: "6px solid",
                borderColor: "error.main",
                borderRadius: 2,
              }}
            >
              {/* Add your footer content here */}
            </Card>
          </Grid>

          {/* Right Side - Instructions */}
          <Grid item xs={12} md={3}>
            <Paper
              elevation={4}
              sx={{
                p: 3,
                borderRadius: 2,
                backgroundColor: "#f5f5f5",
                height: "100%",
              }}
            >
              {/* Instructions */}
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Instructions
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <List dense disablePadding>
                {instructionsItems.map((item, index) => (
                  <ListItem
                    key={item._id || index}
                    sx={{
                      py: 1,
                      px: 0,
                      "&:hover": {
                        bgcolor: "action.hover",
                        borderRadius: 1,
                      },
                      transition: "background-color 0.2s ease",
                    }}
                  >
                    <ListItemText
                      primaryTypographyProps={{
                        fontSize: { xs: "0.85rem", md: "0.9rem" },
                        lineHeight: 1.4,
                        color: "text.primary",
                      }}
                      primary={
                        <Box
                          component="span"
                          sx={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <Box
                            component="span"
                            sx={{
                              color: "primary.main",
                              mr: 1,
                              fontSize: "1.2em",
                              lineHeight: 1,
                              mt: 0.2,
                            }}
                          >
                            •
                          </Box>
                          <Box component="span">{item.instruction}</Box>
                        </Box>
                      }
                    />
                  </ListItem>
                ))}
              </List>

              {/* Announcements */}
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Announcements
              </Typography>
              <Divider sx={{ mb: 2 }} />

              {/* Auto-scroll section */}
              <Box
                sx={{
                  height: 100,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <br />
                <br />
                <Box
                  sx={{
                    display: "inline-block",
                    animation: `${scrollUp} ${
                      isMobile ? "23s" : "23s"
                    } linear infinite`,
                    "&:hover": {
                      animationPlayState: "paused",
                    },
                  }}
                >
                  <List dense disablePadding>
                    {newsItems.map((item, index) => (
                      <ListItem
                        key={item._id || index}
                        sx={{
                          py: 1,
                          px: 0,
                          "&:hover": {
                            bgcolor: "action.hover",
                            borderRadius: 1,
                          },
                          transition: "background-color 0.2s ease",
                        }}
                      >
                        <ListItemText
                          primaryTypographyProps={{
                            fontSize: { xs: "0.85rem", md: "0.9rem" },
                            lineHeight: 1.4,
                            color: "text.primary",
                          }}
                          primary={
                            <Box
                              component="span"
                              sx={{ display: "flex", alignItems: "flex-start" }}
                            >
                              <Box
                                component="span"
                                sx={{
                                  color: "primary.main",
                                  mr: 1,
                                  fontSize: "1.2em",
                                  lineHeight: 1,
                                  mt: 0.2,
                                }}
                              >
                                •
                              </Box>
                              <Box component="span">{item.announcement}</Box>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Resume Draft Dialog */}
      <Dialog open={openResumeDialog} onClose={startFresh}>
        <DialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <RestoreIcon color="primary" />
            Resume Application
          </Box>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            We found a saved draft of your application. Would you like to
            continue from where you left off?
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={startFresh} color="secondary">
            Start Fresh
          </Button>
          <Button onClick={resumeFromDraft} color="primary" autoFocus>
            Resume Draft
          </Button>
        </DialogActions>
      </Dialog>

      {/* Save Draft Confirmation Dialog */}
      <Dialog open={openConfirmation} onClose={handleCancel}>
        <DialogTitle>Confirm Save as Draft</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to save the form as a draft? <br />
            <strong>Note:</strong> All form values will be saved, but{" "}
            <strong>uploaded files will not be saved</strong>. You will need to
            re-upload them when you continue later.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancel} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleConfirm} color="primary" autoFocus>
            Yes, Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={openPreviewDialog}
        onClose={() => setOpenPreviewDialog(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PreviewIcon color="primary" />
            Application Preview
          </Box>
        </DialogTitle>
        <DialogContent>
          <PreviewComponent data={previewData} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPreviewDialog(false)} color="secondary">
            Back to Edit
          </Button>
          <Button
            onClick={sformik.handleSubmit}
            color="success"
            variant="contained"
            disabled={isLoading}
            startIcon={<SendIcon />}
          >
            {isLoading ? "Submitting..." : "Confirm & Submit"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Idea Modal */}
      <Dialog
        open={openIdeaModal}
        onClose={() => setOpenIdeaModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Submit Your Idea</DialogTitle>
        <DialogContent>
          <TextField
            label="Your Idea"
            multiline
            rows={6}
            fullWidth
            value={ideaText}
            onChange={(e) => {
              const value = e.target.value;
              const allowed = value.replace(/[^a-zA-Z0-9\s.,\-!?'"]/g, "");
              setIdeaText(allowed);
            }}
            helperText={`${ideaText.length} / 1000`}
            error={ideaText.length > 0 && ideaText.length < 200}
            inputProps={{ maxLength: 1000 }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Innovation Aspect Ex.how Its Sclable/Innovative"
            multiline
            rows={3}
            fullWidth
            value={ideaText}
            onChange={(e) => {
              const value = e.target.value;
              const allowed = value.replace(/[^a-zA-Z0-9\s.,\-!?'"]/g, "");
              setIdeaText(allowed);
            }}
            helperText={`${ideaText.length} / 200`}
            error={ideaText.length > 0 && ideaText.length < 10}
            inputProps={{ maxLength: 200 }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Tech Stack(hyperledger/Besu)"
            multiline
            rows={2}
            fullWidth
            value={ideaText}
            onChange={(e) => {
              const value = e.target.value;
              const allowed = value.replace(/[^a-zA-Z0-9\s.,\-!?'"]/g, "");
              setIdeaText(allowed);
            }}
            helperText={`${ideaText.length} / 100`}
            error={ideaText.length > 0 && ideaText.length < 10}
            inputProps={{ maxLength: 100 }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Previous Prototypes/Funding/Awards"
            multiline
            rows={2}
            fullWidth
            value={ideaText}
            onChange={(e) => {
              const value = e.target.value;
              const allowed = value.replace(/[^a-zA-Z0-9\s.,\-!?'"]/g, "");
              setIdeaText(allowed);
            }}
            helperText={`${ideaText.length} / 100`}
            error={ideaText.length > 0 && ideaText.length < 10}
            inputProps={{ maxLength: 100 }}
            sx={{ mb: 2 }}
          />

          {/* File Upload */}
          <Button
            variant="contained"
            component="label"
            color="info"
            sx={{ mb: 1 }}
          >
            Upload Files
            <input
              type="file"
              hidden
              multiple
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) => {
                const files = Array.from(e.target.files);
                let updated = [...ideaFiles, ...files];

                if (updated.length > 3) {
                  alert("You can upload a maximum of 3 files.");
                  updated = updated.slice(0, 3);
                }

                updated = updated.filter((file) => {
                  if (file.size > 2 * 1024 * 1024) {
                    alert(`${file.name} exceeds 2MB and will be skipped.`);
                    return false;
                  }
                  return true;
                });

                setIdeaFiles(updated);
              }}
            />
          </Button>
          <Typography variant="caption" sx={{ display: "block", mb: 2 }}>
            Max 3 files. Accepted: PDF, JPEG, JPG, PNG. Max size: 2MB each.
          </Typography>

          {/* Preview files */}
          {ideaFiles.map((file, idx) => (
            <Box
              key={idx}
              sx={{ display: "flex", alignItems: "center", mb: 1 }}
            >
              {file.type.startsWith("image/") ? (
                <img
                  src={URL.createObjectURL(file)}
                  alt="preview"
                  width={40}
                  height={40}
                  style={{ marginRight: 8 }}
                  loading="lazy"
                />
              ) : (
                <PictureAsPdfIcon sx={{ mr: 1 }} />
              )}
              <Typography variant="body2">{file.name}</Typography>
              <IconButton
                size="small"
                onClick={() => {
                  setIdeaFiles((prev) => prev.filter((_, i) => i !== idx));
                }}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            </Box>
          ))}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenIdeaModal(false)}>Cancel</Button>
          <Button
            variant="contained"
            onClick={() => {
              if (ideaText && ideaText.length < 200) {
                alert("Idea must be at least 200 characters.");
                return;
              }
              sformik.setFieldValue("submitIdea", ideaText);
              sformik.setFieldValue("submitIdeaFiles", ideaFiles);
              setOpenIdeaModal(false);
            }}
          >
            Save Idea
          </Button>
        </DialogActions>
      </Dialog>

      {/* Domain Confirmation Dialog */}
      <Dialog open={openDomain} onClose={handleDoaminConfirm}>
        <DialogTitle>
          Confirm Domain Selection: <strong>{selectedDomain}</strong>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to select this domain? You won't be able to
            change it unless you refresh the page.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDomainCancel} color="error">
            Cancel
          </Button>
          <Button onClick={handleDoaminConfirm} color="primary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Category Confirmation Dialog */}
      <Dialog open={openCategory} onClose={handleCategoryConfirm}>
        <DialogTitle>
          Confirm Category Selection: <strong>{selectedCategory}</strong>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to select this Category? You won't be able to
            change it unless you refresh the page.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCategoryCancel} color="error">
            Cancel
          </Button>
          <Button onClick={handleCategoryConfirm} color="primary" autoFocus>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* DPIIT Recognition File Dialogue*/}
      <Dialog
        open={showDippFilesDialog}
        onClose={() => setShowDippFilesDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Uploaded DPIIT Recognition Files</DialogTitle>
        <DialogContent dividers>
          {existingDippFiles.length > 0 ? (
            existingDippFiles.map((fileName, idx) => {
              // Get your token - adjust based on how you store it

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                    borderBottom: "1px solid #eee",
                    pb: 1,
                  }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}
                  >
                    <DescriptionIcon sx={{ mr: 1 }} />
                    <Typography noWrap>{fileName.fileOriginalName}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() =>
                        handleViewFile(fileName.fileName, admin?.accessToken)
                      } // Changed from href
                      aria-label="View file"
                    >
                      View
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={() =>
                        handleDownload(fileName.fileName, admin?.accessToken)
                      } // Updated with token
                      aria-label="Download file"
                    >
                      Download
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() =>
                        handleDeleteExistingFile(
                          idx,
                          "dippRecognitionNumberFile",
                          fileName.fileName,
                          currentStartupId
                        )
                      }
                      aria-label="Delete file"
                      color="error"
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>
              );
            })
          ) : (
            <Typography>No files found.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowDippFilesDialog(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

       {/* PITCH File Dialogue*/}
      <Dialog
        open={showPitchFilesDialog}
        onClose={() => setShowPitchFilesDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Uploaded Pitch Deck Files</DialogTitle>
        <DialogContent dividers>
          {existingPitchFiles.length > 0 ? (
            existingPitchFiles.map((fileName, idx) => {
              // Get your token - adjust based on how you store it

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                    borderBottom: "1px solid #eee",
                    pb: 1,
                  }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}
                  >
                    <DescriptionIcon sx={{ mr: 1 }} />
                    <Typography noWrap>{fileName.fileOriginalName}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() =>
                        handleViewFile(fileName.fileName, admin?.accessToken)
                      } // Changed from href
                      aria-label="View file"
                    >
                      View
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={() =>
                        handleDownload(fileName.fileName, admin?.accessToken)
                      } // Updated with token
                      aria-label="Download file"
                    >
                      Download
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() =>
                        handleDeleteExistingFile(
                          idx,
                          "pitchDeckDocuments",
                          fileName.fileName,
                          currentStartupId
                        )
                      }
                      aria-label="Delete file"
                      color="error"
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>
              );
            })
          ) : (
            <Typography>No files found.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowPitchFilesDialog(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>


        {/* Product File Dialogue*/}
      <Dialog
        open={showProductFilesDialog}
        onClose={() => setShowProductFilesDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Uploaded Product/Service Files</DialogTitle>
        <DialogContent dividers>
          {existingProductFiles.length > 0 ? (
            existingProductFiles.map((fileName, idx) => {
              // Get your token - adjust based on how you store it

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                    borderBottom: "1px solid #eee",
                    pb: 1,
                  }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}
                  >
                    <DescriptionIcon sx={{ mr: 1 }} />
                    <Typography noWrap>{fileName.fileOriginalName}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() =>
                        handleViewFile(fileName.fileName, admin?.accessToken)
                      } // Changed from href
                      aria-label="View file"
                    >
                      View
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={() =>
                        handleDownload(fileName.fileName, admin?.accessToken)
                      } // Updated with token
                      aria-label="Download file"
                    >
                      Download
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() =>
                        handleDeleteExistingFile(
                          idx,
                          "productImages",
                          fileName.fileName,
                          currentStartupId
                        )
                      }
                      aria-label="Delete file"
                      color="error"
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>
              );
            })
          ) : (
            <Typography>No files found.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowProductFilesDialog(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Financial Documents File Dialogue*/}
      <Dialog
        open={showFinancialFilesDialog}
        onClose={() => setShowFinancialFilesDialog(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Uploaded Financial Documents </DialogTitle>
        <DialogContent dividers>
          {existingFinancialFiles.length > 0 ? (
            existingFinancialFiles.map((fileName, idx) => {
              // Get your token - adjust based on how you store it

              return (
                <Box
                  key={idx}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 1,
                    borderBottom: "1px solid #eee",
                    pb: 1,
                  }}
                >
                  <Box
                    sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}
                  >
                    <DescriptionIcon sx={{ mr: 1 }} />
                    <Typography noWrap>{fileName.fileOriginalName}</Typography>
                  </Box>

                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      size="small"
                      startIcon={<VisibilityIcon />}
                      onClick={() =>
                        handleViewFile(fileName.fileName, admin?.accessToken)
                      } // Changed from href
                      aria-label="View file"
                    >
                      View
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DownloadIcon />}
                      onClick={() =>
                        handleDownload(fileName.fileName, admin?.accessToken)
                      } // Updated with token
                      aria-label="Download file"
                    >
                      Download
                    </Button>

                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() =>
                        handleDeleteExistingFile(
                          idx,
                          "financialDocuments",
                          fileName.fileName,
                          currentStartupId
                        )
                      }
                      aria-label="Delete file"
                      color="error"
                    >
                      Delete
                    </Button>
                  </Box>
                </Box>
              );
            })
          ) : (
            <Typography>No files found.</Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowFinancialFilesDialog(false)} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}