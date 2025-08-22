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
  FormHelperText,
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
} from "@mui/material";
import { Autocomplete } from "@mui/material";
import { useFormik } from "formik";
import { FormikProvider, FieldArray, Form } from "formik";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import * as Yup from "yup";
import ReCAPTCHA from "react-google-recaptcha";
import { industryOptions } from "../../utils/industryOptions";
import { sectorMap } from "../../utils/sectorMap";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteIcon from "@mui/icons-material/Delete";
import axios from "axios";
import { API } from "../../../src/api";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import get from "lodash/get";

import LightbulbIcon from "@mui/icons-material/Lightbulb";

// Helper for validating financial year objects
function financialYearSchema() {
  return Yup.object().shape({
    "2022_2023": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .required("Required"),
    "2023_2024": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .required("Required"),
    "2024_2025": Yup.number()
      .typeError("Must be a number")
      .nullable()
      .required("Required"),
  });
}

// Letters, numbers, spaces — no special characters (for general names, sectors, addresses)
const alphaNumSpace = /^[A-Za-z0-9\s\-.,()]+$/;

// Alphanumeric — no spaces or special characters (for PAN, GST, etc.)
const alphaNumNoSpace = /^[A-Za-z0-9]+$/;



const DraftValidationSchema = Yup.object().shape({
 startupName: Yup.string()
    .max(255, "Maximum 255 characters")
    .matches(alphaNumSpace, "Invalid characters")
    .required("Startup Name is required"),

  incorporationOrRegistrationNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("Registration Number is required"),

  dippRecognitionNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("DIPP Recognition Number is required"),

  gstNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("GST Number is required"),

  industry: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Industry is required"),

  sector: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Sector is required"),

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
    .required("Website URL is required"),

});

const SvalidationSchema = Yup.object().shape({
  startupName: Yup.string()
    .max(255, "Maximum 255 characters")
    .matches(alphaNumSpace, "Invalid characters")
    .required("Startup Name is required"),

  incorporationOrRegistrationNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("Registration Number is required"),

  dippRecognitionNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("DIPP Recognition Number is required"),

  gstNumber: Yup.string()
    .max(255)
    .matches(alphaNumNoSpace, "Only alphanumeric characters allowed")
    .required("GST Number is required"),

  industry: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Industry is required"),

  sector: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Sector is required"),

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
    .required("Website URL is required"),

  founders: Yup.array().of(
    Yup.object().shape({
      name: Yup.string()
        .max(255)
        .matches(alphaNumSpace, "Invalid characters")
        .required("Name is required"),
      gender: Yup.string()
        .oneOf(["Male", "Female", "Other"], "Invalid gender")
        .required("Gender is required"),
      email: Yup.string().required("Email is required").email("Invalid email"),
      contactNumber: Yup.string()
        .required("Contact number is required")
        .matches(/^\d{10}$/, "Must be a 10-digit number"),
      residentialAddress: Yup.string()
        .max(255)
        .matches(alphaNumSpace, "Invalid characters")
        .required("Address is required"),
      panNumber: Yup.string()
        .required("PAN is required")
        .matches(/^[A-Z]{5}[0-9]{4}[A-Z]$/, "Invalid PAN"),
    })
  ),
  productOrServiceDescription: Yup.string().required("Description is required"),
  productDemoVideoUrl: Yup.string()
    .required("Demo video URL is required")
    .url("Invalid URL"),
  scalabilityDetails: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Scalability details required"),
  revenueModel: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Revenue model is required"),
  innovativenessDetails: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Innovativeness details required"),
  socialImpact: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),

  // Business Financial Details
  businessDetails: Yup.object().shape({
    financials: Yup.object().shape({
      volumeOfSale: financialYearSchema(),
      netRevenue: financialYearSchema(),
      netProfit: financialYearSchema(),
      turnover: financialYearSchema(),
      activeUsers: financialYearSchema(),
      customerAcquisitionCost: financialYearSchema(),
      employeesHired: financialYearSchema(),
      rndExpenses: financialYearSchema(),
    }),
    customerLifetimeValue: Yup.number()
      .typeError("Must be a number")
      .required("Customer Lifetime Value is required"),
  }),
  patentDetails: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),
  fundingRaised: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),
  technologyReadinessLevel: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),
  tradeRegistrations: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),
  otherInfo: Yup.string()
    .max(255)
    .matches(alphaNumSpace, "Invalid characters")
    .required("Social Impact is required"),

  // Continue similarly for remaining fields like founders, businessDetails, etc...
});

//Initial values for Startup Form
const SInitialValues = {
  // Basic Details
  startupName: "",
  incorporationOrRegistrationNumber: "",
  dippRecognitionNumber: "",
  gstNumber: "",
  industry: "",
  sector: "",
  email: "",
  contactNumber: "",
  address: "",
  pincode: "",
  state: "",
  district: "",
  companyPan: "",
  websiteUrl: "",
  founders: [
    {
      name: "",
      gender: "",
      email: "",
      contactNumber: "",
      residentialAddress: "",
      panNumber: "",
    },
  ],
  // Startup Description
  productOrServiceDescription: "",
  productDemoVideoUrl: "",
  scalabilityDetails: "",
  revenueModel: "",
  innovativenessDetails: "",
  socialImpact: "",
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
      customerAcquisitionCost: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      employeesHired: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
      rndExpenses: {
        "2022_2023": "",
        "2023_2024": "",
        "2024_2025": "",
      },
    },
    customerLifetimeValue: "",
    financialDocuments: [],
  },
  // Intellectual Property
  patentDetails: "",
  // Funding
  fundingRaised: "",
  // TRL
  technologyReadinessLevel: "",
  // Trade Registrations
  tradeRegistrations: "",
  // Additional Info
  otherInfo: "",
  awardTitle: "",
  awardCategory: "",
  awardId: "",
  awardDomain: "",

};

const steps = [
  "Startup Info",
  "Founder/CO Founder Info",
  "Startup Description",
  "Startup Business Details",
];
import { keyframes } from "@emotion/react";

// Scroll animation
const scrollUp = keyframes`
  0% { transform: translateY(0%); }
  100% { transform: translateY(-100%); }
`;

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

  const isMinLength = ideaText.trim().length >= 200;
  const [newsItems, setNewsItems] = useState([]);
  const [instructionsItems, setInstructionsItems] = useState([]);


   const [expiryDate, setExpiryDate] = useState(null);
  const [expired, setExpired] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [showNoPermission, setShowNoPermission] = useState(false);
  const { role, isAuthLoading } = useAuth();
  const router = useRouter();
 

 useEffect(() => {
  async function fetchExpiry() {
    try {
      const res = await axios.get(`${API}/expiry-date`, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${admin?.accessToken}`, // optional if your API needs it
        },
      });

      const data = res.data;

      if (data.expiryDate) {
        const exp = new Date(data.expiryDate);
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
        const res = await axios.get(`${API}/announcements`, {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        });

        if (Array.isArray(res.data)) {
          const activeAnnouncements = res.data.filter((item) => item.active);
          setNewsItems(activeAnnouncements);
        } else {
          console.error("Unexpected API response:", res.data);
        }
      } catch (err) {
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
          console.error("Error fetching announcements:", err);
        }
      }
    };

    fetchAnnouncements();
  }, [admin?.accessToken]);

  useEffect(() => {
    const fetchInstructions = async () => {
      try {
        const res = await axios.get(`${API}/instructions`, {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        });

        if (Array.isArray(res.data)) {
          const activeInstructions = res.data.filter((item) => item.active);
          setInstructionsItems(activeInstructions);
        } else {
          console.error("Unexpected API response:", res.data);
        }
      } catch (err) {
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
              router.push("/login");
            }
          } else {
            // ❌ Token was invalid or something else went wrong — force logout
            localStorage.removeItem("admin");
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
            localStorage.removeItem("userRole");
            router.push("/login");
          }
        } else {
          console.error("Error fetching instructions:", err);
        }
      }
    };

    fetchInstructions();
  }, [admin?.accessToken]);

  const [activeStep, setActiveStep] = useState(0);
  const [isOk, setOk] = useState(false);
  const [message, setMessage] = useState(""); // message to be displayed once submitted
  const [open, setOpen] = React.useState(false); // to control snackbar
  const vertical = "top";
  const horizontal = "center";
  const [done, setDone] = useState(null);

  // to control snackbar, autohides at 4 seconds
  const handleClose = () => {
    setOpen(false);
  };
  const captchaRef = useRef(null);
  const [selectedFiles, setSelectedFiles] = useState({
    panFile: {}, // changed from [] to object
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
    panFile: {}, // changed from [] to object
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

  // Dummy options for Autocomplete, replace with your actual data fetching
  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  const [initialValues, setInitialValues] = useState(SInitialValues);

  const [awardData, setAwardData] = useState(null);

  // Use useMemo to create updated initial values when awardData changes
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

  // Update the state when awardData changes
  useEffect(() => {
    setInitialValues(updatedInitialValues);
  }, [updatedInitialValues]);

  useEffect(() => {
    // Extract query parameters from the router
    if (router.isReady && router.query) {
      const { awardId, awardTitle, awardCategory, awardDomain } = router.query;

      if (awardId || awardTitle || awardCategory || awardDomain) {
        setAwardData({
          awardId,
          awardTitle,
          awardCategory,
          awardDomain,
        });
      }
    }
  }, [router.isReady, router.query]);
   const [user, setUser] = useState(null);
  useEffect(() => {
    const savedDraft = localStorage.getItem("registrationDraft");
    console.log("savedDrafts::", savedDraft);
    
 const storedUser = localStorage.getItem("user");
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      console.log("storedUser:",parsedUser)
      setUser(parsedUser);
    }
    if (savedDraft) {
      try {
        setInitialValues(JSON.parse(savedDraft));
      } catch (err) {
        console.error("Error parsing saved draft:", err);
      }
    }
  }, []);

  const fieldStepMap = {
    email: 1,
    startupName: 1,
    incorporationOrRegistrationNumber: 1,
    dippRecognitionNumber: 1,
    gstNumber: 1,
    industry: 1,
    sector: 1,
    contactNumber: 1,
    email: 1,
    address: 1,
    pincode: 1,
    state: 1,
    district: 1,
    companyPan: 1,
    websiteUrl: 1,
  };

  const fieldLabelMap = {
    startupName: "Startup Name",
    incorporationOrRegistrationNumber: "Registration Number",
    dippRecognitionNumber: "DIPP Recognition Number",
    gstNumber: "GST Number",
    industry: "Industry",
    sector: "Sector",
    email: "Email",
    contactNumber: "Contact Number",
    address: "Address",
    pincode: "PIN Code",
    state: "State",
    district: "District",
    companyPan: "Company PAN",
    websiteUrl: "Website URL",
    productOrServiceDescription: "Product/Service Description",
    productDemoVideoUrl: "Product Demo Video URL",
    scalabilityDetails: "Scalability Details",
    revenueModel: "Revenue Model",
    innovativenessDetails: "Innovativeness Details",
    socialImpact: "Social Impact",
    patentDetails: "Patent Details",
    fundingRaised: "Funding Raised",
    technologyReadinessLevel: "Technology Readiness Level",
    tradeRegistrations: "Trade Registrations",
    otherInfo: "Other Information",
    "businessDetails.customerLifetimeValue": "Customer Lifetime Value",

    // Founders array fields
    "founders[0].name": "Founder 1 Name",
    "founders[0].gender": "Founder 1 Gender",
    "founders[0].email": "Founder 1 Email",
    "founders[0].contactNumber": "Founder 1 Contact Number",
    "founders[0].residentialAddress": "Founder 1 Residential Address",
    "founders[0].panNumber": "Founder 1 PAN",
    // Repeat for multiple founders if needed...
  };

  // console.log("savedDraft::",savedDraft)
  const sformik = useFormik({
    enableReinitialize: true, // ⬅️ important to allow formik to accept new initialValues
    initialValues,
    validationSchema: SvalidationSchema,
    onSubmit: async (values, helpers) => {
      const token = captchaRef.current?.getValue();

      // Validate entire form
      const errors = await helpers.validateForm();

      if (Object.keys(errors).length > 0) {
        // Find the first step that has an error
        let errorSteps = Object.keys(errors).map(
          (field) => fieldStepMap[field]
        );
        // Filter out undefined and get minimum step number
        let firstErrorStep = Math.min(...errorSteps.filter(Boolean));

        // Mark all fields in error steps as touched to show error messages
        const touchedFields = {};
        Object.keys(errors).forEach((field) => {
          touchedFields[field] = true;
        });
        helpers.setTouched(touchedFields);

        // Move stepper to the step of first error field
        setActiveStep(firstErrorStep);

        setMessage("Please fix errors in the highlighted step");
        setOpen(true);
        setDone(-1);
        return;
      }

      if (!token || !isOk) {
        setOpen(true);
        setMessage("Please solve reCAPTCHA");
        setDone(-1);
        return;
      }

       // Check expiry on submit as well
      if (expired || (expiryDate && new Date() > expiryDate)) {
        setModalOpen(true);
        return;
      }

      try {
        const formData = new FormData();

        // Append all primitive fields from values
        for (let key in values) {
          const value = values[key];
          console.log("key::", key);
          // Handle array of objects (founders)
          if (key === "founders" && Array.isArray(value)) {
            value.forEach((founder, index) => {
              for (let founderKey in founder) {
                formData.append(
                  `founders[${index}][${founderKey}]`,
                  founder[founderKey]
                );
              }

              if (selectedFiles.panFile?.[index]) {
                selectedFiles.panFile[index].forEach((file) => {
                  formData.append(`panFile[${index}]`, file); // 👈 change here
                });
              }

              if (selectedFiles.aadharFile?.[index]) {
                selectedFiles.aadharFile[index].forEach((file) => {
                  formData.append(`aadharFile[${index}]`, file); // 👈 change here
                });
              }
            });
          }

          // Skip founders key, already handled above
          else if (key === "businessDetails") {
            // Ensure that uploaded file names are added to financialDocuments
            value.financialDocuments =
              selectedFiles["financialDocuments"]?.map((file) => file.name) ||
              [];
            formData.append("businessDetails", JSON.stringify(value));
          } else {
            formData.append(key, value);
          }
        }
        // ✅ Append userId at the end
if (user?.id) {
  formData.append("userId", user.id);
}
        values.submitIdea = Array.isArray(values.submitIdea)
          ? values.submitIdea.join(" ")
          : values.submitIdea;
        // After handling all other fields:
        if (values.submitIdea) {
          formData.append("submitIdea", values.submitIdea);
        }
        if (values.submitIdeaFiles && values.submitIdeaFiles.length > 0) {
          values.submitIdeaFiles.forEach((file) => {
            formData.append("submitIdeaFiles", file);
          });
        }
        // Attach global files (those not per-founder)
        for (let field in selectedFiles) {
          // Skip founder-based fields
          if (field === "panFile" || field === "aadharFile") continue;

          selectedFiles[field].forEach((file, i) => {
            formData.append(field, file);
          });
        }

        await axios.post(`${API}/startups`, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });

        setOpen(true);
        setMessage("Registered Successfully");
        setDone(1);

        helpers.resetForm();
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
        setFileNames("");
        setOk(false);
        captchaRef.current.reset();
        setActiveStep(0);
        sformik.resetForm(); // reset form state
        localStorage.removeItem("registrationDraft");
      } catch (error) {
        if (error.response) {
          const messages = error.response.data?.messages;
          setMessage(
            Array.isArray(messages)
              ? messages.join(", ")
              : "Registration failed. Please check your inputs."
          );
        } else if (error.request) {
          setMessage("No response from server. Please try again.");
        } else {
          setMessage("An error occurred while sending the request.");
        }

        console.error("Error submitting form", error);
        setDone(-1);
        setOpen(true);
      }
    },
  });

const [isDraft, setIsDraft] = useState(false);

//  const sformik = useFormik({
//   enableReinitialize: true,
//   initialValues,
//   // validationSchema: SvalidationSchema,
//     validationSchema: isDraft ? DraftValidationSchema : SvalidationSchema,

//   onSubmit: async (values, helpers) => {
//     const token = captchaRef.current?.getValue();
//     console.log("isDraft::", isDraft);

//     // ✅ Only validate if NOT draft
//     if (!isDraft) {
//       const errors = await helpers.validateForm();
//       if (Object.keys(errors).length > 0) {
//         let errorSteps = Object.keys(errors).map((field) => fieldStepMap[field]);
//         let firstErrorStep = Math.min(...errorSteps.filter(Boolean));

//         const touchedFields = {};
//         Object.keys(errors).forEach((field) => {
//           touchedFields[field] = true;
//         });
//         helpers.setTouched(touchedFields);

//         setActiveStep(firstErrorStep);
//         setMessage("Please fix errors in the highlighted step");
//         setOpen(true);
//         setDone(-1);
//         return;
//       }

//       if (!token || !isOk) {
//         setOpen(true);
//         setMessage("Please solve reCAPTCHA");
//         setDone(-1);
//         return;
//       }

//       if (expired || (expiryDate && new Date() > expiryDate)) {
//         setModalOpen(true);
//         return;
//       }
//     }

//     try {
//       const formData = new FormData();

//       // ✅ Append normal values
//       for (let key in values) {
//         const value = values[key];

//         if (key === "founders" && Array.isArray(value)) {
//           value.forEach((founder, index) => {
//             for (let founderKey in founder) {
//               formData.append(
//                 `founders[${index}][${founderKey}]`,
//                 founder[founderKey]
//               );
//             }

//             if (selectedFiles.panFile?.[index]) {
//               selectedFiles.panFile[index].forEach((file) =>
//                 formData.append(`panFile[${index}]`, file)
//               );
//             }

//             if (selectedFiles.aadharFile?.[index]) {
//               selectedFiles.aadharFile[index].forEach((file) =>
//                 formData.append(`aadharFile[${index}]`, file)
//               );
//             }
//           });
//         } else if (key === "businessDetails") {
//           value.financialDocuments =
//             selectedFiles["financialDocuments"]?.map((file) => file.name) || [];
//           formData.append("businessDetails", JSON.stringify(value));
//         } else if (key === "submitIdea") {
//           formData.append(
//             "submitIdea",
//             Array.isArray(value) ? value.join(" ") : value
//           );
//         } else {
//           formData.append(key, value);
//         }
//       }

//       // ✅ Handle submitIdea files
//       if (values.submitIdeaFiles?.length > 0) {
//         values.submitIdeaFiles.forEach((file) => {
//           formData.append("submitIdeaFiles", file);
//         });
//       }

//       // ✅ Global (non-founder) files
//       for (let field in selectedFiles) {
//         if (field === "panFile" || field === "aadharFile") continue;
//         selectedFiles[field].forEach((file) => {
//           formData.append(field, file);
//         });
//       }

//       // ✅ Decide endpoint: save draft or final submit
//       const endpoint = isDraft
//         ? `${API}/startups/save`
//         : `${API}/startups/submit`;

//       await axios.post(endpoint, formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });

//       setOpen(true);
//       setMessage(isDraft ? "Draft saved successfully" : "Registered successfully");
//       setDone(1);

//       // ✅ Reset only on final submit
//       if (!isDraft) {
//         helpers.resetForm();
//         setSelectedFiles({
//           panFile: {},
//           aadharFile: {},
//           dippRecognitionNumberFile: [],
//           gstNumberFile: [],
//           attachments: [],
//           productImages: [],
//           pitchDeckDocuments: [],
//           financialDocuments: [],
//           patentDocuments: [],
//           fundingDocuments: [],
//           trlDocuments: [],
//           tradeRegistrationDocuments: [],
//           submitIdeaFiles: [],
//         });
//         setFileNames("");
//         setOk(false);
//         captchaRef.current.reset();
//         setActiveStep(0);
//         sformik.resetForm();
//         localStorage.removeItem("registrationDraft");
//       }
//     } catch (error) {
//       if (error.response) {
//         const messages = error.response.data?.messages;
//         setMessage(
//           Array.isArray(messages)
//             ? messages.join(", ")
//             : "Registration failed. Please check your inputs."
//         );
//       } else if (error.request) {
//         setMessage("No response from server. Please try again.");
//       } else {
//         setMessage("An error occurred while sending the request.");
//       }

//       console.error("Error submitting form", error);
//       setDone(-1);
//       setOpen(true);
//     }
//   },
// });


  const [openConfirmation, setOpenConfirmation] = useState(false);

  const handleClickOpen = () => {
    setOpenConfirmation(true); // Show confirmation dialog
  };

  const handleConfirm = () => {
    setOpenConfirmation(false); // Close dialog
    handleSaveDraft(sformik.values); // Save the draft
  };

  const handleCancel = () => {
    setOpenConfirmation(false); // Just close dialog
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
    "industry",
    "sector",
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
      `founders[${index}].panNumber`,
    ]);
  };

  // Check if all required fields for current step are valid
  const isStepValid = () => {
    return getStepFields().every((field) => {
      const val = get(sformik.values, field);
      const err = get(sformik.errors, field);
      return val && !err;
    });
  };

  const getStep2Fields = () => [
    "productOrServiceDescription",
    "productDemoVideoUrl",
    "scalabilityDetails",
    "revenueModel",
    "innovativenessDetails",
    "socialImpact",
  ];
  const getStepFields = () => {
    switch (activeStep) {
      case 0:
        return step0Fields; // Startup Info
      case 1:
        return getStep1Fields(); // Founders
      case 2:
        return getStep2Fields(); // Startup Description
      case 3:
        return getStep3Fields(); // Business Details (you already added earlier)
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
    "customerAcquisitionCost",
    "employeesHired",
    "rndExpenses",
  ];

  const financialYears = ["2022_2023", "2023_2024", "2024_2025"];

  const getStep3Fields = () => {
    // 1. All financial metrics per year
    const financialFields = financialMetrics.flatMap((metric) =>
      financialYears.map(
        (year) => `businessDetails.financials.${metric}.${year}`
      )
    );

    // 2. Other required business details fields
    return [
      ...financialFields,
      "businessDetails.customerLifetimeValue",
      "patentDetails",
      "fundingRaised",
      "technologyReadinessLevel",
      "tradeRegistrations",
      "otherInfo",
    ];
  };
  // Handle Next click
  const handleNext = async () => {
    // Touch fields
    getStepFields().forEach((field) => {
      sformik.setFieldTouched(field, true, false);
    });

    await sformik.validateForm();

    if (isStepValid()) {
      setActiveStep((prev) => prev + 1);
    } else {
      console.log(
        "Please fill in all required fields correctly before proceeding."
      );
    }
  };

  // const handleNext = () => {
  //   setActiveStep((prevActiveStep) => prevActiveStep + 1);
  // };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  // Save draft manually (e.g., on "Save Draft" button click)
  const handleSaveDraft = (values) => {
    localStorage.setItem("registrationDraft", JSON.stringify(values));
  };

  const [isFetching, setIsFetching] = useState(false);

  // Fetch city and state from pincode
  const handlePincodeChange = async (e) => {
    const pincode = e.target.value;
    console.log("pincde:", pincode);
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

          // Set the state
          sformik.setFieldValue("state", state);
          setStateOptions([state]); // For Autocomplete

          // Set city options (Post Office Names)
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

  function getStepContent(step) {
    switch (step) {
      case 0:
        return (
          <Grid container spacing={3}>
            {/* Domain Selection Field */}
            {!sformik.values.awardDomain ? (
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
                    error={
                      sformik.touched.awardDomain &&
                      Boolean(sformik.errors.awardDomain)
                    }
                    helperText={
                      sformik.touched.awardDomain && sformik.errors.awardDomain
                    }
                    onChange={(e) => {
                      const selectedDomain = e.target.value;
                      const confirmed = window.confirm(
                        "Are you sure you want to select this domain? You won't be able to change it unless you refresh the page."
                      );
                      if (confirmed) {
                        sformik.setFieldValue("awardDomain", selectedDomain);
                        // Reset category when domain changes
                        sformik.setFieldValue("awardTitle", "");
                      }
                    }}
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
                    <MenuItem value="SCM">SCM</MenuItem>
                    <MenuItem value="Corporate Affairs">
                      Corporate Affairs
                    </MenuItem>
                    <MenuItem value="Electronics and Information Technology">
                      Electronics and Information Technology
                    </MenuItem>
                    <MenuItem value="IT & Communication">
                      IT & Communication
                    </MenuItem>
                    <MenuItem value="Law and Justice">Law and Justice</MenuItem>
                    <MenuItem value="Education">Education</MenuItem>
                    <MenuItem value="Bidding and Tender">
                      Bidding and Tender
                    </MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            ) : (
              // Show selected domain as disabled field
              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="awardDomain"
                  name="awardDomain"
                  disabled
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      Selected Domain
                    </span>
                  }
                  value={sformik.values.awardDomain}
                  InputProps={{
                    sx: {
                      "& input": {
                        fontWeight: "bold",
                      },
                    },
                  }}
                />
              </Grid>
            )}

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
                      onChange={(e) => {
                        const selectedValue = e.target.value;
                        const confirmed = window.confirm(
                          "Are you sure you want to select this category? You won't be able to change it unless you refresh the page."
                        );
                        if (confirmed) {
                          sformik.setFieldValue("awardTitle", selectedValue);
                        }
                      }}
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
                      {sformik.values.awardDomain ===
                        "Health and Family Welfare" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Social Justice and Empowerment Categories */}
                      {sformik.values.awardDomain ===
                        "Social Justice and Empowerment" && (
                        <MenuItem value="Certification">Certification</MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Social Justice and Empowerment" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Power Categories */}
                      {sformik.values.awardDomain === "Power" && (
                        <MenuItem value="Power efficiency">
                          Power efficiency
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Power" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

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
                      {sformik.values.awardDomain ===
                        "Agriculture and Farmers Welfare" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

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
                      {sformik.values.awardDomain === "Financial Services" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Tourism Categories */}
                      {sformik.values.awardDomain === "Tourism" && (
                        <MenuItem value="India as a leading global destination by 2047">
                          India as a leading global destination by 2047
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Tourism" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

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
                      {sformik.values.awardDomain === "SCM" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Corporate Affairs Categories */}
                      {sformik.values.awardDomain === "Corporate Affairs" && (
                        <MenuItem value="Sustainability Provenance (CSR Reporting on a Blockchain)">
                          Sustainability Provenance (CSR Reporting on a
                          Blockchain)
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Corporate Affairs" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Electronics and Information Technology Categories */}
                      {sformik.values.awardDomain ===
                        "Electronics and Information Technology" && (
                        <MenuItem value="Leveraging blockchain for various IT solutions and e-governance services of the state">
                          Leveraging blockchain for various IT solutions and
                          e-governance services of the state
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain ===
                        "Electronics and Information Technology" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* IT & Communication Categories */}
                      {sformik.values.awardDomain === "IT & Communication" && (
                        <MenuItem value="Media & Entertainment – Streamlining royalty Payments">
                          Media & Entertainment – Streamlining royalty Payments
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "IT & Communication" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Law and Justice Categories */}
                      {sformik.values.awardDomain === "Law and Justice" && (
                        <MenuItem value="Judicial Data and Court Record Management">
                          Judicial Data and Court Record Management
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Law and Justice" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Education Categories */}
                      {sformik.values.awardDomain === "Education" && (
                        <MenuItem value="Cross-Border Education credential verification">
                          Cross-Border Education credential verification
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Education" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}

                      {/* Bidding and Tender Categories - ADDED: Missing condition */}
                      {sformik.values.awardDomain === "Bidding and Tender" && (
                        <MenuItem value="Competitive Bidding and Tender Transparency Systems">
                          Competitive Bidding and Tender Transparency Systems
                        </MenuItem>
                      )}
                      {sformik.values.awardDomain === "Bidding and Tender" && (
                        <MenuItem value="Own Idea">Own Idea</MenuItem>
                      )}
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
                    disabled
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

            {sformik.values.awardTitle === "Own Idea" && (
              <Grid item xs={12} sm={12}>
                <Button
                  variant="outlined"
                  color="primary"
                  startIcon={<LightbulbIcon />} // Make sure this is imported
                  onClick={() => setOpenIdeaModal(true)}
                >
                  Submit Idea (Optional)
                </Button>
              </Grid>
            )}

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
            <Grid item xs={12} sm={12}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload Startup Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) => handleFileUpload(e, "attachments")}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.attachments?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.attachments.map((file, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", mb: 1 }}
                    >
                      {/* Preview if image */}
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={12}
                          height={12}
                          style={{ marginRight: 4, objectFit: "cover" }}
                          loading="lazy"
                        />
                      ) : (
                        <PictureAsPdfIcon sx={{ mr: 0 }} />
                      )}

                      <Typography variant="body2" sx={{ flexGrow: 0 }}>
                        {file.name}
                      </Typography>

                      {/* Delete button */}
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveFile("attachments", index)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={12}>
              <TextField
                fullWidth
                id="incorporationOrRegistrationNumber"
                name="incorporationOrRegistrationNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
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
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.dippRecognitionNumberFile?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.dippRecognitionNumberFile.map(
                    (file, index) => (
                      <Box
                        key={index}
                        sx={{ display: "flex", alignItems: "center", mb: 1 }}
                      >
                        {/* Preview if image */}
                        {file.type.startsWith("image/") ? (
                          <img
                            src={URL.createObjectURL(file)}
                            alt="preview"
                            width={12}
                            height={12}
                            style={{ marginRight: 4, objectFit: "cover" }}
                            loading="lazy"
                          />
                        ) : (
                          <PictureAsPdfIcon sx={{ mr: 0 }} />
                        )}

                        <Typography variant="body2" sx={{ flexGrow: 0 }}>
                          {file.name}
                        </Typography>

                        {/* Delete button */}
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleRemoveFile("dippRecognitionNumberFile", index)
                          }
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    )
                  )}
                </Box>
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
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload GST Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) => handleFileUpload(e, "gstNumberFile")}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.gstNumberFile?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.gstNumberFile.map((file, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", mb: 1 }}
                    >
                      {/* Preview if image */}
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={12}
                          height={12}
                          style={{ marginRight: 4, objectFit: "cover" }}
                          loading="lazy"
                        />
                      ) : (
                        <PictureAsPdfIcon sx={{ mr: 0 }} />
                      )}

                      <Typography variant="body2" sx={{ flexGrow: 0 }}>
                        {file.name}
                      </Typography>

                      {/* Delete button */}
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveFile("gstNumberFile", index)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl
                fullWidth
                error={
                  sformik.touched.industry && Boolean(sformik.errors.industry)
                }
              >
                <InputLabel id="industry-label">
                  <span style={{ color: "red" }}>*</span>Startup Industry
                </InputLabel>
                <Select
                  labelId="industry-label"
                  id="industry"
                  name="industry"
                  value={sformik.values.industry}
                  onChange={(e) => {
                    sformik.setFieldValue("industry", e.target.value);
                    sformik.setFieldValue("sector", ""); // Reset sector when industry changes
                  }}
                  onBlur={sformik.handleBlur}
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      Startup Industry
                    </span>
                  }
                >
                  <MenuItem value="">Select Startup Industry</MenuItem>
                  {industryOptions.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </Select>
                <FormHelperText>
                  {sformik.touched.industry && sformik.errors.industry}
                </FormHelperText>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Tooltip
                title="Select Industry to get Sector visible"
                arrow
                placement="top"
              >
                <div>
                  <FormControl
                    fullWidth
                    error={
                      sformik.touched.sector && Boolean(sformik.errors.sector)
                    }
                  >
                    <InputLabel id="sector-label">
                      <span style={{ color: "red" }}>*</span>Sector
                    </InputLabel>
                    <Select
                      labelId="sector-label"
                      id="sector"
                      name="sector"
                      value={sformik.values.sector}
                      onChange={sformik.handleChange}
                      onBlur={sformik.handleBlur}
                      label={
                        <span>
                          <span style={{ color: "red" }}>*</span>
                          Sector
                        </span>
                      }
                      disabled={!selectedIndustry}
                    >
                      <MenuItem value="">Select Sector</MenuItem>
                      {sectorOptions.map((sector, index) => (
                        <MenuItem key={index} value={sector}>
                          {sector}
                        </MenuItem>
                      ))}
                    </Select>
                    <FormHelperText>
                      {sformik.touched.sector && sformik.errors.sector}
                    </FormHelperText>
                  </FormControl>
                </div>
              </Tooltip>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                id="contactNumber"
                name="contactNumber"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Company Contact Number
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
                    Company Email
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
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Website URL
                  </span>
                }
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

                        <Grid item xs={12} sm={12}>
                          <TextField
                            fullWidth
                            id={`founders[${index}].panNumber`}
                            name={`founders[${index}].panNumber`}
                            label={
                              <span>
                                <span style={{ color: "red" }}>*</span>
                                PAN Number
                              </span>
                            }
                            value={founder.panNumber}
                            onChange={(e) => {
                              const upper = e.target.value.toUpperCase();
                              sformik.setFieldValue(
                                `founders[${index}].panNumber`,
                                upper
                              );
                            }}
                            onBlur={sformik.handleBlur}
                            error={
                              sformik.touched.founders?.[index]?.panNumber &&
                              Boolean(
                                sformik.errors.founders?.[index]?.panNumber
                              )
                            }
                            helperText={
                              sformik.touched.founders?.[index]?.panNumber &&
                              sformik.errors.founders?.[index]?.panNumber
                            }
                            inputProps={{
                              maxLength: 10,
                              style: { textTransform: "uppercase" },
                            }}
                          />
                        </Grid>

                        {/* <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              id={`founders[${index}].aadharNumber`}
              name={`founders[${index}].aadharNumber`}
              // label="*Aadhaar Number"
              label={
                <span>
                  <span style={{ color: 'red' }}>*</span>
                  Aadhaar Number
                </span>
              }
              value={founder.aadharNumber}
              onChange={sformik.handleChange}
              onBlur={sformik.handleBlur}
              error={sformik.touched.founders?.[index]?.aadharNumber && Boolean(sformik.errors.founders?.[index]?.aadharNumber)}
              helperText={sformik.touched.founders?.[index]?.aadharNumber && sformik.errors.founders?.[index]?.aadharNumber}
              inputProps={{ maxLength: 12 }}
            />
          </Grid> */}
                        <Grid item xs={12} sm={12}>
                          <Box>
                            <span style={{ color: "red" }}>*</span>
                            <Button
                              variant="contained"
                              component="label"
                              color="info"
                            >
                              Upload PAN Files
                              <input
                                type="file"
                                hidden
                                multiple
                                onChange={(e) =>
                                  handleFileUpload(e, "panFile", index)
                                } // Pass index
                              />
                            </Button>

                            {/* Instructional message */}
                            <Typography
                              variant="caption"
                              sx={{
                                color: "gray",
                                display: "block",
                                mt: 1,
                                ml: 1,
                              }}
                            >
                              You can upload a maximum of{" "}
                              <strong>3 files</strong>. Accepted formats:
                              <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                              <strong>2MB</strong> per file.
                            </Typography>
                          </Box>
                          {selectedFiles.panFile?.[index]?.length > 0 && (
                            <Box sx={{ mt: 1 }}>
                              {selectedFiles.panFile[index].map(
                                (file, fileIdx) => (
                                  <Box
                                    key={fileIdx}
                                    sx={{
                                      display: "flex",
                                      alignItems: "center",
                                      mb: 1,
                                    }}
                                  >
                                    {file.type.startsWith("image/") ? (
                                      <img
                                        src={URL.createObjectURL(file)}
                                        alt="preview"
                                        width={12}
                                        height={12}
                                        style={{
                                          marginRight: 4,
                                          objectFit: "cover",
                                        }}
                                        loading="lazy"
                                      />
                                    ) : (
                                      <PictureAsPdfIcon sx={{ mr: 0 }} />
                                    )}
                                    <Typography
                                      variant="body2"
                                      sx={{ flexGrow: 0 }}
                                    >
                                      {file.name}
                                    </Typography>
                                    <IconButton
                                      size="small"
                                      onClick={() =>
                                        handleRemoveFile(
                                          "panFile",
                                          fileIdx,
                                          index
                                        )
                                      } // Pass founder index
                                    >
                                      <DeleteIcon fontSize="small" />
                                    </IconButton>
                                  </Box>
                                )
                              )}
                            </Box>
                          )}
                        </Grid>

                        {/* <Grid item xs={12} sm={6}>
  <Box>
  <span style={{ color: 'red' }}>*</span>
    <Button variant="contained" component="label" color="info">
      Upload Aadhar Files
      <input
        type="file"
        hidden
        multiple
        onChange={(e) => handleFileUpload(e, 'aadharFile', index)} // Pass index
      />
    </Button>
  </Box>
  {selectedFiles.aadharFile?.[index]?.length > 0 && (
    <Box sx={{ mt: 1 }}>
      {selectedFiles.aadharFile[index].map((file, fileIdx) => (
        <Box key={fileIdx} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          {file.type.startsWith('image/') ? (
            <img
              src={URL.createObjectURL(file)}
              alt="preview"
              width={12}
              height={12}
              style={{ marginRight: 4, objectFit: 'cover' }}
            loading='lazy'

            />
          ) : (
            <PictureAsPdfIcon sx={{ mr: 0 }} />
          )}
          <Typography variant="body2" sx={{ flexGrow: 0 }}>
            {file.name}
          </Typography>
          <IconButton
            size="small"
            onClick={() => handleRemoveFile('aadharFile', fileIdx, index)} // Pass founder index
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </Box>
      ))}
    </Box>
  )}
</Grid> */}

                        <Grid item xs={12}>
                          <IconButton
                            onClick={() => remove(index)}
                            disabled={sformik.values.founders.length === 1}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Grid>
                      </Grid>
                    ))}

                    <Grid item xs={12}>
                      <IconButton
                        onClick={() =>
                          push({
                            name: "",
                            gender: "",
                            email: "",
                            contactNumber: "",
                            residentialAddress: "",
                            panNumber: "",
                            aadharNumber: "",
                            panFile: "",
                            aadharFile: "",
                          })
                        }
                      >
                        <PersonAddIcon />
                      </IconButton>
                    </Grid>
                  </>
                )}
              </FieldArray>
            </Form>
          </FormikProvider>
        );

      case 2:
        return (
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="productOrServiceDescription"
                name="productOrServiceDescription"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Provide the Description of your Product / Service
                  </span>
                }
                value={sformik.values.productOrServiceDescription}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.productOrServiceDescription &&
                  Boolean(sformik.errors.productOrServiceDescription)
                }
                helperText={
                  sformik.touched.productOrServiceDescription &&
                  sformik.errors.productOrServiceDescription
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                id="productDemoVideoUrl"
                name="productDemoVideoUrl"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Video about your Startup describing your product or service
                    utility and business model (Product Demonstration)
                  </span>
                }
                value={sformik.values.productDemoVideoUrl}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.productDemoVideoUrl &&
                  Boolean(sformik.errors.productDemoVideoUrl)
                }
                helperText={
                  sformik.touched.productDemoVideoUrl &&
                  sformik.errors.productDemoVideoUrl
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                id="scalabilityDetails"
                name="scalabilityDetails"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Elaborate on the scalability of your Product / Service
                  </span>
                }
                value={sformik.values.scalabilityDetails}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.scalabilityDetails &&
                  Boolean(sformik.errors.scalabilityDetails)
                }
                helperText={
                  sformik.touched.scalabilityDetails &&
                  sformik.errors.scalabilityDetails
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="revenueModel"
                name="revenueModel"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Elaborate on the Revenue model of your Product / Service
                  </span>
                }
                value={sformik.values.revenueModel}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.revenueModel &&
                  Boolean(sformik.errors.revenueModel)
                }
                helperText={
                  sformik.touched.revenueModel && sformik.errors.revenueModel
                }
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                id="innovativenessDetails"
                name="innovativenessDetails"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Elaborate on the innovativeness of your Product / Service
                  </span>
                }
                value={sformik.values.innovativenessDetails}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.innovativenessDetails &&
                  Boolean(sformik.errors.innovativenessDetails)
                }
                helperText={
                  sformik.touched.innovativenessDetails &&
                  sformik.errors.innovativenessDetails
                }
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="socialImpact"
                name="socialImpact"
                label={
                  <span>
                    <span style={{ color: "red" }}>*</span>
                    Elaborate on the social impact generated by your Startup
                  </span>
                }
                value={sformik.values.socialImpact}
                onChange={sformik.handleChange}
                onBlur={sformik.handleBlur}
                error={
                  sformik.touched.socialImpact &&
                  Boolean(sformik.errors.socialImpact)
                }
                helperText={
                  sformik.touched.socialImpact && sformik.errors.socialImpact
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
                <span style={{ color: "red" }}>*</span>
                <Button variant="contained" component="label" color="info">
                  Upload Pitch deck Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) => handleFileUpload(e, "pitchDeckDocuments")}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.pitchDeckDocuments?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.pitchDeckDocuments.map((file, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", mb: 1 }}
                    >
                      {/* Preview if image */}
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={12}
                          height={12}
                          style={{ marginRight: 4, objectFit: "cover" }}
                          loading="lazy"
                        />
                      ) : (
                        <PictureAsPdfIcon sx={{ mr: 0 }} />
                      )}

                      <Typography variant="body2" sx={{ flexGrow: 0 }}>
                        {file.name}
                      </Typography>

                      {/* Delete button */}
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemoveFile("pitchDeckDocuments", index)
                        }
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>

            <Grid item xs={12} sm={6}>
              <Box>
                <span style={{ color: "red" }}>*</span>
                <Button variant="contained" component="label" color="info">
                  Upload Product Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) => handleFileUpload(e, "productImages")}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.productImages?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.productImages.map((file, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", mb: 1 }}
                    >
                      {/* Preview if image */}
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={12}
                          height={12}
                          style={{ marginRight: 4, objectFit: "cover" }}
                          loading="lazy"
                        />
                      ) : (
                        <PictureAsPdfIcon sx={{ mr: 0 }} />
                      )}

                      <Typography variant="body2" sx={{ flexGrow: 0 }}>
                        {file.name}
                      </Typography>

                      {/* Delete button */}
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveFile("productImages", index)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>
          </Grid>
        );
      case 3:
        return (
          <>
            <Grid item xs={12}>
              <Typography variant="body1" color="textSecondary" gutterBottom>
                <span style={{ color: "red", fontWeight: "bold" }}>*</span>
                <strong>Please Upload Financial Statements</strong> (P&amp;L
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

            <Grid item xs={12} sm={12}>
              <Box>
                <Button variant="contained" component="label" color="info">
                  Upload Financials Files
                  <input
                    type="file"
                    hidden
                    multiple
                    onChange={(e) => handleFileUpload(e, "financialDocuments")}
                  />
                </Button>
                <Typography
                  variant="caption"
                  sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                >
                  You can upload a maximum of <strong>3 files</strong>. Accepted
                  formats:
                  <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                  <strong>2MB</strong> per file.
                </Typography>
              </Box>
              {selectedFiles.financialDocuments?.length > 0 && (
                <Box sx={{ mt: 1 }}>
                  {selectedFiles.financialDocuments.map((file, index) => (
                    <Box
                      key={index}
                      sx={{ display: "flex", alignItems: "center", mb: 1 }}
                    >
                      {/* Preview if image */}
                      {file.type.startsWith("image/") ? (
                        <img
                          src={URL.createObjectURL(file)}
                          alt="preview"
                          width={12}
                          height={12}
                          style={{ marginRight: 4, objectFit: "cover" }}
                          loading="lazy"
                        />
                      ) : (
                        <PictureAsPdfIcon sx={{ mr: 0 }} />
                      )}

                      <Typography variant="body2" sx={{ flexGrow: 0 }}>
                        {file.name}
                      </Typography>

                      {/* Delete button */}
                      <IconButton
                        size="small"
                        onClick={() =>
                          handleRemoveFile("financialDocuments", index)
                        }
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Box>
                  ))}
                </Box>
              )}
            </Grid>
            <br />
            <Grid container spacing={3}>
              {[
                {
                  id: "volumeOfSale",
                  label:
                    "What is your Startups Volume of Sale for the  following Financial Years?",
                },
                {
                  id: "netRevenue",
                  label:
                    "What is your Startups Net Revenue for the following Financial Years?",
                },
                {
                  id: "netProfit",
                  label:
                    "What is your Startups Net Profit for the following Financial Years?",
                },
                {
                  id: "turnover",
                  label:
                    "What is your Startups Turnover for the following Financial Years?",
                },
                {
                  id: "activeUsers",
                  label:
                    "What are the Number of Active Users of Your Service/Product for the following Financial Years?",
                },
                {
                  id: "customerAcquisitionCost",
                  label:
                    "What is the Customer Acquisition Cost for the following Financial Years?",
                },
                {
                  id: "employeesHired",
                  label:
                    "What are the Number of Employees Hired in the following Financial Years?",
                },
                {
                  id: "rndExpenses",
                  label:
                    "What have been the expenses spent on R&D,prototype development and Market Research for the following Financial Years?",
                },
              ].map((field) => (
                <React.Fragment key={field.id}>
                  <Grid item xs={12}>
                    <span style={{ color: "red" }}>*</span>
                    <span>{field.label}</span>
                  </Grid>
                  {["2022_2023", "2023_2024", "2024_2025"].map((year) => (
                    <Grid item xs={12} sm={4} key={`${field.id}-${year}`}>
                      <TextField
                        fullWidth
                        id={`businessDetails.financials.${field.id}.${year}`}
                        name={`businessDetails.financials.${field.id}.${year}`}
                        label={`${year}`}
                        value={
                          sformik.values.businessDetails.financials?.[
                            field.id
                          ]?.[year] || ""
                        }
                        onChange={sformik.handleChange}
                        onBlur={() => {
                          sformik.setFieldTouched(
                            `businessDetails.financials.${field.id}.${year}`,
                            true,
                            true // validate immediately
                          );
                        }}
                        error={Boolean(
                          sformik.touched.businessDetails?.financials?.[
                            field.id
                          ]?.[year] &&
                            sformik.errors.businessDetails?.financials?.[
                              field.id
                            ]?.[year]
                        )}
                        helperText={
                          sformik.touched.businessDetails?.financials?.[
                            field.id
                          ]?.[year] &&
                          sformik.errors.businessDetails?.financials?.[
                            field.id
                          ]?.[year]
                        }
                      />
                    </Grid>
                  ))}
                </React.Fragment>
              ))}

              {/* Customer Lifetime Value */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="businessDetails.customerLifetimeValue"
                  name="businessDetails.customerLifetimeValue"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      What is the Customer Lifetime Value?
                    </span>
                  }
                  value={sformik.values.businessDetails.customerLifetimeValue}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.businessDetails?.customerLifetimeValue &&
                    Boolean(
                      sformik.errors.businessDetails?.customerLifetimeValue
                    )
                  }
                  helperText={
                    sformik.touched.businessDetails?.customerLifetimeValue &&
                    sformik.errors.businessDetails?.customerLifetimeValue
                  }
                />
              </Grid>

              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="patentDetails"
                  name="patentDetails"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      Give Details of Product and What percentage/aspect of
                      product is patented
                    </span>
                  }
                  value={sformik.values.patentDetails}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.patentDetails &&
                    Boolean(sformik.errors.patentDetails)
                  }
                  helperText={
                    sformik.touched.patentDetails &&
                    sformik.errors.patentDetails
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box>
                  <Button variant="contained" component="label" color="info">
                    Upload Patent Files
                    <input
                      type="file"
                      hidden
                      multiple
                      onChange={(e) => handleFileUpload(e, "patentDocuments")}
                    />
                  </Button>
                  <Typography
                    variant="caption"
                    sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                  >
                    You can upload a maximum of <strong>3 files</strong>.
                    Accepted formats:
                    <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                    <strong>2MB</strong> per file.
                  </Typography>
                </Box>
                {selectedFiles.patentDocuments?.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    {selectedFiles.patentDocuments.map((file, index) => (
                      <Box
                        key={index}
                        sx={{ display: "flex", alignItems: "center", mb: 1 }}
                      >
                        {/* Preview if image */}
                        {file.type.startsWith("image/") ? (
                          <img
                            src={URL.createObjectURL(file)}
                            alt="preview"
                            width={12}
                            height={12}
                            style={{ marginRight: 4, objectFit: "cover" }}
                            loading="lazy"
                          />
                        ) : (
                          <PictureAsPdfIcon sx={{ mr: 0 }} />
                        )}

                        <Typography variant="body2" sx={{ flexGrow: 0 }}>
                          {file.name}
                        </Typography>

                        {/* Delete button */}
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleRemoveFile("patentDocuments", index)
                          }
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="fundingRaised"
                  name="fundingRaised"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      Specify Funding raised across the startup lifetime
                    </span>
                  }
                  value={sformik.values.fundingRaised}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.fundingRaised &&
                    Boolean(sformik.errors.fundingRaised)
                  }
                  helperText={
                    sformik.touched.fundingRaised &&
                    sformik.errors.fundingRaised
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box>
                  <Button variant="contained" component="label" color="info">
                    Upload funding Documents
                    <input
                      type="file"
                      hidden
                      multiple
                      onChange={(e) => handleFileUpload(e, "fundingDocuments")}
                    />
                  </Button>
                  <Typography
                    variant="caption"
                    sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                  >
                    You can upload a maximum of <strong>3 files</strong>.
                    Accepted formats:
                    <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                    <strong>2MB</strong> per file.
                  </Typography>
                </Box>
                {selectedFiles.fundingDocuments?.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    {selectedFiles.fundingDocuments.map((file, index) => (
                      <Box
                        key={index}
                        sx={{ display: "flex", alignItems: "center", mb: 1 }}
                      >
                        {/* Preview if image */}
                        {file.type.startsWith("image/") ? (
                          <img
                            src={URL.createObjectURL(file)}
                            alt="preview"
                            width={12}
                            height={12}
                            style={{ marginRight: 4, objectFit: "cover" }}
                            loading="lazy"
                          />
                        ) : (
                          <PictureAsPdfIcon sx={{ mr: 0 }} />
                        )}

                        <Typography variant="body2" sx={{ flexGrow: 0 }}>
                          {file.name}
                        </Typography>

                        {/* Delete button */}
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleRemoveFile("fundingDocuments", index)
                          }
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="technologyReadinessLevel"
                  name="technologyReadinessLevel"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      What is the TECHNOLOGY READINESS LEVELs(TRLs) of Your
                      Startup
                    </span>
                  }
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
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box>
                  <Button variant="contained" component="label" color="info">
                    Upload TRLs Documents
                    <input
                      type="file"
                      hidden
                      multiple
                      onChange={(e) => handleFileUpload(e, "trlDocuments")}
                    />
                  </Button>
                  <Typography
                    variant="caption"
                    sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                  >
                    You can upload a maximum of <strong>3 files</strong>.
                    Accepted formats:
                    <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                    <strong>2MB</strong> per file.
                  </Typography>
                </Box>
                {selectedFiles.trlDocuments?.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    {selectedFiles.trlDocuments.map((file, index) => (
                      <Box
                        key={index}
                        sx={{ display: "flex", alignItems: "center", mb: 1 }}
                      >
                        {/* Preview if image */}
                        {file.type.startsWith("image/") ? (
                          <img
                            src={URL.createObjectURL(file)}
                            alt="preview"
                            width={12}
                            height={12}
                            style={{ marginRight: 4, objectFit: "cover" }}
                            loading="lazy"
                          />
                        ) : (
                          <PictureAsPdfIcon sx={{ mr: 0 }} />
                        )}

                        <Typography variant="body2" sx={{ flexGrow: 0 }}>
                          {file.name}
                        </Typography>

                        {/* Delete button */}
                        <IconButton
                          size="small"
                          onClick={() =>
                            handleRemoveFile("trlDocuments", index)
                          }
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    ))}
                  </Box>
                )}
              </Grid>
              <Grid item xs={12} sm={12}>
                <TextField
                  fullWidth
                  id="tradeRegistrations"
                  name="tradeRegistrations"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      List the Applicabale trade-specific registrations of your
                      Startup
                    </span>
                  }
                  value={sformik.values.tradeRegistrations}
                  onChange={sformik.handleChange}
                  onBlur={sformik.handleBlur}
                  error={
                    sformik.touched.tradeRegistrations &&
                    Boolean(sformik.errors.tradeRegistrations)
                  }
                  helperText={
                    sformik.touched.tradeRegistrations &&
                    sformik.errors.tradeRegistrations
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box>
                  <Button variant="contained" component="label" color="info">
                    Upload trade Registration Documents
                    <input
                      type="file"
                      hidden
                      multiple
                      onChange={(e) =>
                        handleFileUpload(e, "tradeRegistrationDocuments")
                      }
                    />
                  </Button>
                  <Typography
                    variant="caption"
                    sx={{ color: "gray", display: "block", mt: 1, ml: 1 }}
                  >
                    You can upload a maximum of <strong>3 files</strong>.
                    Accepted formats:
                    <strong> PDF, JPEG, JPG, PNG</strong>. Max size:{" "}
                    <strong>2MB</strong> per file.
                  </Typography>
                </Box>
                {selectedFiles.tradeRegistrationDocuments?.length > 0 && (
                  <Box sx={{ mt: 1 }}>
                    {selectedFiles.tradeRegistrationDocuments.map(
                      (file, index) => (
                        <Box
                          key={index}
                          sx={{ display: "flex", alignItems: "center", mb: 1 }}
                        >
                          {/* Preview if image */}
                          {file.type.startsWith("image/") ? (
                            <img
                              src={URL.createObjectURL(file)}
                              alt="preview"
                              width={12}
                              height={12}
                              style={{ marginRight: 4, objectFit: "cover" }}
                              loading="lazy"
                            />
                          ) : (
                            <PictureAsPdfIcon sx={{ mr: 0 }} />
                          )}

                          <Typography variant="body2" sx={{ flexGrow: 0 }}>
                            {file.name}
                          </Typography>

                          {/* Delete button */}
                          <IconButton
                            size="small"
                            onClick={() =>
                              handleRemoveFile(
                                "tradeRegistrationDocuments",
                                index
                              )
                            }
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Box>
                      )
                    )}
                  </Box>
                )}
              </Grid>

              {/* Other Info (kept outside of businessDetails as per original) */}
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="otherInfo"
                  name="otherInfo"
                  label={
                    <span>
                      <span style={{ color: "red" }}>*</span>
                      Any other information you deem necessary
                    </span>
                  }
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
            The registration period has expired. You can no longer submit the form.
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


 // ✅ First effect: check role and redirect if not allowed
  useEffect(() => {

    if (!role) return; // No role yet, don't redirect immediately

if (role !== "admin" && role !== "user") {
      // Wrong role → redirect home
      router.push("/");
    }
  }, [role, router]);
console.log("role::isAuthLoading::",role)
  // ✅ Second effect: show error if no role after a delay
  useEffect(() => {
    let timer;
    if (!role) {
      timer = setTimeout(() => setShowNoPermission(true), 1500);
    } else {
      setShowNoPermission(false);
    }
    return () => clearTimeout(timer);
  }, [role]);

  

  // ✅ If no role after auth check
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
              {/* Header */}
              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{ mb: 1, fontFamily: "Arial, monospace" }}
              >
                Startup Details
              </Typography>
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

                {/* Buttons */}
                {/* <Box
                  sx={{
                    display: "flex",
                    flexDirection: { xs: "column", sm: "row" },
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 2,
                    mt: 2,
                    flexWrap: "wrap",
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ minWidth: 120, width: { xs: "100%", sm: "auto" } }}
                  >
                    Back
                  </Button>

                  <Button
                    onClick={handleClickOpen}
                    disabled={!sformik.dirty}
                    sx={{
                      minWidth: 120,
                      width: { xs: "100%", sm: "auto" },
                      backgroundColor: "#850407",
                      color: "#fff",
                      "&:hover": {
                        backgroundColor: "#f57c00",
                      },
                      "&.Mui-disabled": {
                        backgroundColor: "#ccc",
                        color: "#888",
                      },
                    }}
                  >
                    Save as Draft
                  </Button>

                  {activeStep < steps.length - 1 ? (
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={handleNext}
                      disabled={!isStepValid()} 
                    >
                      Next
                    </Button>
                  ) : (
                    <Button
                      variant="contained"
                      color="success"
                      type="submit" 
                      disabled={!isStepValid()} 
                    >
                      {expired ? 'Registration Closed' : 'Submit'}
                    </Button>
                  )}
                </Box> */}

                <Box
  sx={{
    display: "flex",
    flexDirection: { xs: "column", sm: "row" },
    justifyContent: "space-between",
    alignItems: "center",
    gap: 2,
    mt: 2,
    flexWrap: "wrap",
  }}
>
  {/* Back Button */}
  <Button
    variant="outlined"
    disabled={activeStep === 0}
    onClick={handleBack}
    sx={{ minWidth: 120, width: { xs: "100%", sm: "auto" } }}
  >
    Back
  </Button>

  {/* Save Draft Button */}
  <Button
    onClick={async () => {
      setIsDraft(true); // <-- let formik know this is draft mode
      await sformik.submitForm();
    }}
    disabled={!sformik.dirty}
    sx={{
      minWidth: 120,
      width: { xs: "100%", sm: "auto" },
      backgroundColor: "#850407",
      color: "#fff",
      "&:hover": { backgroundColor: "#f57c00" },
      "&.Mui-disabled": { backgroundColor: "#ccc", color: "#888" },
    }}
  >
    Save as Draft
  </Button>

  {/* Next or Submit */}
  {activeStep < steps.length - 1 ? (
    <Button
      variant="contained"
      color="primary"
      onClick={handleNext}
      disabled={!isStepValid()}
    >
      Next
    </Button>
  ) : (
    <Button
      variant="contained"
      color="success"
      type="submit"
      onClick={() => setIsDraft(false)} // <-- mark final submit
      disabled={!isStepValid()}
    >
      {expired ? "Registration Closed" : "Submit"}
    </Button>
  )}
</Box>


                {/* reCAPTCHA */}
                {activeStep === steps.length - 1 && (
                  <Box mt={4}>
                    <ReCAPTCHA
                      sitekey={
                        process.env.NEXT_PUBLIC_SITE_KEY || "YOUR_SITE_KEY"
                      }
                      ref={captchaRef}
                      onChange={() => setOk(true)}
                    />
                  </Box>
                )}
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
                      isMobile ? "8s" : "8s"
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
              // Allow only letters, numbers, spaces, and limited punctuation
              const allowed = value.replace(/[^a-zA-Z0-9\s.,\-!?'"]/g, "");
              setIdeaText(allowed);
            }}
            helperText={`${ideaText.length} / 1000`}
            error={ideaText.length > 0 && ideaText.length < 200}
            inputProps={{ maxLength: 1000 }}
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

                // Max 3 files
                if (updated.length > 3) {
                  alert("You can upload a maximum of 3 files.");
                  updated = updated.slice(0, 3);
                }

                // Max 2MB each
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
   
   </>
   );
 



        
    
}
