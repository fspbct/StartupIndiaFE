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
  Stack,
  Chip
} from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import React, { useEffect, useState } from "react";



import Avatar from "@mui/material/Avatar";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "swiper/css/autoplay";
import "swiper/css/effect-fade";

import { Navigation, Pagination } from "swiper/modules";
import LatestNewsTicker from "./latestNews/LatestNewsTicker";
import StartupHighlights from "./StartupHighlights";
import CountUp from "react-countup";
import axios from "axios";
import { API } from "../api";

import StartupAwardsCarousel from "../components/StartupAwardsCarousel";

import { useAuth } from "../context/AuthContext";
import ProfessionalResultDisplay from "../components/ProfessionalResultDisplay";
import { Autoplay, EffectFade } from "swiper/modules";

import {
  AccessTime as AccessTimeIcon,
  Event as EventIcon,
  Assignment as AssignmentIcon,
  Task as TaskIcon,
  Schedule as ScheduleIcon,
  Leaderboard as LeaderboardIcon,
   CalendarToday as CalendarIcon,
} from "@mui/icons-material";


import { keyframes } from "@emotion/react";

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
 

  const [counts, setCounts] = useState(null);
  const [winners, setWinners] = useState([]);

  // useEffect(() => {
  //   const collectionName = "startups";

  //   const fetchCounts = async () => {
  //     try {
  //       const res = await axios.get(
  //         `${API}/startups/startupRegister/getCount/${collectionName}`,
  //         { headers: { Authorization: `Bearer ${admin?.accessToken}` } }
  //       );

  //       console.log("Response Counts::", res?.data?.data);
  //       setCounts(res?.data?.data);
  //       setLoading(false);
  //     } catch (err) {
  //       if (err.response?.status === 401) {
  //         const errorMsgLower = (
  //           err.response?.data?.message || ""
  //         ).toLowerCase();

  //         if (errorMsgLower.includes("expired")) {
  //           try {
  //             const refreshTokenFromStorage =
  //               admin?.refreshToken || localStorage.getItem("refreshToken");
  //             if (!refreshTokenFromStorage) {
  //               throw new Error("No refresh token found");
  //             }

  //             const refreshRes = await axios.post(
  //               `${API}/users/refresh-token`,
  //               {
  //                 refreshToken: refreshTokenFromStorage,
  //               }
  //             );

  //             const newAccessToken = refreshRes.data.accessToken;
  //             if (!newAccessToken)
  //               throw new Error("No access token returned from refresh");

  //             const updatedAdmin = { ...admin, accessToken: newAccessToken };
  //             localStorage.setItem("admin", JSON.stringify(updatedAdmin));

  //             localStorage.setItem("accessToken", newAccessToken);
  //             localStorage.setItem("refreshToken", refreshTokenFromStorage);
  //             localStorage.setItem("userRole", admin?.role);

  //             setRole(admin?.role);
  //             setToken(newAccessToken);
  //             setRefreshToken(refreshTokenFromStorage);

  //             const retryRes = await axios.get(`${API}/startups`, {
  //               headers: { Authorization: `Bearer ${newAccessToken}` },
  //             });

  //             if (!retryRes.data.error) {
  //               setStartups(retryRes.data.payload);
  //             }
  //           } catch (refreshErr) {
  //             console.error("Refresh token failed:", refreshErr.message);
  //             localStorage.removeItem("admin");
  //             localStorage.removeItem("accessToken");
  //             localStorage.removeItem("refreshToken");
  //             localStorage.removeItem("userRole");
  //             router.push("/login");
  //           }
  //         } else {
  //           localStorage.removeItem("admin");
  //           localStorage.removeItem("accessToken");
  //           localStorage.removeItem("refreshToken");
  //           localStorage.removeItem("userRole");
  //           router.push("/login");
  //         }
  //       } else {
  //         console.error("Error fetching dashboard counts:", err);
  //       }

  //       setLoading(false);
  //     }
  //   };

  //   fetchCounts();
  // }, [admin?.accessToken]);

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

  const [importantDates, setImportantDates] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch important dates from backend
  const fetchImportantDates = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/dates`);
      
      if (response.data.success && response.data.data?.length > 0) {
        // Transform backend data to match your UI structure
        const transformedData = response.data.data.map((item) => ({
          id: item._id,
          title: item.title,
          date: item.date,
          time: item.time,
          description: item.description,
          status: item.status?.toLowerCase() || 'upcoming',
          icon: getIconByType(item.type),
          color: getColorByStatus(item.status),
          type: item.type,
          formattedDate: item.formattedDate
        }));
        
        setImportantDates(transformedData);
      } else {
        // If no data, keep empty array - component won't render
        setImportantDates([]);
      }
    } catch (err) {
      console.error('Error fetching important dates:', err);
      // On error, keep empty array - component won't render
      setImportantDates([]);
    } finally {
      setLoading(false);
    }
  };

  // Map backend type to appropriate icon
  const getIconByType = (type) => {
    const iconMap = {
      'registration_opens': <EventIcon />,
      'registration_deadline': <AssignmentIcon />,
      'document_verification': <TaskIcon />,
      'evaluation_period': <ScheduleIcon />,
      'result_announcement': <LeaderboardIcon />
    };
    return iconMap[type] || <EventIcon />;
  };

  // Map backend status to colors
  const getColorByStatus = (status) => {
    const colorMap = {
      'Completed': '#4CAF50',
      'Active': '#FF9800',
      'Upcoming': '#2196F3'
    };
    return colorMap[status] || '#2196F3';
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      completed: { label: "Completed", color: "success" },
      active: { label: "Active", color: "warning" },
      upcoming: { label: "Upcoming", color: "info" }
    };

    return (
      <Chip
        label={statusConfig[status]?.label || "Upcoming"}
        color={statusConfig[status]?.color || "info"}
        size="small"
        sx={{ fontWeight: 600, fontSize: '0.75rem' }}
      />
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Fetch data on component mount
  useEffect(() => {
    fetchImportantDates();
  }, []);

  // 🔹 If loading or no data, don't render anything - won't disturb other components
  if (loading || importantDates.length === 0) {
    return null;
  }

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

  const hasWinnerTag =
    latestResult && latestResult.selectedStartups && latestResult.tags
      ? latestResult.selectedStartups.some((s) => {
          const tag =
            latestResult.tags[s._id] || latestResult.tags.get?.(s._id);
          return tag === "Winner";
        })
      : false;

  const backgroundImages = [
    "/landingpage/1.png",
    "/FINAL-LANDING/1.png",
    "/FINAL-LANDING/2.png",


    "/landingpage/3.png",
   
  ];

  return (
    <>
      {/* Full Screen Hero Section */}
      {/* Fullscreen Swiper Box */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          minHeight: { xs: "100dvh", md: "100vh" },
          width: "100%",
          overflow: "hidden",
          mb: { xs: "-100px", sm: "-80px", md: "-40px", lg: 0 }, // Negative bottom margin
        }}
      >
        <Swiper
          modules={[Autoplay, EffectFade, Navigation]}
          spaceBetween={0}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          effect="fade"
          fadeEffect={{
            crossFade: true,
          }}
          navigation={true}
          style={{
            height: "100%",
            width: "100%",
            flex: 1,
            "--swiper-navigation-color": "#ffffff",
            "--swiper-navigation-size": "44px",
          }}
        >
          {backgroundImages.map((image, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  position: "relative",
                  height: "100%", // Changed from 100vh
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <img
                  src={image}
                  alt={`Slide ${index + 1}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "center",
                  }}
                />
                {/* Rest of your content */}
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      {/* Container with reduced top margin */}
      <Container
        maxWidth="xl"
        sx={{
          mt: { xs: 0, sm: -2, md: -2 }, // No top margin on mobile since we used bottom margin above
          pt: { xs: 4, sm: 2, md: 0 }, // Add padding instead on mobile
          pb: 2,
        }}
      >
        <Grid container spacing={4}>
          {/* Main Content Area */}

          {/* Stats Section */}
       <Grid container spacing={3} sx={{ mb: 6 }}>
  {/* Total Prize Pool Card */}
  <Grid item xs={12}>
    <Box
      sx={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: 3,
        p: { xs: 3, md: 4 },
        color: "white",
        textAlign: "center",
        boxShadow: "0 10px 30px rgba(102, 126, 234, 0.3)",
        mb: 3,
      }}
    >
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 1,
          fontSize: { xs: "2rem", md: "3rem" },
        }}
      >
        ₹8.80 Crores
      </Typography>
      <Typography
        variant="h6"
        sx={{
          opacity: 0.9,
          fontSize: { xs: "1rem", md: "1.25rem" },
        }}
      >
        Total Prize 
      </Typography>
    </Box>
  </Grid>

  {/* Stage-wise Prizes */}
  <Grid item xs={12} md={6} lg={3}>
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        },
        border: "2px solid #e8f5e8",
      }}
    >
      <CardContent sx={{ p: 3, textAlign: "center" }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4caf50, #45a049)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            boxShadow: "0 8px 24px rgba(76, 175, 80, 0.3)",
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: 700 }}
          >
            1
          </Typography>
        </Box>
        
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: "#2e7d32",
          }}
        >
          Prototype Stage
        </Typography>
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#1b5e20",
            mb: 1,
          }}
        >
          ₹1.5L
        </Typography>
        
        <Typography
          variant="body2"
          sx={{ color: "#666", mb: 2 }}
        >
          each
        </Typography>
        
        <Chip
          label="40 Prizes"
          sx={{
            backgroundColor: "#e8f5e8",
            color: "#2e7d32",
            fontWeight: 600,
          }}
        />
      </CardContent>
    </Card>
  </Grid>

  <Grid item xs={12} md={6} lg={3}>
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        },
        border: "2px solid #fff3e0",
      }}
    >
      <CardContent sx={{ p: 3, textAlign: "center" }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #ff9800, #f57c00)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            boxShadow: "0 8px 24px rgba(255, 152, 0, 0.3)",
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: 700 }}
          >
            2
          </Typography>
        </Box>
        
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: "#f57c00",
          }}
        >
          MVP Stage
        </Typography>
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#e65100",
            mb: 1,
          }}
        >
          ₹4L
        </Typography>
        
        <Typography
          variant="body2"
          sx={{ color: "#666", mb: 2 }}
        >
          each
        </Typography>
        
        <Chip
          label="30 Prizes"
          sx={{
            backgroundColor: "#fff3e0",
            color: "#f57c00",
            fontWeight: 600,
          }}
        />
      </CardContent>
    </Card>
  </Grid>

  <Grid item xs={12} md={6} lg={3}>
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        },
        border: "2px solid #e3f2fd",
      }}
    >
      <CardContent sx={{ p: 3, textAlign: "center" }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #2196f3, #1976d2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            boxShadow: "0 8px 24px rgba(33, 150, 243, 0.3)",
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: 700 }}
          >
            3
          </Typography>
        </Box>
        
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: "#1976d2",
          }}
        >
          Deployment Stage
        </Typography>
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#0d47a1",
            mb: 1,
          }}
        >
          ₹10L
        </Typography>
        
        <Typography
          variant="body2"
          sx={{ color: "#666", mb: 2 }}
        >
          each
        </Typography>
        
        <Chip
          label="20 Prizes"
          sx={{
            backgroundColor: "#e3f2fd",
            color: "#1976d2",
            fontWeight: 600,
          }}
        />
      </CardContent>
    </Card>
  </Grid>

  <Grid item xs={12} md={6} lg={3}>
    <Card
      sx={{
        height: "100%",
        borderRadius: 3,
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 16px 48px rgba(0,0,0,0.15)",
        },
        border: "2px solid #fce4ec",
        position: "relative",
        overflow: "visible",
      }}
    >
      {/* Winner Badge */}
      <Box
        sx={{
          position: "absolute",
          top: -10,
          right: -10,
          width: 60,
          height: 60,
          borderRadius: "50%",
          background: "linear-gradient(135deg, #ffd700, #ffb300)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 16px rgba(255, 193, 7, 0.4)",
          zIndex: 1,
        }}
      >
        <Typography
          sx={{
            fontSize: "1.5rem",
          }}
        >
          👑
        </Typography>
      </Box>

      <CardContent sx={{ p: 3, textAlign: "center" }}>
        <Box
          sx={{
            width: 80,
            height: 80,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #e91e63, #c2185b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mx: "auto",
            mb: 2,
            boxShadow: "0 8px 24px rgba(233, 30, 99, 0.3)",
          }}
        >
          <Typography
            variant="h4"
            sx={{ color: "white", fontWeight: 700 }}
          >
            🏆
          </Typography>
        </Box>
        
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            mb: 1,
            color: "#c2185b",
          }}
        >
           Winners
        </Typography>
        
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#880e4f",
            mb: 1,
          }}
        >
          ₹50L
        </Typography>
        
        <Typography
          variant="body2"
          sx={{ color: "#666", mb: 2 }}
        >
          each domain
        </Typography>
        
        <Chip
          label="10 Winners"
          sx={{
            backgroundColor: "#fce4ec",
            color: "#c2185b",
            fontWeight: 600,
          }}
        />
      </CardContent>
    </Card>
  </Grid>

  {/* Additional Info Section */}
  <Grid item xs={12}>
    <Box
      sx={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        borderRadius: 3,
        p: 3,
        textAlign: "center",
        mt: 2,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          color: "#37474f",
          fontWeight: 600,
          mb: 1,
        }}
      >
        Competition Structure
      </Typography>
      <Typography
        variant="body1"
        sx={{
          color: "#546e7a",
          maxWidth: "800px",
          mx: "auto",
          lineHeight: 1.6,
        }}
      >
        Progress through three exciting stages: <strong>Prototype</strong> → <strong>MVP</strong> → <strong>Deployment</strong>, 
        with increasing prize values at each level. Top performers from each of the 10 domains compete for the ultimate prize!
      </Typography>
    </Box>
  </Grid>
</Grid>

          <Grid item xs={12} lg={8}>
            {/* Startup Highlights Header */}
            <Box sx={{ maxWidth: "100%", textAlign: "center", mb: 3 }}>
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
                Startup Challenge Highlights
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
                  Solutions using Blockchain and Web3.
                </strong>{" "}
                The Startup Challenge aims to leverage the expertise and
                capabilities of the Indian startup ecosystem towards developing
                innovative applications based on Blockchain Technology and Web3,
                to enhance India's digital governance by enabling trust,
                transparency and efficiency.
                <br></br>
                The initiative features four rounds of competition (ideation,
                PoC, Minimum Viable Product & deployment), mentorship
                opportunities by C-DAC and external experts, and aims to
                culminate in tangible, innovative solutions that can be
                implemented to address national challenges with the help of
                relevant government departments.
                <br />
                <br />
                <b>The major outcome of the Startup Challenge includes</b>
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
                  Development and deployment of 10 pilot solutions from the
                  winners, based on Web3 and Blockchain, in collaboration with
                  Govt institutions/departments of the states.
                </li>
                <li>
                  Nurtured start-ups will be a major outcome of the challenge.
                  These start-ups should be able to take the outcome forward for
                  larger proliferation.
                </li>
                <li>
                  Competency to promote entrepreneurs in the area of Blockchain
                  Technology and Web3 and wider adoption of technology.
                </li>
                <li>
                  Products/ solutions for the identified domains would be
                  evaluated and winners would be announced.
                </li>

                <li>
                  Opportunity for winners to host their applications as part of
                  the National Blockchain Technology Stack and collaborate with
                  user agencies/ departments for deployment.
                </li>
                 <li>
                  Solutions developed under the hackathon would be Non Crypto based Blockchain & Web3 Applications.
                </li>
              </Box>
            </Box>

            <Typography
              variant="h5"
              sx={{
                fontWeight: "bold",
                textAlign: "center",
                mb: 4,
                color: "primary.main",
              }}
            >
              Award for Winners of each Category: ₹65 Lakhs
            </Typography>

            {/* Awards Carousel */}
            <Box sx={{ mt: -8, mb: 6 }}>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  textAlign: "center",
                  mb: 4,
                  pt: 4,
                  color: "primary.main",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: -8,
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: "60%",
                    height: "4px",
                    background:
                      "linear-gradient(90deg, #FF6B35, #F7931E, #FFD23F)",
                    borderRadius: "2px",
                  },
                }}
              >
                Startup Challenge Progression Cycle
              </Typography>

              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column", // Always stack vertically
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  px: 2,
                  width: "100%", // Ensure full width usage
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 600,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <img
                    src="/flow1.png"
                    alt="First Image"
                    style={{
                      width: "100%",
                      height: "auto",
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      objectFit: "contain", // Maintain aspect ratio
                    }}
                  />
                </Box>

                <Box
                  sx={{
                    width: "100%",
                    maxWidth: 900,
                    display: "flex",
                    justifyContent: "center",
                  }}
                >
                  <img
                    src="/flow3.png"
                    alt="Second Image"
                    style={{
                      width: "100%",
                      height: "auto", // Changed from '100%' to 'auto' for proper scaling
                      borderRadius: "8px",
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      objectFit: "contain", // Maintain aspect ratio
                    }}
                  />
                </Box>
              </Box>
            </Box>

            {/* Awards Carousel */}
            <Box sx={{ mt: -8, mb: 6 }}>
              <StartupAwardsCarousel />
            </Box>

            {/* Startup Highlights Component */}
            <Box sx={{ mb: 6 }}>
              <StartupHighlights />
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
              ) : 
              (
               <Box sx={{ py: 4, px: 2, backgroundColor: "white" }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h5" 
          sx={{ 
            fontWeight: 700, 
            mb: 1,
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}
        >
          <EventIcon sx={{ color: '#1976d2' }} />
          Important Dates
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{ maxWidth: '600px' }}
        >
          Stay informed about key dates and deadlines for the application process
        </Typography>
      </Box>

    <Grid container spacing={2}>
      {importantDates.map((item) => (
        <Grid item xs={12} md={6} lg={6} key={item.id}>
          <Card
            sx={{
              p: 0,
              height: '100%',
              borderRadius: 3,
              border: "1px solid #f0f0f0",
              transition: "all 0.3s ease",
              position: 'relative',
              overflow: 'visible',
              "&:hover": {
                borderColor: item.color,
                boxShadow: `0 8px 25px ${item.color}15`,
                transform: 'translateY(-2px)'
              },
            }}
          >
            {/* Status indicator bar */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 4,
                backgroundColor: item.color,
                borderRadius: '12px 12px 0 0'
              }}
            />

            <Box sx={{ p: 3 }}>
              {/* Header with icon and status */}
              <Box 
                sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  mb: 2
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2,
                    backgroundColor: `${item.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: item.color
                  }}
                >
                  {item.icon}
                </Box>
                {getStatusChip(item.status)}
              </Box>

              {/* Title */}
              <Typography
                variant="h6"
                sx={{ 
                  fontWeight: 600, 
                  mb: 1,
                  fontSize: isMobile ? '1.1rem' : '1.25rem'
                }}
              >
                {item.title}
              </Typography>

              {/* Date and Time */}
              <Box sx={{ mb: 2 }}>
                <Typography
                  variant="body1"
                  sx={{ 
                    fontWeight: 600,
                    color: item.color,
                    mb: 0.5
                  }}
                >
                  {item.formattedDate || formatDate(item.date)}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <AccessTimeIcon sx={{ fontSize: '0.9rem', color: 'text.secondary' }} />
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ fontSize: '0.85rem' }}
                  >
                    {item.time}
                  </Typography>
                </Box>
              </Box>

              {/* Description */}
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ 
                  lineHeight: 1.5,
                  fontSize: '0.9rem'
                }}
              >
                {item.description}
              </Typography>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>

      {/* Current date indicator */}
      <Box
        sx={{
          mt: 4,
          p: 3,
          backgroundColor: '#f8f9fa',
          borderRadius: 2,
          border: '1px solid #e9ecef',
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          flexDirection: isMobile ? 'column' : 'row',
          textAlign: isMobile ? 'center' : 'left'
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: '50%',
            backgroundColor: '#1976d2',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            flexShrink: 0
          }}
        >
          <CalendarIcon />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            Today: {formatDate(new Date().toISOString())}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Make sure to check deadlines and plan your submissions accordingly
          </Typography>
        </Box>
      </Box>
    </Box>
              )
              // null
              }
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
