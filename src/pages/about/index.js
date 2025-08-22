'use client';
import {
  Typography,
  Paper,
  Card,
  CardMedia,
  CardContent,
  Box,
  Divider,
  IconButton,
  Grid
} from '@mui/material';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/autoplay';

export default function AboutPage() {
  const cardData = [
    {
      title: 'Innovation',
      description:
        'We foster innovation and creativity across sectors by supporting visionary startups.',
      image:
        'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Mentorship',
      description:
        'Connecting founders with experienced mentors and industry experts.',
      image:
        'https://images.unsplash.com/photo-1587620962725-abab7fe55159?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Growth Support',
      description:
        'We help startups scale sustainably through funding, incubation, and exposure.',
      image:
        'https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
    // You can add more cards here
    {
      title: 'Networking',
      description:
        'Building valuable connections within the startup ecosystem and investor community.',
      image:
        'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    },
  ];

  const carouselImages = [
    {
      url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      title: 'Innovation in Technology',
      subtitle: 'Building the future with cutting-edge solutions'
    },
    {
      url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
      title: 'Collaborative Workspace',
      subtitle: 'Where ideas come to life through teamwork'
    },
    {
      url: 'https://images.unsplash.com/photo-1559526324-593bc073d938?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      title: 'Business Growth',
      subtitle: 'Scaling startups to new heights'
    },
  ];

  const videos = [
    'https://www.youtube.com/embed/hBfCX9CqH3g',
    'https://www.youtube.com/embed/FszE6uYdQxM',
  ];

  return (
    <Paper
      sx={{
        pt: { xs: 2, md: 4 },
        px: { xs: 2, md: 10 },
        pb: { xs: 2, md: 4 },
        backgroundColor: '#f5f5f5',
      }}
    >
      {/* Title */}
      <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
        About Startup India
      </Typography>
      <Typography variant="subtitle1" align="center" color="text.secondary" mb={4}>
        Empowering innovation, building the startup ecosystem of tomorrow.
      </Typography>

      {/* Hero Image Carousel */}
      <Box sx={{ position: 'relative', mb: 5 }}>
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={{
            nextEl: '.hero-swiper-button-next',
            prevEl: '.hero-swiper-button-prev',
          }}
          style={{
            '--swiper-pagination-color': '#1976d2',
            '--swiper-pagination-bullet-inactive-color': '#999',
            '--swiper-pagination-bullet-size': '12px',
          }}
        >
          {carouselImages.map((slide, index) => (
            <SwiperSlide key={index}>
              <Box
                sx={{
                  position: 'relative',
                  borderRadius: 3,
                  overflow: 'hidden',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                }}
              >
                <Box
                  component="img"
                  src={slide.url}
                  alt={slide.title}
                  sx={{
                    width: '100%',
                    height: { xs: 250, sm: 350, md: 450 },
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
                    color: 'white',
                    p: { xs: 2, md: 3 },
                  }}
                >
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    sx={{ mb: 1, textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}
                  >
                    {slide.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{ opacity: 0.9, textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}
                  >
                    {slide.subtitle}
                  </Typography>
                </Box>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation for Hero Carousel */}
        <IconButton
          className="hero-swiper-button-prev"
          sx={{
            position: 'absolute',
            left: { xs: 8, md: 16 },
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            backgroundColor: 'rgba(255,255,255,0.9)',
            color: '#1976d2',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            '&:hover': {
              backgroundColor: 'white',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.3s ease',
            width: { xs: 40, md: 48 },
            height: { xs: 40, md: 48 },
          }}
        >
          <ArrowBackIosIcon fontSize="small" />
        </IconButton>

        <IconButton
          className="hero-swiper-button-next"
          sx={{
            position: 'absolute',
            right: { xs: 8, md: 16 },
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            backgroundColor: 'rgba(255,255,255,0.9)',
            color: '#1976d2',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
            '&:hover': {
              backgroundColor: 'white',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.3s ease',
            width: { xs: 40, md: 48 },
            height: { xs: 40, md: 48 },
          }}
        >
          <ArrowForwardIosIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider sx={{ my: 5 }} />

      {/* Cards Carousel Section */}
      <Typography variant="h5" align="center" gutterBottom fontWeight="medium" mb={4}>
        What We Offer
      </Typography>

      <Box sx={{ position: 'relative' }}>
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={20}
          loop={true}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={{
            nextEl: '.cards-swiper-button-next',
            prevEl: '.cards-swiper-button-prev',
          }}
          breakpoints={{
            // Mobile
            320: {
              slidesPerView: 1,
              spaceBetween: 16,
            },
            // Small tablets
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            // Tablets and small desktop
            768: {
              slidesPerView: 2,
              spaceBetween: 24,
            },
            // Desktop
            1024: {
              slidesPerView: 3,
              spaceBetween: 30,
            },
            // Large desktop
            1200: {
              slidesPerView: 3,
              spaceBetween: 32,
            },
          }}
          style={{
            '--swiper-pagination-color': '#1976d2',
            '--swiper-pagination-bullet-inactive-color': '#999',
            '--swiper-pagination-bullet-size': '10px',
            paddingBottom: '50px',
          }}
        >
          {cardData.map((card, idx) => (
            <SwiperSlide key={idx}>
              <Card 
                elevation={4} 
                sx={{ 
                  height: '100%',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.15)',
                  },
                }}
              >
                <CardMedia 
                  component="img" 
                  height="220"
                  image={card.image} 
                  alt={card.title}
                  sx={{
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                  }}
                />
                <CardContent sx={{ p: 3, height: '160px', display: 'flex', flexDirection: 'column' }}>
                  <Typography 
                    variant="h6" 
                    fontWeight="bold" 
                    gutterBottom
                    sx={{ 
                      mb: 2,
                      color: '#1976d2',
                    }}
                  >
                    {card.title}
                  </Typography>
                  <Typography 
                    variant="body2" 
                    color="text.secondary" 
                    lineHeight={1.6}
                    sx={{ 
                      flex: 1,
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                  >
                    {card.description}
                  </Typography>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation for Cards Carousel */}
        <IconButton
          className="cards-swiper-button-prev"
          sx={{
            position: 'absolute',
            left: -20,
            top: '40%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            backgroundColor: 'rgba(25,118,210,0.9)',
            color: 'white',
            boxShadow: '0 4px 12px rgba(25,118,210,0.3)',
            '&:hover': {
              backgroundColor: '#1976d2',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.3s ease',
            width: 44,
            height: 44,
            display: { xs: 'none', md: 'flex' }, // Hide on mobile
          }}
        >
          <ArrowBackIosIcon fontSize="small" />
        </IconButton>

        <IconButton
          className="cards-swiper-button-next"
          sx={{
            position: 'absolute',
            right: -20,
            top: '40%',
            transform: 'translateY(-50%)',
            zIndex: 10,
            backgroundColor: 'rgba(25,118,210,0.9)',
            color: 'white',
            boxShadow: '0 4px 12px rgba(25,118,210,0.3)',
            '&:hover': {
              backgroundColor: '#1976d2',
              transform: 'translateY(-50%) scale(1.1)',
            },
            transition: 'all 0.3s ease',
            width: 44,
            height: 44,
            display: { xs: 'none', md: 'flex' }, // Hide on mobile
          }}
        >
          <ArrowForwardIosIcon fontSize="small" />
        </IconButton>
      </Box>

      <Divider sx={{ my: 5 }} />

      {/* Videos Section */}
      <Typography variant="h5" align="center" gutterBottom fontWeight="medium" mb={4}>
        Learn More About Startup India
      </Typography>
      <Grid container spacing={4} justifyContent="center">
        {videos.map((video, idx) => (
          <Grid item xs={12} md={6} key={idx}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                paddingTop: '56.25%',
                borderRadius: 3,
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: '0 16px 48px rgba(0,0,0,0.18)',
                },
              }}
            >
              <Box
                component="iframe"
                src={video}
                title={`Startup India Video ${idx + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  border: 0,
                }}
              />
            </Box>
          </Grid>
        ))}
      </Grid>
    </Paper>
  );
}
