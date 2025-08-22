"use client";
import { Typography, Paper, Grid } from "@mui/material";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";

import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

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
import Box from "@mui/material/Box";

export default function AboutPage() {
  function handleClick(event) {
    event.preventDefault();
  }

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
    <Paper
      sx={{
        pt: { xs: 2, md: 4 },
        px: { xs: 2, md: 10 },
        pb: { xs: 2, md: 4 },
        backgroundColor: "white",
      }}
    >
      {/* Breadcrumbs */}
      <div role="presentation" onClick={handleClick}>
        <Breadcrumbs
          separator={<NavigateNextIcon fontSize="small" />}
          aria-label="breadcrumb"
        >
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="black"
            href="/"
          >
            <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
            Home
          </Link>
          <Link
            underline="hover"
            sx={{ display: "flex", alignItems: "center" }}
            color="inherit"
            href="/aboutus"
          >
            About Us
          </Link>
        </Breadcrumbs>
      </div>

      {/* Main Content wrapped in Box */}
      <Box sx={{ flexGrow: 1, marginTop: 2 }}>
        <Grid container spacing={2}>
          {/* Main Content Area */}
          <Grid item xs={12} md={9}>
            <Typography
              variant="h6"
              align="left"
              color="text.primary"
              mb={2}
              sx={{ fontWeight: "bold" }}
            >
              About Us{" "}
            </Typography>
            <Card sx={{ maxWidth: "100%" }}>
              <CardActionArea>
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    Ministry of Electronics and Information Technology (MeitY),
                    Government of India
                  </Typography>
                  <Typography variant="body2" sx={{ 
    color: "text.secondary",
    fontSize: '1.2rem' // or '18px' or any size you want
  }}>
                    The Ministry of Electronics and Information Technology
                    (MeitY), under Government of India, is a stand-alone
                    ministerial agency, responsible for formulating and
                    implementing national policies and programs aimed at
                    enabling the continuous development of the electronics and
                    IT industry. MeitY’s focus areas include the development,
                    promotion, and regulation of the electronics and IT industry
                    in India, fostering digital governance, enabling innovation
                    in emerging technologies and promoting cybersecurity
                    initiatives within country.
                  </Typography>
                </CardContent>
                <CardMedia
                  component="img"
                  image="/landingpage/3.png"
                  alt="About Us"
                />
              </CardActionArea>

              <CardActionArea>
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    Startup Challenge
                  </Typography>
                  <Typography variant="body" sx={{ 
    color: "text.secondary",
    fontSize: '1.2rem' // or '18px' or any size you want
  }}>
                    Meity aims to conduct a startup challenge for the
                    development of citizen centric innovative solutions using
                    Blockchain and Web3, thereby promoting adoption and usage of
                    Blockchain Technology which provides transparent, tamper
                    resistance storage and audit trail of transactions for
                    future verification. The applicants of the challenge would
                    undergo different levels of scrutiny and 40 applicants would
                    be shortlisted during the ideation to PoC phase for funding
                    to carry out further development in various stages into
                    minimal viable product and deployment. The challenge will
                    finally identify 10 winners from 10 different domains, among
                    the 40 applicants. The total prize money would be
                    distributed to the various stage wise winners during PoC,
                    Minimum Viable Product (MVP), deployment stages of the
                    challenge. Each stage winners would undergo rigorous reviews
                    by expert review committee followed by jury committee,
                    awarding them at each stage who then progress to the next
                    stage of the challenge. Through this initiative, Meity
                    intends to foster an ecosystem for innovative applications
                    around Web3 and Blockchain, empowering startups to translate
                    their ideas into tangible products, across eminent sectoral
                    themes/ domains like
                  </Typography>
                </CardContent>

                <CardMedia
                  component="img"
                  image="/landingpage/1.png"
                  alt="About Us"
                />
              </CardActionArea>
            </Card>
          </Grid>

          {/* Sidebar */}
          <Grid item xs={12} md={3}>
            <Typography
              variant="h6"
              align="center"
              color="text.secondary"
              mb={2}
              sx={{ fontWeight: "bold" }}
            >
              Quick References
            </Typography>

            <nav aria-label="main mailbox folders">
              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() =>
                      window.open("https://www.meity.gov.in/", "_blank")
                    }
                  >
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="MietY" />
                  </ListItemButton>
                </ListItem>
                <Divider />

                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() =>
                      window.open("https://blockchain.meity.gov.in/", "_blank")
                    }
                  >
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="National Blockchain Framework" />
                  </ListItemButton>
                </ListItem>
                <Divider />

                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() =>
                      window.open("https://www.cdac.in/", "_blank")
                    }
                  >
                    <ListItemIcon></ListItemIcon>
                    <ListItemText primary="C-DAC" />
                  </ListItemButton>
                </ListItem>
              </List>
            </nav>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
