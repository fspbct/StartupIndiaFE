
import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  MenuItem,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Collapse,
  useTheme,
  useMediaQuery,
  Divider
} from "@mui/material";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import MenuIcon from "@mui/icons-material/Menu";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import axios from "axios";
import { API } from "../api";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
// Base items (visible to everyone by default)
const BASE_ITEMS = [
  { title: "Home", path: "/" },
  // { title: "About", path: "/about" },
    { title: "About Us", path: "/aboutus" },

  // { title: "Register", path: "/registerUser" },
  // { title: "Contact Us", path: "/contact-us" },
    { title: "Contact Us", path: "/contact" },

];

// Role-specific items
const USER_ITEMS = [{ title: "Profile", path: "/userProfile" },{ title: "RegisterStartup", path: "/register" }];

// Admin-specific quick actions (desktop right side + mobile drawer extra items)
const ADMIN_ACTIONS = [
  { title: "Admin Panel", path: "/adminPanel" },
  { title: "AnnouncementPanel", path: "/announceInstructionPanel" },
  { title: "ResultPanel", path: "/adminResult" },
  { title: "RegisterStartup", path: "/register" }
];

function Header() {
  const router = useRouter();

  // UPDATED: helpers for active state and color
  const isActivePath = (path) => router.pathname === path;
  const activeColor = "#FFC107";

  // UI states
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [openSubMenu, setOpenSubMenu] = React.useState("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [openCollapse, setOpenCollapse] = React.useState({});

  // Auth/user state
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [userRole, setUserRole] = React.useState(""); // "user" | "admin" | ""

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // Handlers
  const handleOpenNavMenu = (event, title) => {
    setAnchorEl(event.currentTarget);
    setOpenSubMenu(title);
  };
  const handleCloseNavMenu = () => {
    setAnchorEl(null);
    setOpenSubMenu("");
  };
  const handleMobileDrawerToggle = () =>
    setMobileDrawerOpen((prev) => !prev);
  const handleCollapseClick = (title) => {
    setOpenCollapse((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  // Build dynamic nav for the center desktop section and mobile drawer list
  const buildNavItems = React.useCallback(() => {
    let items = [...BASE_ITEMS];

    if (isLoggedIn && userRole === "user") {
      // Insert RegisterStartup after "Register" to match your desired order
      const insertIndex =
        items.findIndex((i) => i.title === "Register") + 1 || items.length;
      items.splice(insertIndex, 0, ...USER_ITEMS);
    }


    return items;
  }, [isLoggedIn, userRole]);

  const navItems = buildNavItems();

  // Token check and silent refresh
  React.useEffect(() => {
    const checkLogin = async () => {
      let token = localStorage.getItem("accessToken");
      const refreshToken = localStorage.getItem("refreshToken");

      if (!token) {
        setIsLoggedIn(false);
        setUserRole("");
        return;
      }

      const storedRole = localStorage.getItem("userRole");
      if (storedRole) setUserRole(storedRole);

      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const now = Math.floor(Date.now() / 1000);

        if (payload.exp && payload.exp < now) {
          if (refreshToken) {
            try {
              const res = await axios.post(`${API}/api/admin/refresh-token`, {
                refreshToken,
              });
              token = res.data.accessToken;
              localStorage.setItem("accessToken", token);
              setIsLoggedIn(true);
              return;
            } catch (refreshErr) {
              console.error("Refresh token failed:", refreshErr);
              setIsLoggedIn(false);
              localStorage.removeItem("accessToken");
              localStorage.removeItem("refreshToken");
              setUserRole("");
              router.push("/adminLogin");
              return;
            }
          } else {
            setIsLoggedIn(false);
            localStorage.removeItem("accessToken");
            setUserRole("");
            router.push("/adminLogin");
            return;
          }
        }

        setIsLoggedIn(true);
      } catch (err) {
        console.error("Token check failed:", err);
        setIsLoggedIn(false);
        setUserRole("");
      }
    };

    checkLogin();
  }, [router.pathname]);

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("admin");
    localStorage.removeItem("userRole");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserRole("");
    router.push("/login");
  };

  // Mobile drawer menu contents
  const mobileMenu = (
    <Box sx={{ width: 260 }} role="presentation">
      <List>
        {navItems.map((item) => (
          <Box key={item.title}>
            <ListItemButton
              // UPDATED: selected + highlight color for active item
              selected={isActivePath(item.path)}
              sx={{
                "&.Mui-selected": {
                  color: activeColor,
                },
              }}
              onClick={() =>
                item.subItems
                  ? handleCollapseClick(item.title)
                  : (handleMobileDrawerToggle(), router.push(item.path))
              }
              aria-label={
                item.title === "Admin" && userRole === "Admin"
                  ? "Admin"
                  : undefined
              }
            >
              {item.title === "Admin" && userRole === "Admin" ? (
                <ListItemIcon sx={{ color: "#03d9fd", minWidth: 40 }}>
                  <AdminPanelSettingsIcon />
                </ListItemIcon>
              ) : (
                <ListItemText primary={item.title} />
              )}
              {item.subItems ? (
                openCollapse[item.title] ? <ExpandLess /> : <ExpandMore />
              ) : null}
            </ListItemButton>

            {item.subItems && (
              <Collapse in={openCollapse[item.title]} timeout="auto" unmountOnExit>
                <List component="div" disablePadding>
                  {item.subItems.map((sub) => (
                    <ListItemButton
                      key={sub.title}
                      selected={isActivePath(sub.path)}
                      sx={{
                        pl: 4,
                        "&.Mui-selected": {
                          color: activeColor,
                        },
                      }}
                      onClick={() => {
                        handleMobileDrawerToggle();
                        router.push(sub.path);
                      }}
                    >
                      <ListItemText primary={sub.title} />
                    </ListItemButton>
                  ))}
                </List>
              </Collapse>
            )}
          </Box>
        ))}

        {/* Admin extra actions in drawer (only if admin) */}
        {isLoggedIn && userRole === "admin" && (
          <>
            <Divider sx={{ my: 1 }} />
            {ADMIN_ACTIONS.map((action) => (
              <ListItemButton
                key={action.title}
                selected={isActivePath(action.path)}
                sx={{
                  "&.Mui-selected": {
                    color: activeColor,
                  },
                }}
                onClick={() => {
                  router.push(action.path);
                  handleMobileDrawerToggle();
                }}
              >
                <ListItemText primary={action.title} />
              </ListItemButton>
            ))}
          </>
        )}

        {/* Auth action in drawer: Login or Logout */}
        <Divider sx={{ my: 1 }} />
        {!isLoggedIn ? (
          <ListItemButton
            selected={isActivePath("/login")}
            sx={{
              "&.Mui-selected": {
                color: activeColor,
              },
            }}
            onClick={() => {
              router.push("/login");
              handleMobileDrawerToggle();
            }}
          >
            <ListItemText primary="Login" />
          </ListItemButton>
        ) : (
          <ListItemButton
            onClick={() => {
              handleLogout();
              handleMobileDrawerToggle();
            }}
          >
            <ListItemText primary="Logout" />
          </ListItemButton>
        )}
      </List>
    </Box>
  );

  return (
    <>
    
     <AppBar
  position="fixed"
  elevation={2}
  sx={{
    backgroundColor: "#0d47a1",
    backdropFilter: "saturate(120%) blur(6px)",
    minHeight: { xs: 56, sm: 64, md: 72 }, // keeps consistent size
  }}
>

  {/* Logos row: no wrap, fixed height */}
   <Box
      sx={{
        backgroundColor: "#f5f5f5",
        px: 2,
        py: 1,
        height: { xs: 64, sm: 72 },
        display: "flex",
        alignItems: "center",
        // prevent extra height jump
      }}
    >
     <Swiper
  modules={[Autoplay]}
  loop
  speed={4000}
  autoplay={{ delay: 1, disableOnInteraction: false, pauseOnMouseEnter: true }}
  spaceBetween={12}
  slidesPerView={2}
  breakpoints={{
    360: { slidesPerView: 2.5, spaceBetween: 12 },
    480: { slidesPerView: 3, spaceBetween: 14 },
    // 640: { slidesPerView: 4, spaceBetween: 16 },
    // 900: { slidesPerView: 5, spaceBetween: 18 },
    // 1200: { slidesPerView: 6, spaceBetween: 20 },
  }}
  style={{ width: "100%" }}
>

        {[
           { src: "/miety-head.png", alt: "MietY", w: 140 },
          { src: "/28.png", alt: "MeitY", w: 140 },
          { src: "/cdac-head1.png", alt: "C-DAC", w:220 , h : 75},
           { src: "/nbfLogo.png", alt: "NBF", w: 140 },
          { src: "/28.png", alt: "MeitY", w: 140 },
          { src: "/cdac-head1.png", alt: "C-DAC", w: 220 , h: 75 },
         
         
        ].map((logo, i) => (
          <SwiperSlide key={i}>
            <Box sx={{ position: "relative", width: logo.w, height: 56, mx: "auto" }}>
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes={`${logo.w}px`}
                style={{ objectFit: "contain" }}
                priority={i === 0}
              />
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>

        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              minHeight: { xs: 56, md: 64 },
            }}
          >
            {/* LEFT: Brand */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              
        <Typography
  component={Link}
  href="/"
  variant="h6"
  sx={{
    textDecoration: "none",
    color: "white",
    display: "flex",
    flexDirection: { xs: "column", sm: "row" }, // stack on mobile
    alignItems: { xs: "flex-start", sm: "baseline" },
    gap: 0.5,
    fontWeight: 800,
    fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
  }}
>
  Startup Challenge
  <Typography
    component="span"
    variant="subtitle2"
    sx={{
      fontWeight: 700,
      opacity: 0.9,
      whiteSpace: { xs: "normal", sm: "nowrap" }, // allow wrapping only on mobile
    }}
  >
    Driven by Blockchain & Web3 innovation
  </Typography>
</Typography>

            </Box>

            {/* CENTER: Desktop Menu */}
{/* CENTER: Desktop Menu */}
<Box sx={{ display: { xs: "none", md: "flex" }, gap: 1.5 }}>
  {navItems.map((item) => {
    const active = isActivePath(item.path);
    return (
      <Button
        key={item.title}
        onClick={(e) => {
          if (item.subItems) {
            handleOpenNavMenu(e, item.title);
          } else {
            router.push(item.path);
          }
        }}
        sx={{
          color: active ? activeColor : "white",
          textTransform: "none",
          fontSize: "1.05rem",
          fontWeight: active ? 700 : 500,
          px: 1.5,
          borderBottom: active ? `2px solid ${activeColor}` : "2px solid transparent",
          borderRadius: 0,
          "&:hover": { backgroundColor: "rgba(255,255,255,0.12)" },
        }}
      >
        {item.title}
      </Button>
    );
  })}

  {/* Admin quick actions (only when logged in as admin) */}
  {isLoggedIn && userRole === "admin" && (
    <>
      {ADMIN_ACTIONS.map((action) => {
        const active = isActivePath(action.path);
        return (
          <Button
            key={action.title}
            onClick={() => router.push(action.path)}
            sx={{
              color: active ? activeColor : "#FFC107",
              textTransform: "none",
              fontSize: "1.05rem",
              fontWeight: active ? 700 : 600,
              px: 1.5,
              borderBottom: active ? `2px solid ${activeColor}` : "2px solid transparent",
              borderRadius: 0,
              "&:hover": { backgroundColor: "rgba(255,255,255,0.12)" },
            }}
          >
            {action.title}
          </Button>
        );
      })}
    </>
  )}

  {/* Auth actions */}
  {!isLoggedIn ? (
    <Button
      onClick={() => router.push("/login")}
      variant="outlined"
      sx={{
        ml: 2,
        color: "white",
        borderColor: "rgba(255,255,255,0.6)",
        textTransform: "none",
        "&:hover": { borderColor: "white", background: "transparent" },
      }}
    >
      Login
    </Button>
  ) : (
    <Button
      onClick={handleLogout}
      variant="outlined"
      sx={{
        ml: 2,
        color: "white",
        borderColor: "rgba(255,255,255,0.6)",
        textTransform: "none",
        "&:hover": { borderColor: "white", background: "transparent" },
      }}
    >
      Logout
    </Button>
  )}
</Box>




            

            {/* Mobile Menu Icon */}
            <Box sx={{ display: { xs: "flex", md: "none" } }}>
              <IconButton onClick={handleMobileDrawerToggle} sx={{ color: "white" }}>
                <MenuIcon />
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
        
      </AppBar>
 {/* This creates the proper spacing */}
    <Toolbar />
      {/* Mobile Drawer */}
     <Drawer
  anchor="left"
  open={mobileDrawerOpen}
  onClose={handleMobileDrawerToggle}
  PaperProps={{
    sx: { width: { xs: "80%", sm: 280 } }, // responsive drawer width
  }}
>
        {mobileMenu}
      </Drawer>
    </>
  );
}

export default Header;
