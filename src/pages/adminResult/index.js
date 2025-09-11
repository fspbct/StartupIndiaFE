import React, { useEffect, useState } from "react";

import AdminResultCreator from "../../components/AdminResultCreator";
import axios from "axios";
import { API } from "../../api";
import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import { Box, Typography } from "@mui/material";
import axiosInstance from '../../utils/axiosConfig';

export default function AdminResultsPage() {
  const admin = useAuth();
  const { role, isAuthLoading } = useAuth();
  const router = useRouter();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [startups, setStartups] = useState([]);
  const [showNoPermission, setShowNoPermission] = useState(false);
    const [roleAdminResult, setRoleAdminResult] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // useEffect(() => {
  //   if (isAuthLoading) return; // Wait until auth load is done

  //   if (!role) return; // No role means no API call
  //   if (role !== "admin") {
  //     // Wrong role → redirect
  //     router.push("/");
  //     return;
  //   }

  //   const fetchStartups = async () => {
  //     try {
  //       const res = await axios.get(`${API}/startups`, {
  //         headers: { Authorization: `Bearer ${admin?.accessToken}` },
  //       });

  //       if (!res.data.error) {
  //         setStartups(res.data.payload);
  //       }
  //     } catch (err) {
  //       const errorMsg = err.response?.data?.message || err.message || "Error";

  //       if (err.response?.status === 401) {
  //         const errorMsgLower = (
  //           err.response?.data?.message || ""
  //         ).toLowerCase();

  //         // ✅ Only refresh if the token is actually expired
  //         if (errorMsgLower.includes("expired")) {
  //           try {
  //             const refreshTokenFromStorage =
  //               admin?.refreshToken || localStorage.getItem("refreshToken");
  //             if (!refreshTokenFromStorage) {
  //               throw new Error("No refresh token found");
  //             }

  //             // Request a new access token
  //             const refreshRes = await axios.post(
  //               `${API}/api/admin/refresh-token`,
  //               {
  //                 refreshToken: refreshTokenFromStorage,
  //               }
  //             );

  //             const newAccessToken = refreshRes.data.accessToken;
  //             if (!newAccessToken)
  //               throw new Error("No access token returned from refresh");

  //             // Update the admin object in state and storage
  //             const updatedAdmin = { ...admin, accessToken: newAccessToken };
  //             localStorage.setItem("admin", JSON.stringify(updatedAdmin));

  //             // Also store tokens & role separately for quick access
  //             localStorage.setItem("accessToken", newAccessToken);
  //             localStorage.setItem("refreshToken", refreshTokenFromStorage);
  //             localStorage.setItem("userRole", admin?.role);

  //             // Update context/state so the UI uses the new token immediately
  //             setRole(admin?.role);
  //             setToken(newAccessToken);
  //             setRefreshToken(refreshTokenFromStorage);

  //             // Retry the original request with the new token
  //             const retryRes = await axios.get(`${API}/startups`, {
  //               headers: { Authorization: `Bearer ${newAccessToken}` },
  //             });

  //             if (!retryRes.data.error) {
  //               setStartups(retryRes.data.payload);
  //             }
  //           } catch (refreshErr) {
  //             console.error("Refresh token failed:", refreshErr.message);
  //             // Clear stored data and redirect to login
  //             localStorage.removeItem("admin");
  //             localStorage.removeItem("accessToken");
  //             localStorage.removeItem("refreshToken");
  //             localStorage.removeItem("userRole");
  //             router.push("/login");
  //           }
  //         } else {
  //           // ❌ Token was invalid or something else went wrong — force logout
  //           localStorage.removeItem("admin");
  //           localStorage.removeItem("accessToken");
  //           localStorage.removeItem("refreshToken");
  //           localStorage.removeItem("userRole");
  //           router.push("/login");
  //         }
  //       } else {
  //         setSnackbar({ open: true, message: errorMsg, severity: "error" });
  //       }
  //     }
  //   };

  //   fetchStartups();
  // }, [role, admin?.accessToken]);

  // Loading state while waiting for role
  
  
//   useEffect(() => {
//   if (!admin?.role) return;
//   setRoleAdminResult(admin.role);

//   if (admin.role !== "admin") {
//     router.push("/");
//     return;
//   }

//   const fetchStartups = async () => {
//     try {
//       // Get current access token
//       const accessToken = localStorage.getItem('accessToken') || admin?.accessToken;
      
//       const res = await axiosInstance.get('/startups', {
//         headers: { Authorization: `Bearer ${accessToken}` },
//       });

//       if (res.data && !res.data.error) {
//         setStartups(res.data.payload || []);
//       }
//     } catch (err) {
//       console.error('Error fetching startups:', err);
//       setSnackbar({
//         open: true,
//         message: "Failed to fetch startups",
//         severity: "error",
//       });
//     }
//   };

//   fetchStartups();
//   loadResults();
// }, [admin, router]);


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
        setStartups(res.data.payload || []);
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
              setStartups(retryRes.data.payload || []);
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

  return <AdminResultCreator />;
}
