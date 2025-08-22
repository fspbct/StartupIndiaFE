"use client";

import React, { useEffect, useState } from "react";
import { Tabs, Tab, Box, Typography } from "@mui/material";
import AnnouncementsPanel from "../../components/AnnouncementsPanel";
import InstructionsPanel from "../../components/InstructionsPanel";
import AddExpiryDate from "../../components/AddExpiryDate";

import { useRouter } from "next/router";
import { useAuth } from "../../context/AuthContext"; // adjust path if needed
import axios from "axios";
import { API } from "../../api";

export default function AdminPage() {
  const [tab, setTab] = useState(0);
  const admin = useAuth();

  const router = useRouter();
  const { role, isAuthLoading } = useAuth();
  const [startups, setStartups] = useState([]);
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();
  const [showNoPermission, setShowNoPermission] = useState(false);

  useEffect(() => {
    if (isAuthLoading) return; // Wait until auth load is done

    if (!role) return; // No role means no API call
    if (role !== "admin") {
      // Wrong role → redirect
      router.push("/");
      return;
    }

    const fetchStartups = async () => {
      try {
        const res = await axios.get(`${API}/startups`, {
          headers: { Authorization: `Bearer ${admin?.accessToken}` },
        });

        if (!res.data.error) {
          setStartups(res.data.payload);
        }
      } catch (err) {
        // Token expired → try refresh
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
          console.error(err);
        }
      }
    };

    fetchStartups();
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

return (
  <Box sx={{ width: "100%", pt: 4, px: 2 }}>
    <Tabs value={tab} onChange={(_, v) => setTab(v)}>
      <Tab label="Announcements" />
      <Tab label="Instructions" />
      <Tab label="Add Expiry Date" />
    </Tabs>

    <Box sx={{ py: 2 }}>
      {tab === 0 && <AnnouncementsPanel />}
      {tab === 1 && <InstructionsPanel />}
      {tab === 2 && <AddExpiryDate />}
    </Box>
  </Box>
);

}
