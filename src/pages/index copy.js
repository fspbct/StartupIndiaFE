import {
  Typography,
  Box,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  Divider,
  CircularProgress,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useEffect, useState } from "react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import 'swiper/css/autoplay';
import 'swiper/css/effect-fade';
import { Navigation, Pagination } from "swiper/modules";
import LatestNewsTicker from "./latestNews/LatestNewsTicker";
import StartupHighlights from "./StartupHighlights";
import CountUp from "react-countup";
import axios from "axios";
import { API } from "../api";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import PersonAddAltIcon from "@mui/icons-material/PersonAddAlt";
import CancelScheduleSendIcon from "@mui/icons-material/CancelScheduleSend";
import StartupAwardsCarousel from "../components/StartupAwardsCarousel";
import { useAuth } from "../context/AuthContext"; // adjust path if needed
import ProfessionalResultDisplay from "../components/ProfessionalResultDisplay"; // import the full component
import { Autoplay, EffectFade } from 'swiper/modules';


const featuredInitiatives = [
  {
    title: "Seed Fund Scheme",
    description:
      "Financial assistance to startups for proof of concept, prototype development, and market entry.",
    link: "/funding/startup-india-seed-fund-scheme",
  },
  {
    title: "National Startup Awards",
    description:
      "Recognizing and rewarding outstanding startups and ecosystem enablers.",
    link: "/marquee-initiatives/national-startup-awards-5.0",
  },
  {
    title: "MAARG Mentorship",
    description: "Get guidance from industry experts, mentors, and investors.",
    link: "/marquee-initiatives/maarg-mentorship-platform",
  },
];

const StatCard = ({ label, count = 0, icon }) => (
  <Card sx={{ p: 2, borderRadius: 3, boxShadow: 3, height: "100%" }}>
    <CardContent sx={{ textAlign: "center" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          mb: 1,
        }}
      >
        {icon}
      </Box>
      <Typography variant="h6" color="text.secondary" gutterBottom>
        {label}
      </Typography>
      <Typography variant="h4" color="primary" fontWeight="bold">
        <CountUp end={count} duration={1.5} separator="," />
      </Typography>
    </CardContent>
  </Card>
);
import { keyframes } from "@emotion/react";
import PublicResults from "../components/PublicResults";

// Scroll animation
const scrollUp = keyframes`
  0% { transform: translateY(0%); }
  100% { transform: translateY(-100%); }
`;

export default function HomePage() {
  const theme = useTheme();
  const admin = useAuth();
  const { setRole } = useAuth();
  const { setToken } = useAuth();
  const { setRefreshToken } = useAuth();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const items = [
    {
      name: "Innovators at Work",
      description: "Collaborative spirit.",
      image:
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Fueling Digital India",
      description: "Driving nation's growth.",
      image:
        "https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Startup Pitch",
      description: "Presenting new ideas.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Next-Gen Entrepreneurs",
      description: "Shaping the future.",
      image:
        "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
    {
      name: "Tech Hub",
      description: "Innovation in action.",
      image:
        "https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80",
    },
  ];

  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [winners, setWinners] = useState([]);

  useEffect(() => {
    const collectionName = "startups";

    const fetchCounts = async () => {
      try {
        const res = await axios.get(
          `${API}/startups/startupRegister/getCount/${collectionName}`,
          { headers: { Authorization: `Bearer ${admin?.accessToken}` } }
        );

        console.log("Response Counts::", res?.data?.data);
        setCounts(res?.data?.data);
        setLoading(false);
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
          console.error("Error fetching dashboard counts:", err);
        }

        setLoading(false);
      }
    };

    fetchCounts();
  }, [admin?.accessToken]);

  const [latestResult, setLatestResult] = useState(null);

  useEffect(() => {
    async function fetchLatestResult() {
      try {
        const res = await axios.get(`${API}/results`);
        const results = res.data.results || [];
        if (results.length > 0) {
          setLatestResult(results[0]);
        }
      } catch (err) {
        console.error("Failed to fetch results", err);
      } finally {
        setLoading(false);
      }
    }
    fetchLatestResult();
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "50vh",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Check if any startup has 'Winner' tag
  const hasWinnerTag =
    latestResult && latestResult.selectedStartups && latestResult.tags
      ? latestResult.selectedStartups.some((s) => {
          const tag =
            latestResult.tags[s._id] || latestResult.tags.get?.(s._id); // handle Map or object
          return tag === "Winner";
        })
      : false;


     const backgroundImages = [
  '/awards1/Final%20Landing%20Page%20Banner%28Startup%20India%29/4.png',
  '/Sliders1.webp',
  '/Sliders2.webp',
  '/Sliders4.webp',
  '/Sliders5.webp',
  '/Sliders6.webp',

];


  return (
    <>
      {/* Hero Section */}
      <Box sx={{ position: 'relative', minHeight: '60vh' }}>
      <Swiper
        modules={[Autoplay, EffectFade,Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        effect="fade"
        fadeEffect={{
          crossFade: true,
        }}
        
        navigation={true}
  // ... other props
  style={{
    height: '60vh',
    '--swiper-navigation-color': '#ffffff',
    '--swiper-navigation-size': '32px',
  }}
      >
        {backgroundImages.map((image, index) => (
          <SwiperSlide key={index}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between", // pushes left & right elements apart
                minHeight: "60vh",
                backgroundImage: `url(${image})`,
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                width: "100%",
                p: 2,
              }}
            >
              {/* Empty spacer on the left if you want the button centered relative to full width */}
              <Box sx={{ flex: 1 }} />

              {/* Center: Register Button */}
              <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  mt: { xs: 4, sm: 6, md: 10 }, // smaller margin on mobile
                }}
              >
                <Link href="/register" passHref legacyBehavior>
                  <Button
                    variant="contained"
                    aria-label="Register"
                    sx={{
                      p: 0,
                      minWidth: 0,
                      borderRadius: 0,
                      backgroundColor: "transparent",
                      boxShadow: "none",
                      mt: { xs: 4, sm: 8, md: 12 }, // lower the button a bit responsively
                      "&:hover": {
                        backgroundColor: "transparent",
                        boxShadow: "none",
                      },
                      "&:focus-visible": {
                        outline: "2px solid #1ec8ff",
                        outlineOffset: 2,
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src="/7.png"
                      alt="Register"
                      sx={{
                        display: "block",
                        width: { xs: "70%", sm: "50%", md: "440px" }, 
                        height: "auto",
                        borderRadius: 0,
                      }}
                    />
                  </Button>
                </Link>
              </Box>

              {/* <Box
                sx={{
                  flex: 1,
                  display: "flex",
                  justifyContent: { xs: "center", md: "flex-end" }, 
                }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    color: "white",
                    fontWeight: 1000,
                    fontSize: {
                      xs: "1.4rem",
                      sm: "1.8rem",
                      md: "2rem",
                      lg: "2.5rem",
                    }, 
                    fontFamily: '"Roboto", sans-serif',
                    textAlign: { xs: "center", md: "right" }, 
                    position: "relative",
                    mt: { xs: 10, sm: 10, md: 20 }, 

                    top: { xs: "-20px", sm: "-40px", md: "-120px", lg: "-120px" },
                    px: { xs: 2, sm: 4, md: "10%" }, 

                    
                    textShadow: `
                      0 0 4px rgba(30,200,255,0.8),
                      0 0 10px rgba(30,200,255,0.7),
                      0 0 18px rgba(30,200,255,0.6)
                    `,
                  }}
                >
                  GRAND CHALLENGE
                  <br />
                  <Box
                    component="span"
                    sx={{
                      mt: { xs: 1.5, sm: 2, md: 4 }, 

                      display: "block",
                      fontWeight: 700, 
                      fontSize: { xs: "1rem", sm: "1.1rem", md: "1.4rem" }, 
                      opacity: 0.95, 
                    }}
                  >
                    Compete, create and elevate <br />your startup - register
                    today.
                    <br />
                    <br />
                    Driven by Blockchain & Web3 innovation
                  </Box>
                </Typography>
              </Box> */}
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>

      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* Stats Section */}
        <Grid container spacing={3} sx={{ mb: 6 }}>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              label="Total Startups Registered"
              count={1200}
              icon={<PersonAddAltIcon fontSize="large" color="primary" />}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              label="Total Projects Delivered"
              count={970}
              icon={<LocalShippingIcon fontSize="large" color="success" />}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4}>
            <StatCard
              label="Total Projects Rejected"
              count={35}
              icon={<CancelScheduleSendIcon fontSize="large" color="error" />}
            />
          </Grid>
        </Grid>

        {/* Main Content Layout */}
        <Grid container spacing={4}>
          {/* Main Content Area */}
          <Grid item xs={12} lg={8}>
            {/* Startup Highlights Header */}
            <Box sx={{ maxWidth: "100%", textAlign: "center", mb: 6 }}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{
                  fontWeight: "bold",
                  color: "primary.main",
                  fontSize: { xs: "1.8rem", md: "2.125rem" },
                }}
              >
                Startup Challange Highlights
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  mt: 4,
                  color: "text.secondary",
                  lineHeight: 1.8,
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  textAlign: "justify",
                }}
              >
                <strong>
                  Startup Challenge to develop Citizen Centric Innovative
                  Solutions using Blockchain and Web3
                </strong>{" "}
                Ministry of Electronics and IT, Government of India, in
                association with C-DAC, aims to conduct a startup challenge for
                the development of citizen-centric innovative solutions using
                Blockchain and Web3. This promotes the adoption and usage of
                Blockchain Technology, which provides transparent,
                tamper-resistant storage and audit trails of transactions for
                future verification.
                <br />
                <br />
                The applicants of the challenge would undergo multiple levels of
                scrutiny, with 40 startups shortlisted during the ideation to
                PoC phase. These would receive funding to carry out development
                toward MVP (Minimum Viable Product) and deployment. The
                challenge will finally identify 10 winners across different
                domains. Total award money will be distributed across different
                stages — PoC, MVP, and deployment — with reviews by expert and
                jury committees at each stage.
                <br />
                <br />
                Through this project, we intend to foster an ecosystem for
                innovative applications around Web3 and Blockchain, empowering
                startups to translate their ideas into tangible products across
                prominent sectors with the following focus areas:
              </Typography>

              <Box
                component="ul"
                sx={{
                  pl: 3,
                  mt: 2,
                  color: "text.secondary",
                  fontSize: { xs: "0.95rem", md: "1.1rem" },
                  lineHeight: 1.8,
                  textAlign: "left",
                }}
              >
                <li>
                  Opportunity for startups to develop innovative applications
                  using Web3 and Blockchain technology.
                </li>
                <li>
                  Leverage expertise and strengthen startups working in
                  Blockchain to contribute to innovative applications using the
                  National Blockchain Technology Stack.
                </li>
                <li>
                  Build capability in the country in the domain of Blockchain
                  technology.
                </li>
                <li>
                  Promote Make in India solutions for key domains, and innovate
                  under the Digital India initiative to develop solutions for
                  India and global markets.
                </li>
              </Box>
            </Box>
            <h3>Award for Winners of each Category 65 Lakhs</h3>
            {/* Awards Carousel */}
            <Box sx={{ mt: -8, mb: 6 }}>
              <StartupAwardsCarousel />
            </Box>

            {/* Startup Highlights Component */}
            <Box sx={{ mb: 6 }}>
              <StartupHighlights />
            </Box>

            {/* Swiper Section */}
            <Box sx={{ mb: 6 }}>
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={5}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                loop={true}
                breakpoints={{
                  0: { slidesPerView: 1 },
                  600: { slidesPerView: 2 },
                  960: { slidesPerView: 3 },
                  1200: { slidesPerView: 4 },
                }}
              >
                {items.map((item, i) => (
                  <SwiperSlide key={i}>
                    <Card sx={{ height: "100%" }}>
                      <Box
                        component="img"
                        src={item.image}
                        alt={item.name}
                        sx={{ width: "100%", height: 200, objectFit: "cover" }}
                      />
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          {item.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {item.description}
                        </Typography>
                      </CardContent>
                    </Card>
                  </SwiperSlide>
                ))}
              </Swiper>
            </Box>
          </Grid>

          <Grid item xs={12} lg={4}>
            <Box sx={{ position: "sticky", top: 20 }}>
              <LatestNewsTicker />

              {hasWinnerTag ? (
                <Box
                  mt={4}
                  sx={{
                    p: 3,
                    borderRadius: 3,
                    bgcolor: "#e3f2fd",
                    boxShadow: "0 6px 12px rgba(25, 118, 210, 0.2)",
                    borderLeft: "6px solid #1976d2",
                  }}
                >
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    gutterBottom
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    Result
                    <Box
                      component="span"
                      sx={{
                        ml: 1,
                        px: 1,
                        py: 0.3,
                        fontSize: "0.75rem",
                        fontWeight: "bold",
                        color: "#fff",
                        bgcolor: "#1976d2",
                        borderRadius: "12px",
                        userSelect: "none",
                      }}
                    >
                      Latest
                    </Box>
                  </Typography>

                  <Divider sx={{ mb: 2, borderColor: "#1976d2" }} />

                  <Box
                    sx={{
                      height: 400,
                      overflow: "hidden",
                      position: "relative",
                      borderRadius: 2,
                      boxShadow: "inset 0 0 8px rgba(25, 118, 210, 0.15)",
                      bgcolor: "#ffffff",
                      px: 1,
                    }}
                  >
                    {loading ? (
                      <Typography
                        sx={{
                          p: 2,
                          color: "primary.main",
                          fontWeight: "medium",
                          textAlign: "center",
                        }}
                      >
                        Loading result...
                      </Typography>
                    ) : latestResult ? (
                      <Box
                        sx={{
                          display: "inline-block",
                          overflowY: "auto",
                          height: "100%",
                          "&::-webkit-scrollbar": {
                            width: "6px",
                          },
                          "&::-webkit-scrollbar-thumb": {
                            backgroundColor: "rgba(25, 118, 210, 0.4)",
                            borderRadius: "3px",
                          },
                          scrollbarWidth: "thin",
                          scrollbarColor: "rgba(25, 118, 210, 0.4) transparent",
                        }}
                      >
                        <ProfessionalResultDisplay result={latestResult} />
                      </Box>
                    ) : (
                      <Typography
                        sx={{
                          p: 2,
                          color: "text.secondary",
                          textAlign: "center",
                        }}
                      >
                        No results available.
                      </Typography>
                    )}
                  </Box>
                </Box>
              ) : (
                <Box mt={4}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom>
                    News
                  </Typography>

                  <Box
                    sx={{
                      height: 100,
                      overflow: "hidden",
                      position: "relative",
                    }}
                  >
                    <Divider sx={{ mb: 2 }} />

                    <Box
                      sx={{
                        height: 100,
                        overflow: "hidden",
                        position: "relative",
                      }}
                    >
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
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          🚀 Application deadline is 30th Aug.
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          📢 Maintenance window on 15th Aug, 2-5 PM.
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          🎉 Congratulations to the July top performer teams!
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          📨 Check your email for verification.
                        </Typography>

                        {/* Repeated items for smooth scroll */}
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          🚀 Application deadline is 30th Aug.
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          📢 Maintenance window on 15th Aug, 2-5 PM.
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          🎉 Congratulations to the July top performer teams!
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 1 }}>
                          📨 Check your email for verification.
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
