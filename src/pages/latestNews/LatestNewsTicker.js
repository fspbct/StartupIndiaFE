// import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';
// import { keyframes } from '@emotion/react';

// // Scroll animation
// const scrollUp = keyframes`
//   0% { transform: translateY(100%); }
//   100% { transform: translateY(-100%); }
// `;

// const newsItems = [
//   'Govt launches new Startup India portal features.',
//   'Startup India registration crosses 1 million users.',
//   'New funding scheme for Women Entrepreneurs released.',
//   'Tech Startups to get tax incentives till 2030.',
//   'Green startups get special focus in new policy.',
// ];

// export default function LatestNewsTicker() {
//   return (
//     <Box
//       sx={{
//         width: '100%',
//         height: 200,
//         overflow: 'hidden',
//         borderRadius: 2,
//         boxShadow: 2,
//         bgcolor: 'background.paper',
//         p: 2,
//       }}
//     >
//       <Typography variant="h6" sx={{ mb: 1 }}>
//         Latest News
//       </Typography>
//       <Box
//         sx={{
//           height: '150px',
//           overflow: 'hidden',
//           position: 'relative',
//         }}
//       >
//         <Box
//           sx={{
//             display: 'inline-block',
//             animation: `${scrollUp} 15s linear infinite`,
//           }}
//         >
//           <List dense disablePadding>
//             {newsItems.concat(newsItems).map((news, index) => (
//               <ListItem key={index} sx={{ py: 0.5 }}>
//                 <ListItemText
//                   primaryTypographyProps={{ fontSize: '0.9rem' }}
//                   primary={`• ${news}`}
//                 />
//               </ListItem>
//             ))}
//           </List>
//         </Box>
//       </Box>
//     </Box>
//   );
// }


////////////////////=============new ai===========

import React, { useEffect, useState } from 'react';

import { Box, Typography, List, ListItem, ListItemText, useTheme, useMediaQuery } from '@mui/material';
import { keyframes } from '@emotion/react';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import { API } from '../../api';
import { useAuth } from '../../context/AuthContext'; // adjust path if needed
import axios from 'axios';

// Scroll animation
const scrollUp = keyframes`
  0% { transform: translateY(0%); }
  100% { transform: translateY(-100%); }
`;

// const newsItems = [
//   'Govt launches new Startup India portal features.',
//   'Startup India registration crosses 1 million users.',
//   'New funding scheme for Women Entrepreneurs released.',
//   'Tech Startups to get tax incentives till 2030.',
//   'Green startups get special focus in new policy.',
//   'AI/ML startups receive additional support measures.',
//   'Digital India initiative expands to rural areas.',
//   'Blockchain startups get regulatory clarity.',
//   'Startups in Tier 2 and 3 cities see 70% growth.',
//   'MSME Ministry announces ₹500 Cr innovation grant fund.',
//   'Startup India Yatra to cover 20 new states in 2025.',
//   'EduTech startups to benefit from NEP 2020 framework.',
//   'Drone startups to receive priority in Make in India.',
//   'Startup ecosystem gets $1.2B global funding in Q2.',
//   'Mentorship network expanded to support deep-tech founders.',
//   'Government to launch National Startup Day celebrations.',
//   'Startups to receive fast-track patent and IP services.',
//   'AgriTech innovations backed under Atal Innovation Mission.',
//   'Women-led startups to get priority in procurement bids.',
//   'Startup India Seed Fund Scheme disburses ₹450 Cr in 2024.',
// ];


export default function LatestNewsTicker() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
      const admin = useAuth();
  
    const [newsItems, setNewsItems] = useState([]);

  useEffect(() => {
    axios
      .get(`${API}/announcements`, {
        headers: {
          'Authorization': `Bearer ${admin?.accessToken}`
        }
      })
      .then((res) => {
        if (Array.isArray(res.data)) {
          // Filter active announcements (if needed)
          const activeAnnouncements = res.data.filter(item => item.active);
          setNewsItems(activeAnnouncements);
        } else {
          console.error('Unexpected API response:', res.data);
        }
      })
      .catch((err) => {
        console.error('Error fetching announcements:', err);
      });
  }, [admin?.accessToken]);
  return (
    <Box
      sx={{
        width: '100%',
        minWidth: { xs: 280, md: 320 }, // Ensure minimum width
        height: { xs: 250, md: 300 }, // Responsive height
        overflow: 'hidden',
        borderRadius: 2,
        boxShadow: 3,
        bgcolor: 'background.paper',
        border: '1px solid',
        borderColor: 'divider',
        p: 2,
        position: 'relative',
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <NewspaperIcon sx={{ mr: 1, color: 'primary.main' }} />
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 'bold',
            color: 'primary.main',
            fontSize: { xs: '1rem', md: '1.25rem' }
          }}
        >
          Annoncements
        </Typography>
      </Box>

      {/* News Content Container */}
      <Box
        sx={{
          height: { xs: '180px', md: '220px' },
          overflow: 'hidden',
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '20px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,0))',
            zIndex: 1,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: '20px',
            background: 'linear-gradient(to top, rgba(255,255,255,1), rgba(255,255,255,0))',
            zIndex: 1,
          },
        }}
      >
        {/* Scrolling Content */}
        <Box
         sx={{
          display: 'inline-block',
          animation: `${scrollUp} ${isMobile ? '10s' : '10s'} linear infinite`,
          '&:hover': {
            animationPlayState: 'paused',
          },
        }}
        
        >
          {/* <List dense disablePadding>
            {newsItems.concat(newsItems).map((news, index) => (
              <ListItem 
                key={index} 
                sx={{ 
                  py: 1,
                  px: 0,
                  '&:hover': {
                    bgcolor: 'action.hover',
                    borderRadius: 1,
                  },
                  transition: 'background-color 0.2s ease',
                }}
              >
                <ListItemText
                  primaryTypographyProps={{ 
                    fontSize: { xs: '0.85rem', md: '0.9rem' },
                    lineHeight: 1.4,
                    color: 'text.primary',
                  }}
                  primary={
                    <Box component="span" sx={{ display: 'flex', alignItems: 'flex-start' }}>
                      <Box 
                        component="span" 
                        sx={{ 
                          color: 'primary.main', 
                          mr: 1, 
                          fontSize: '1.2em',
                          lineHeight: 1,
                          mt: 0.2
                        }}
                      >
                        •
                      </Box>
                      <Box component="span">{news}</Box>
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List> */}

     <List dense disablePadding>
  {newsItems.map((item, index) => (
    <ListItem
      key={item._id || index}
      sx={{
        py: 1,
        px: 0,
        '&:hover': {
          bgcolor: 'action.hover',
          borderRadius: 1,
        },
        transition: 'background-color 0.2s ease',
      }}
    >
      <ListItemText
        primaryTypographyProps={{
          fontSize: { xs: '0.85rem', md: '0.9rem' },
          lineHeight: 1.4,
          color: 'text.primary',
        }}
        primary={
          <Box component="span" sx={{ display: 'flex', alignItems: 'flex-start' }}>
            <Box
              component="span"
              sx={{
                color: 'primary.main',
                mr: 1,
                fontSize: '1.2em',
                lineHeight: 1,
                mt: 0.2
              }}
            >
              •
            </Box>
            <Box component="span">{item.announcement}</Box>
          </Box>
        }
      />
    </ListItem>
  ))}
</List>

        </Box>
      </Box>

    </Box>
  );
}