// import { Box, Toolbar } from "@mui/material";
// import Header from "./Header";
// import Footer from "./Footer";
// import { useAuth } from "../context/AuthContext";

// function Layout({ children }) {
//   const { role } = useAuth();
//   console.log("role from layout page::", role);

//   return (
//     <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
//       <Header />
//       <Toolbar />

//       <Box component="main" sx={{ flexGrow: 1 }}>
//         {children}
//       </Box>

//       <Footer />
//     </Box>
//   );
// }

// export default Layout;
import { Box, Toolbar } from "@mui/material";
import Header from "./Header";
import Footer from "./Footer";
import { useAuth } from "../context/AuthContext";
import { useRouter } from 'next/router';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/autoplay';

function Layout({ children }) {
  const { role } = useAuth();
  const router = useRouter();
  
  // Check if current page is landing page
  const isLandingPage = router.pathname === '/';
  
  const partnerLogos = [
    { src: '/MeiTy.png', alt: 'Partner 1', url: 'https://partner1.com' },
    { src: '/meity-logo.png', alt: 'Partner 2', url: 'https://partner2.com' },
    { src: '/cdac-new.png', alt: 'Partner 3', url: 'https://partner3.com' },
    { src: '/4.png', alt: 'Partner 4', url: 'https://partner4.com' },
    { src: '/4.png', alt: 'Partner 5', url: 'https://partner5.com' },
    { src: '/MeiTy.png', alt: 'Partner 1', url: 'https://partner1.com' },
    { src: '/meity-logo.png', alt: 'Partner 2', url: 'https://partner2.com' },
    { src: '/cdac-new.png', alt: 'Partner 3', url: 'https://partner3.com' },
    { src: '/4.png', alt: 'Partner 4', url: 'https://partner4.com' },
    { src: '/4.png', alt: 'Partner 5', url: 'https://partner5.com' },
  ];

  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <Toolbar />

      {/* Conditional Logo Carousel Section - Only on Landing Page */}
      {/* {isLandingPage && (
        <Box 
          sx={{ 
            backgroundColor: 'white',
            py: { xs: 2, md: 3 },
            position: 'static',
            borderBottom: '1px solid #e0e0e0',
          }}
        >
          <Swiper
            modules={[Autoplay]}
            spaceBetween={30}
            slidesPerView="auto"
            loop={true}
            autoplay={{
              delay: 0,
              disableOnInteraction: false,
            }}
            speed={3000}
            allowTouchMove={false}
            breakpoints={{
              320: { slidesPerView: 3, spaceBetween: 20 },
              640: { slidesPerView: 4, spaceBetween: 30 },
            }}
          >
            {partnerLogos.map((logo, index) => (
              <SwiperSlide key={index} style={{ width: 'auto' }}>
                <Box
                  component="a"
                  href={logo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    height: 80,
                    textDecoration: 'none',
                  }}
                >
                  <Box
                    component="img"
                    src={logo.src}
                    alt={logo.alt}
                    sx={{
                      height: 50,
                      width: 'auto',
                      maxWidth: 120,
                      objectFit: 'contain',
                      transition: 'filter 0.3s ease',
                      '&:hover': { filter: 'grayscale(0%)' },
                    }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      )} */}

      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      <Footer />
    </Box>
  );
}

export default Layout;
