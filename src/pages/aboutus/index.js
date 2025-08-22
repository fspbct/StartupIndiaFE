"use client";
import { 
  Typography, 
  Paper, 
  Grid, 
  Container,
  Box,
  Chip,
  Stack,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from "@mui/material";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import LaunchIcon from "@mui/icons-material/Launch";
import BusinessIcon from "@mui/icons-material/Business";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import GroupsIcon from "@mui/icons-material/Groups";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LinkIcon from "@mui/icons-material/Link";

export default function AboutPage() {
  function handleClick(event) {
    event.preventDefault();
  }

  const challengeDomains = [
    "Healthcare & Medical Records",
    "Supply Chain & Logistics",
    "Digital Identity & Governance",
    "Financial Services & Fintech",
    "Education & Certification",
    "Agriculture & Food Traceability",
    "Energy & Sustainability",
    "Real Estate & Property Management",
    "Insurance & Claims Processing",
    "Social Impact & Welfare"
  ];

  const challengeStages = [
    {
      stage: "Ideation Phase",
      participants: "All Applicants",
      description: "Initial idea submission and basic concept validation",
      prize: "Recognition & Mentorship"
    },
    {
      stage: "Proof of Concept (PoC)",
      participants: "40 Selected Teams",
      description: "Development of working prototype with basic functionality",
      prize: "Funding Support"
    },
    {
      stage: "Minimum Viable Product (MVP)",
      participants: "20 Selected Teams",
      description: "Complete product development with user testing",
      prize: "Enhanced Funding"
    },
    {
      stage: "Deployment & Winner Selection",
      participants: "10 Final Winners",
      description: "Full product deployment and market readiness",
      prize: "Major Prize Money & Incubation"
    }
  ];

  const Item = styled(Paper)(({ theme }) => ({
    backgroundColor: "#fff",
    ...theme.typography.body2,
    padding: theme.spacing(1),
    textAlign: "center",
    color: (theme.vars ?? theme).palette.text.secondary,
    ...theme.applyStyles("dark", {
      backgroundColor: "#1A2027",
    }),
  }));

  return (
    <Container maxWidth="xl" sx={{ py: 2 }}>
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2, md: 4 },
          backgroundColor: "transparent",
        }}
      >
        {/* Breadcrumbs */}
        <Box mb={3}>
          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
            sx={{
              "& .MuiBreadcrumbs-separator": {
                color: "primary.main",
              },
            }}
          >
            <Link
              underline="hover"
              sx={{
                display: "flex",
                alignItems: "center",
                "&:hover": { color: "primary.main" },
              }}
              color="text.primary"
              href="/"
            >
              <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Home
            </Link>
            <Typography
              sx={{ display: "flex", alignItems: "center" }}
              color="text.secondary"
            >
              About Us
            </Typography>
          </Breadcrumbs>
        </Box>

        {/* Main Content Layout */}
        <Grid container spacing={4}>
          {/* Main Content Area */}
          <Grid item xs={12} lg={8}>
            {/* Page Title */}
            <Box mb={4}>
              <Typography
                variant="h4"
                component="h1"
                fontWeight="bold"
                color="primary"
                gutterBottom
                sx={{
                  background: "linear-gradient(45deg, #1976d2, #42a5f5)",
                  backgroundClip: "text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                About Us
              </Typography>
              <Box
                sx={{
                  width: 60,
                  height: 4,
                  bgcolor: "primary.main",
                  borderRadius: 2,
                }}
              />
            </Box>

            {/* Ministry Section */}
            <Card
              elevation={3}
              sx={{
                mb: 4,
                borderRadius: 3,
                overflow: "hidden",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <BusinessIcon
                    sx={{ mr: 2, fontSize: 40, color: "primary.main" }}
                  />
                  <Typography
                    variant="h5"
                    component="h2"
                    fontWeight="bold"
                    color="primary"
                  >
                    Ministry of Electronics and Information Technology (MeitY)
                  </Typography>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "1.1rem",
                    lineHeight: 1.7,
                    color: "text.secondary",
                    mb: 3,
                  }}
                >
                  The Ministry of Electronics and Information Technology
                  (MeitY), under Government of India, is a stand-alone
                  ministerial agency, responsible for formulating and
                  implementing national policies and programs aimed at enabling
                  the continuous development of the electronics and IT industry.
                  MeitY's focus areas include the development, promotion, and
                  regulation of the electronics and IT industry in India,
                  fostering digital governance, enabling innovation in emerging
                  technologies and promoting cybersecurity initiatives within
                  the country.
                </Typography>

                <Stack direction="row" spacing={1} flexWrap="wrap" mb={2}>
                  <Chip
                    label="Digital India"
                    color="primary"
                    variant="outlined"
                  />
                  <Chip
                    label="IT Policy"
                    color="secondary"
                    variant="outlined"
                  />
                  <Chip
                    label="Cybersecurity"
                    color="success"
                    variant="outlined"
                  />
                  <Chip label="Innovation" color="warning" variant="outlined" />
                </Stack>
              </CardContent>

              <CardMedia
                component="img"
                sx={{
                  height: { xs: 200, md: 300 },
                  objectFit: "cover",
                }}
                image="/landingpage/3.png"
                alt="Ministry of Electronics and Information Technology"
              />
            </Card>

            {/* Startup Challenge Section */}
            <Card
              elevation={3}
              sx={{
                mb: 4,
                borderRadius: 3,
                overflow: "hidden",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <EmojiEventsIcon
                    sx={{ mr: 2, fontSize: 40, color: "warning.main" }}
                  />
                  <Typography
                    variant="h5"
                    component="h2"
                    fontWeight="bold"
                    color="primary"
                  >
                    Startup Challenge: Blockchain & Web3 Innovation
                  </Typography>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "1.1rem",
                    lineHeight: 1.7,
                    color: "text.secondary",
                    mb: 3,
                  }}
                >
                  Meity aims to conduct a startup challenge for the development
                  of citizen centric innovative solutions using Blockchain and
                  Web3, thereby promoting adoption and usage of Blockchain
                  Technology which provides transparent, tamper resistance
                  storage and audit trail of transactions for future
                  verification. The applicants of the challenge would undergo
                  different levels of scrutiny and 40 applicants would be
                  shortlisted during the ideation to PoC phase for funding to
                  carry out further development in various stages into minimal
                  viable product and deployment. The challenge will finally
                  identify 10 winners from 10 different domains, among the 40
                  applicants. The total prize money would be distributed to the
                  various stage wise winners during PoC, Minimum Viable Product
                  (MVP), deployment stages of the challenge. Each stage winners
                  would undergo rigorous reviews by expert review committee
                  followed by jury committee, awarding them at each stage who
                  then progress to the next stage of the challenge. Through this
                  initiative, Meity intends to foster an ecosystem for
                  innovative applications around Web3 and Blockchain, empowering
                  startups to translate their ideas into tangible products,
                  across eminent sectoral themes/ domains like Agriculture,
                  Health, Finance, Insurance, Power, Tourism, Education,
                  eGoverance etc
                </Typography>

                {/* Challenge Process */}
                <Box mb={4}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary"
                    mb={2}
                  >
                    Challenge Process & Stages
                  </Typography>
                  <Grid container spacing={2}>
                    {challengeStages.map((stage, index) => (
                      <Grid item xs={12} sm={6} key={index}>
                        <Card
                          variant="outlined"
                          sx={{
                            height: "100%",
                            transition: "all 0.2s",
                            "&:hover": {
                              borderColor: "primary.main",
                              transform: "translateY(-2px)",
                            },
                          }}
                        >
                          <CardContent>
                            <Typography
                              variant="h6"
                              color="primary"
                              fontWeight="bold"
                              gutterBottom
                            >
                              {stage.stage}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              gutterBottom
                            >
                              <strong>Participants:</strong>{" "}
                              {stage.participants}
                            </Typography>
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              gutterBottom
                            >
                              {stage.description}
                            </Typography>
                            <Chip
                              label={stage.prize}
                              size="small"
                              color="success"
                              variant="outlined"
                              sx={{ mt: 1 }}
                            />
                          </CardContent>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </Box>

                {/* Challenge Domains */}
                <Box mb={3}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary"
                    mb={2}
                  >
                    Focus Domains
                  </Typography>
                  <Grid container spacing={1}>
                    {challengeDomains.map((domain, index) => (
                      <Grid item xs={12} sm={6} md={4} key={index}>
                        <Chip
                          label={domain}
                          variant="outlined"
                          color="primary"
                          size="small"
                          sx={{
                            width: "100%",
                            justifyContent: "flex-start",
                            mb: 1,
                          }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Box>
              </CardContent>

              {/* <CardMedia
                component="img"
                sx={{
                  height: { xs: 200, md: 300 },
                  objectFit: "cover",
                }}
                image="/landingpage/1.png"
                alt="Blockchain and Web3 Innovation Challenge"
              /> */}
            </Card>

            {/* NBF  Section */}
            <Card
              elevation={3}
              sx={{
                mb: 4,
                borderRadius: 3,
                overflow: "hidden",
                transition: "transform 0.2s ease-in-out",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: 6,
                },
              }}
            >
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={3}>
                  <LinkIcon
                    sx={{ mr: 2, fontSize: 40, color: "warning.main" }}
                  />
                  <Typography
                    variant="h5"
                    component="h2"
                    fontWeight="bold"
                    color="primary"
                  >
                    Vishvasya – A National Blockchain Technology Stack
                  </Typography>
                </Box>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "1.1rem",
                    lineHeight: 1.7,
                    color: "text.secondary",
                    mb: 3,
                  }}
                >
                  Startup Challenge participants can utilize Vishvasya – the
                  National Blockchain Technology Stack to build and deploy
                  Blockchain applications. The participants will be able to
                  deploy final production grade applications in Vishvasya
                  infrastructure in co-ordnation with the Government end user
                  department. If the participants use Hyperledger Fabric or
                  Sawtooth as the Blockchain platform, they can additionally
                  leverage functionalities such as setting up of Blockchain
                  network, managing nodes on designated VMs, access smart
                  contract templates, security audit & deploy smart contracts
                  written in Node.js or Go, and use generic REST APIs to
                  integrate their applications to access smart contract
                  functionalities
                </Typography>
              </CardContent>

              <CardMedia
                component="img"
                sx={{
                  height: { xs: 200, md: 300 },
                  objectFit: "cover",
                }}
                image="/landingpage/1.png"
                alt="Blockchain and Web3 Innovation Challenge"
              />
            </Card>
            {/* Additional Information Accordion */}
            <Card elevation={2} sx={{ borderRadius: 3 }}>
              <CardContent sx={{ p: 0 }}>
                {/* <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="h6" fontWeight="bold">
                      Key Benefits for Participants
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <Typography variant="body2" paragraph>
                          • Funding support at multiple stages
                        </Typography>
                        <Typography variant="body2" paragraph>
                          • Mentorship from industry experts
                        </Typography>
                        <Typography variant="body2" paragraph>
                          • Access to government networks
                        </Typography>
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <Typography variant="body2" paragraph>
                          • Technology infrastructure support
                        </Typography>
                        <Typography variant="body2" paragraph>
                          • Market validation opportunities
                        </Typography>
                        <Typography variant="body2" paragraph>
                          • Incubation and acceleration programs
                        </Typography>
                      </Grid>
                    </Grid>
                  </AccordionDetails>
                </Accordion> */}

                <Accordion>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant="h6" fontWeight="bold">
                      Evaluation Criteria
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" paragraph sx={{
                    fontSize: "1.1rem",
                    lineHeight: 1.7,
                    mb: 3,
                  }}>
                      Solutions will be evaluated based on innovation, technical
                      feasibility, scalability, social impact, and potential for
                      citizen-centric applications. Expert review committees and
                      jury panels will assess each submission through rigorous
                      evaluation processes.
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              </CardContent>
            </Card>
          </Grid>

          {/* Enhanced Sidebar */}
          <Grid item xs={12} lg={4}>
            <Box sx={{ position: "sticky", top: 20 }}>
              {/* Quick References */}
              <Card elevation={3} sx={{ mb: 3, borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Box display="flex" alignItems="center" mb={2}>
                    <LaunchIcon sx={{ mr: 1, color: "primary.main" }} />
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      Quick References
                    </Typography>
                  </Box>

                  <List sx={{ p: 0 }}>
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open("https://www.meity.gov.in/", "_blank")
                        }
                        sx={{
                          borderRadius: 2,
                          mb: 1,
                          "&:hover": {
                            bgcolor: "primary.light",
                            color: "white",
                          },
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary="MeitY Official Website"
                          secondary="Ministry Portal"
                        />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open(
                            "https://blockchain.meity.gov.in/",
                            "_blank"
                          )
                        }
                        sx={{
                          borderRadius: 2,
                          mb: 1,
                          "&:hover": {
                            bgcolor: "secondary.light",
                            color: "white",
                          },
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary="National Blockchain Framework"
                          secondary="Blockchain Initiative"
                        />
                      </ListItemButton>
                    </ListItem>

                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() =>
                          window.open("https://www.cdac.in/", "_blank")
                        }
                        sx={{
                          borderRadius: 2,
                          "&:hover": {
                            bgcolor: "success.light",
                            color: "white",
                          },
                        }}
                      >
                        <ListItemIcon>
                          <LaunchIcon sx={{ fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText
                          primary="C-DAC"
                          secondary="Technology Partner"
                        />
                      </ListItemButton>
                    </ListItem>
                  </List>
                </CardContent>
              </Card>

              {/* Key Statistics */}
              <Card elevation={3} sx={{ mb: 3, borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary"
                    mb={2}
                  >
                    Challenge Statistics
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid item xs={6}>
                      <Box
                        textAlign="center"
                        p={2}
                        bgcolor="primary.light"
                        borderRadius={2}
                      >
                        <Typography
                          variant="h4"
                          fontWeight="bold"
                          color="white"
                        >
                          40
                        </Typography>
                        <Typography variant="caption" color="white">
                          Selected for PoC
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={6}>
                      <Box
                        textAlign="center"
                        p={2}
                        bgcolor="secondary.light"
                        borderRadius={2}
                      >
                        <Typography
                          variant="h4"
                          fontWeight="bold"
                          color="white"
                        >
                          10
                        </Typography>
                        <Typography variant="caption" color="white">
                          Final Winners
                        </Typography>
                      </Box>
                    </Grid>
                    <Grid item xs={12}>
                      <Box
                        textAlign="center"
                        p={2}
                        bgcolor="success.light"
                        borderRadius={2}
                      >
                        <Typography
                          variant="h6"
                          fontWeight="bold"
                          color="white"
                        >
                          Multiple Domains
                        </Typography>
                        <Typography variant="caption" color="white">
                          Cross-sector Innovation
                        </Typography>
                      </Box>
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>

              {/* Important Dates (you can customize this) */}
              <Card elevation={3} sx={{ borderRadius: 3 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    color="primary"
                    mb={2}
                  >
                    Important Information
                  </Typography>

                  <Stack spacing={2}>
                    <Box>
                      <Typography
                        variant="subtitle2"
                        color="primary"
                        fontWeight="bold"
                      >
                        Technology Focus
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Blockchain & Web3 Solutions
                      </Typography>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography
                        variant="subtitle2"
                        color="primary"
                        fontWeight="bold"
                      >
                        Target Audience
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Innovative Startups & Entrepreneurs
                      </Typography>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography
                        variant="subtitle2"
                        color="primary"
                        fontWeight="bold"
                      >
                        Application Focus
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Citizen-Centric Solutions
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
