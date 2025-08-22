// import { Box, Grid, Typography } from '@mui/material';
// import Image from 'next/image'; // optional for side image

// const StartupHighlights = () => {
//   return (
//     <Box sx={{ py: 6, px: { xs: 2, md: 6 }, backgroundColor: '#f5f5f5' }}>
//       <Grid container spacing={4} alignItems="center">
//         {/* Text Section */}
//         <Grid item xs={12} md={7}>
//           <Typography
//             variant="h4"
//             component="h2"
//             gutterBottom
//             align="center"
//             sx={{ fontWeight: 'bold', mb: 3 }}
//           >
//             Startup Highlights
//           </Typography>
//           <Typography variant="body1" sx={{ textAlign: 'justify', lineHeight: 1.8 }}>
//             Centre for Development of Advanced Computing (C-DAC) is the premier R&D organization of
//             the Ministry of Electronics and Information Technology (MeitY) for carrying out R&D in
//             IT, Electronics and associated areas.
//             <br /><br />
//             C-DAC Hyderabad centre is actively involved in R&D in emerging technologies such as
//             Cyber Security, Blockchain & Web3, AI/ML and IoT & 5G Technologies.
//             <br /><br />
//             Collaboration of various stakeholders such as Government, R&D Labs, User Agencies and
//             tech startups contributes towards the growth and sustainability of the startup
//             ecosystem.
//             <br /><br />
//             This national conclave from C-DAC Hyderabad in association with MeitY Startup Hub,
//             Government of India is an effort in this direction.
//           </Typography>
//         </Grid>

//         {/* Optional Side Image */}
//         <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'block' } }}>
//           <Box sx={{ textAlign: 'center' }}>
//             <Image
//               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" // replace with your image
//               alt="Startup Highlights"
//               width={400}
//               height={300}
//               style={{ borderRadius: 8 }}
//               priority
//             />
//           </Box>
//         </Grid>
//       </Grid>
//     </Box>
//   );
// };

// export default StartupHighlights;

// import { Box, Grid, Typography, Paper } from '@mui/material';
// import Image from 'next/image';

// const StartupHighlights = () => {
//   return (
//     <Box sx={{ py: 8, px: { xs: 2, md: 6 }, backgroundColor: '#f5f5f5' }}>
//       <Paper
//         elevation={4}
//         sx={{
//           borderRadius: 4,
//           p: { xs: 3, md: 4 },
//           backgroundColor: '#ffffff',
//           boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
//         }}
//       >
//         <Grid container spacing={4} alignItems="center">
//           {/* Text Section */}
//           <Grid item xs={12} md={12}>
          
//             <Box sx={{ textAlign: 'justify', pr: { md: 2 } }}>
            

//               <Box mt={2}>
//                 <Typography variant="h5" sx={{ fontWeight: 600, color: '#2e3c50', mb: 1 }}>
//                   Guidelines for Startup Challenge
//                 </Typography>

//                 <Typography
//   variant="body2"
//   sx={{
//     color: '#555',
//     lineHeight: 1.8,
//     fontSize: { xs: '1rem', md: '1.0rem' }, // Responsive font size
//   }}
// >
//   <strong>Eligibility Criteria:</strong><br />
//   1. Must be DPIIT-recognized with valid certification.<br />
//   2. Must have a hardware/software product or solution in the blockchain/Web3 space.<br />
//   3. Must have all applicable business registrations (CE, FSSAI, GST, etc.).<br />
//   4. No defaults in last 3 financial years by the startup or promoters.<br />
//   5. Must submit audited/provisional financial statements of up to 3 years based on startup age.<br /><br />

//   <strong>Rules for Startup Challenge:</strong><br />
//   1. Participation is voluntary.<br />
//   2. A startup can apply in max 2 categories.<br />
//   3. Gov. of India may use startup’s details/media for promotional use.<br />
//   4. False information may lead to disqualification.<br />
//   5. Jury decisions are final; awards may not be presented in all categories.<br />
//   6. MEITY reserves full rights to modify/suspend the challenge.<br />
//   7. No travel/presentation allowances will be provided.
// </Typography>

//               </Box>
//             </Box>
//           </Grid>

//           {/* Image Section */}
//           {/* <Grid item xs={12} md={5} sx={{ textAlign: 'center' }}>
//             <Image
//               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
//               alt="Startup Highlights"
//               width={400}
//               height={300}
//               style={{
//                 borderRadius: 12,
//                 objectFit: 'cover',
//                 boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
//                 maxWidth: '100%',
//                 height: 'auto',
//               }}
//               priority
//             />
//           </Grid> */}
//         </Grid>
//       </Paper>
//     </Box>
//   );
// };

// export default StartupHighlights;


///////////==============new animated============////////////
import {
  Box,
  Grid,
  Typography,
  Paper,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Fade,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Image from 'next/image';
import { useRouter } from 'next/router';

const StartupHighlights = () => {
  const router = useRouter();

  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 6 }, backgroundColor: '#f5f5f5' }}>
      <Fade in timeout={800}>
        <Paper
          elevation={4}
          sx={{
            borderRadius: 4,
            p: { xs: 3, md: 4 },
            backgroundColor: '#ffffff',
            boxShadow: '0 4px 20px rgba(0,0,0,0.05)',
          }}
        >
          <Grid container spacing={4}>
            <Grid item xs={12}>
              <Typography
                variant="h4"
                sx={{ fontWeight: 700, color: '#2e3c50', textAlign: 'center', mb: 3 }}
              >
                Startup Challenge Guidelines
              </Typography>

              <Accordion defaultExpanded>
              <AccordionSummary
  expandIcon={<ExpandMoreIcon />}
  sx={{
    fontWeight: 'bold',
    '& .MuiTypography-root': {
    
      fontWeight: 'bold',
    },
    fontSize: '1.4rem', // increase this as needed

  }}
>
  Guidelines for Startup Challenge
</AccordionSummary>
                <AccordionDetails>
                  <Typography
                    variant="body1"
                    sx={{ color: '#555', lineHeight: 1.8, fontSize: { xs: '1rem', md: '1.1rem' } }}
                  >
                    <strong>Eligibility Criteria:</strong><br />
                    1. Must be DPIIT-recognized with valid certification.<br />
                    2. Must have a hardware/software product or solution in the blockchain/Web3 space.<br />
                    3. Must have all applicable business registrations (CE, FSSAI, GST, etc.).<br />
                    4. No defaults in last 3 financial years by the startup or promoters.<br />
                    5. Must submit audited/provisional financial statements of up to 3 years based on startup age.
                    <br /><br />

                    <strong>Rules for Startup Challenge:</strong><br />
                    1. Participation is voluntary.<br />
                    2. A startup can apply in max 2 categories.<br />
                    3. Gov. of India may use startup’s details/media for promotional use.<br />
                    4. False information may lead to disqualification.<br />
                    5. Jury decisions are final; awards may not be presented in all categories.<br />
                    6. MEITY reserves full rights to modify/suspend the challenge.<br />
                    7. No travel/presentation allowances will be provided.
                  </Typography>
                </AccordionDetails>
              </Accordion>

              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{
    fontWeight: 'bold',
    '& .MuiTypography-root': {
      
      fontWeight: 'bold',
    },
    fontSize: '1.4rem', // increase this as needed
  }}>
                  FAQ
                </AccordionSummary>
                <AccordionDetails>
                 

                  <Box component="ol" sx={{ pl: 3, mt: 2, color: '#555', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.8 }}>
                    <li>Offer startups the opportunity to develop innovative applications using Web3 and Blockchain.</li>
                    <li>Leverage the National Blockchain Stack and strengthen startup expertise in Blockchain tech.</li>
                    <li>Build national capability in Blockchain technology.</li>
                    <li>Promote Make in India solutions under the Digital India initiative, adaptable across India and globally.</li>
                  </Box>
                </AccordionDetails>
              </Accordion>

              <Box sx={{ textAlign: 'center', mt: 4 }}>
                <Button
                  variant="contained"
                  color="primary"
                  sx={{ mx: 1, px: 4, py: 1.5, fontWeight: 600 }}
                  onClick={() => router.push('/register')}
                >
                  Apply Now
                </Button>
                <Button
                  variant="outlined"
                  color="primary"
                  sx={{ mx: 1, px: 4, py: 1.5, fontWeight: 600 }}
                  href="/guidelines.docx" // Replace with actual PDF path
                  target="_blank"
                >
                  Download PDF
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Fade>
    </Box>
  );
};

export default StartupHighlights;
