// components/InfoSection.js
import { Grid, Typography, Box, List, ListItem, ListItemText } from "@mui/material";
import Image from "next/image";

export default function InfoSection({ 
  title, 
  description, 
  points = [], 
  imageSrc, 
  imageAlt = "Image", 
  reverse = false 
}) {
  return (
    <Grid container spacing={4} alignItems="center" sx={{ my: 5, px: 2 }}>
      <Grid item xs={12} md={6} order={{ xs: 1, md: reverse ? 2 : 1 }}>
        <Box sx={{ position: "relative", width: "100%", height: "100%", minHeight: 300 }}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            layout="responsive"
            width={600}
            height={400}
            objectFit="cover"
            style={{ borderRadius: "12px" }}
          />
        </Box>
      </Grid>
      <Grid item xs={12} md={6} order={{ xs: 2, md: reverse ? 1 : 2 }}>
        <Typography variant="h4" component="h2" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1" sx={{ mb: 2 }}>
          {description}
        </Typography>
        <List dense>
          {points.map((point, index) => (
            <ListItem key={index} sx={{ pl: 0 }}>
              <ListItemText primary={point} />
            </ListItem>
          ))}
        </List>
      </Grid>
    </Grid>
  );
}
