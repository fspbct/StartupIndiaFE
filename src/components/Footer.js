// components/Footer.js
import { Box, Container, Typography } from "@mui/material";
import Image from "next/image";

function Footer() {
  return (
    <Box sx={{ bgcolor: "primary.main", color: "white", p: 4, mt: 5 }}>
      <Container maxWidth="lg">
        {/* Scrolling Logos */}
        <Box
          sx={{
            overflow: "hidden",
            whiteSpace: "nowrap",
            mb: 3,
            position: "relative",
          }}
        >
          <Box
            sx={{
              overflow: "hidden",
              whiteSpace: "nowrap",
              position: "relative",
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                justifyContent: {
                  xs: "space-evenly",
                  sm: "space-between",
                  md: "space-between",
                }, // auto gaps across the row
                rowGap: { xs: 2, sm: 2.5, md: 3 }, // vertical gap between wrapped rows
                columnGap: 0, // horizontal gaps handled by justifyContent
                width: "100%",
              }}
            >
              {[
                { src: "/logos/meity-logo.png", alt: "MeitY" },
                // { src: "/logos/New C-DAC logo PNG.png", alt: "CDAC" },
                { src: "/cdac-white1.png", alt: "CDAC" },

                { src: "/logo-3.png", alt: "Startup Challenge" },
                                { src: "/nic-logo.png", alt: "NIC" },

              ].map((logo) => (
                <Box
                  key={logo.src + Math.random()}
                  sx={{
                    flex: {
                      xs: "1 1 42%", // ~2 per row on phones
                      sm: "1 1 30%", // ~3 per row on small tablets
                      md: "1 1 22%", // ~4 per row on desktops
                    },
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minWidth: 140, // prevents logos from getting too small
                  }}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={220}
                    height={88}
                    style={{
                      display: "block",
                      height: "60px", // xs
                      width: "auto",
                    }}
                    sizes="(max-width:600px) 160px, (max-width:900px) 180px, 220px"
                  />
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        {/* Footer bottom text */}
        <Box textAlign="center" borderTop={1} pt={2}>
          <Typography variant="body2">
            © {new Date().getFullYear()} Startup Challenge. All Rights Reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
