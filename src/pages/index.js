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
import IconButton from "@mui/material/IconButton";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import StartupAwardsCarousel from "../components/StartupAwardsCarousel";

import { useAuth } from "../context/AuthContext";
import ProfessionalResultDisplay from "../components/ProfessionalResultDisplay";
import { Autoplay, EffectFade } from "swiper/modules";

const events = [
  {
    id: 1,
    title: "Blockchain Bootcamp",
    date: "Aug 30, 2:00 PM",
    location: "Online",
    img: "/awards1/Domain%20images%20for%20Circle(startup%20india)/Blockchain%20based%20eco%20system%20for%20farmers.png",
  },
  {
    id: 2,
    title: "Web3 Hackathon",
    date: "Sep 5–7",
    location: "Bengaluru",
    img: "/awards1/Domain%20images%20for%20Circle(startup%20india)/Blockchain%20based%20eco%20system%20for%20farmers.png",
  },
  {
    id: 3,
    title: "DeFi Demo Day",
    date: "Sep 12, 5:00 PM",
    location: "Hybrid",
    img: "/awards1/Domain%20images%20for%20Circle(startup%20india)/Blockchain%20based%20eco%20system%20for%20farmers.png",
  },
  {
    id: 4,
    title: "Startup Showcase",
    date: "Sep 20, 4:00 PM",
    location: "Mumbai",
    img: "/awards1/Domain%20images%20for%20Circle(startup%20india)/Blockchain%20based%20eco%20system%20for%20farmers.png",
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

          if (errorMsgLower.includes("expired")) {
            try {
              const refreshTokenFromStorage =
                admin?.refreshToken || localStorage.getItem("refreshToken");
              if (!refreshTokenFromStorage) {
                throw new Error("No refresh token found");
              }

              const refreshRes = await axios.post(
                `${API}/api/admin/refresh-token`,
                {
                  refreshToken: refreshTokenFromStorage,
                }
              );

              const newAccessToken = refreshRes.data.accessToken;
              if (!newAccessToken)
                throw new Error("No access token returned from refresh");

              const updatedAdmin = { ...admin, accessToken: newAccessToken };
              localStorage.setItem("admin", JSON.stringify(updatedAdmin));

              localStorage.setItem("accessToken", newAccessToken);
              localStorage.setItem("refreshToken", refreshTokenFromStorage);
              localStorage.setItem("userRole", admin?.role);

              setRole(admin?.role);
              setToken(newAccessToken);
              setRefreshToken(refreshTokenFromStorage);

              const retryRes = await axios.get(`${API}/startups`, {
                headers: { Authorization: `Bearer ${newAccessToken}` },
              });

              if (!retryRes.data.error) {
                setStartups(retryRes.data.payload);
              }
            } catch (refreshErr) {
              console.error("Refresh token failed:", refreshErr.message);
              localStorage.removeItem("admin");
              localStorage.removeItem("accessToken");
              localStorage.removeItem("refreshToken");
              localStorage.removeItem("userRole");
              router.push("/adminLogin");
            }
          } else {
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
    "/landingpage/2.png",
    "/landingpage/3.png",
    "/landingpage/4.png",
    "/landingpage/5.png",
    // '/landingpage/3.png',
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
                    src="/flow.png"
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
                    src="/flow-new.png"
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
                <Box sx={{ py: 4, px: 2, backgroundColor: "white" }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 4 }}>
                    Events
                  </Typography>

                  <Stack spacing={2}>
                    {events.map((event) => (
                      <Card
                        key={event.id}
                        sx={{
                          p: 0,
                          borderRadius: 3,
                          border: "1px solid #f0f0f0",
                          transition: "all 0.2s ease",
                          "&:hover": {
                            borderColor: "#1976d2",
                            boxShadow: "0 4px 20px rgba(25,118,210,0.1)",
                          },
                        }}
                      >
                        <Box
                          sx={{ display: "flex", alignItems: "center", p: 2 }}
                        >
                          <Avatar
                            variant="rounded"
                            src={event.img}
                            sx={{
                              width: 80,
                              height: 80,
                              mr: 2,
                              borderRadius: 2,
                            }}
                          />
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography
                              variant="h6"
                              sx={{ fontWeight: 600, mb: 0.5 }}
                            >
                              {event.title}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              sx={{ mb: 0.5 }}
                            >
                              {event.date}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {event.location}
                            </Typography>
                          </Box>
                          <IconButton sx={{ color: "#1976d2" }}>
                            <ArrowForwardIcon />
                          </IconButton>
                        </Box>
                      </Card>
                    ))}
                  </Stack>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
