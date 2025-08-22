import { Box, Grid, Typography, CardContent } from '@mui/material';
import { blue } from '@mui/material/colors';
import Image from 'next/image';

const CustomTypography = ({ children, ...props }) => (
  <Typography component="div" sx={{ lineHeight: 1.8 }} {...props}>
    {children}
  </Typography>
);

// Accepts imageSrc and optional imageSrc2
const SessionDetails = ({ reverse = false, imageSrc, imageSrc2,imageSrc3 }) => {
  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 6 }, backgroundColor: '#f5f5f5' }}>
      <Grid
        container
        spacing={4}
        direction={reverse ? 'row-reverse' : 'row'}
        alignItems="flex-start"
      >
        {/* Left: Text Content */}
        <Grid item xs={12} md={7}>
          <Box display="flex" flexDirection="column" gap={4}>
            {/* Details of Sessions */}
            <CardContent>
              <Typography variant="h4" sx={{ color: blue[600], mb: 1 }}>
                Details of Sessions
              </Typography>
              <CustomTypography color="text.secondary" component="ol">
                <li>Keynotes</li>
                <li>Invited Talks from Unicorns and Research Labs</li>
                <li>Technology demonstration from startups</li>
                <li>Opportunities and Schemes from Government to startups</li>
                <li>
                  Panel discussion with members from Startups, Research Labs,
                  Government and User Agencies.
                </li>
              </CustomTypography>
            </CardContent>

            {/* Who Can Attend */}
            <CardContent>
              <Typography variant="h4" sx={{ color: blue[600], mb: 1 }}>
                Who Can Attend
              </Typography>
              <CustomTypography color="text.secondary">
                Participants from Startups, Officials from State and Central
                Government Ministries/Departments, and Scientists from National
                Research Labs & Institutes.
              </CustomTypography>
            </CardContent>

            {/* Exhibition */}
            <CardContent>
              <Typography variant="h4" sx={{ color: blue[600], mb: 1 }}>
                Exhibition
              </Typography>
              <CustomTypography component="ol" color="text.secondary">
                <li>
                  Products/Solutions/Services in Emerging Technologies from
                  Startups
                </li>
                <li>MeitY Startup schemes</li>
                <li>
                  Competency and Products/Solutions/Services of C-DAC in
                  Emerging Technologies
                </li>
              </CustomTypography>
            </CardContent>
          </Box>
        </Grid>

        {/* Right: One or Two Images */}
        <Grid item xs={12} md={5} sx={{ textAlign: 'center' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Image
              src={imageSrc}
              alt="Session Illustration 1"
              width={500}
              height={350}
              style={{
                borderRadius: 12,
                objectFit: 'cover',
                maxWidth: '100%',
                height: 'auto',
              }}
              priority
            />
            {imageSrc2 && (
              <Image
                src={imageSrc2}
                alt="Session Illustration 2"
                width={500}
                height={350}
                style={{
                  borderRadius: 12,
                  objectFit: 'cover',
                  maxWidth: '100%',
                  height: 'auto',
                }}
                priority
              />
            )}
             {imageSrc2 && (
              <Image
                src={imageSrc3}
                alt="Session Illustration 3"
                width={500}
                height={350}
                style={{
                  borderRadius: 12,
                  objectFit: 'cover',
                  maxWidth: '100%',
                  height: 'auto',
                }}
                priority
              />
            )}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SessionDetails;
