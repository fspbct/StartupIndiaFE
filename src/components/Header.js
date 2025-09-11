import * as React from "react";
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Container,
  Button,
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
import { useCallback } from "react";

import ProfileButton from './ProfileButton';


// Base items (visible to everyone by default)
const BASE_ITEMS = [
  { title: "Home", path: "/" },
  { title: "About Us", path: "/aboutus" },
  { title: "Contact Us", path: "/contact" },
];

// Role-specific items
const USER_ITEMS = [{ title: "Profile", path: "/userProfile" },{ title: "Register", path: "/register" }];

// Admin-specific quick actions (desktop right side + mobile drawer extra items)
const ADMIN_ACTIONS = [
  { title: "Submissions", path: "/adminPanel" },
  { title: "Announcement", path: "/announceInstructionPanel" },
  { title: "Result", path: "/adminResult" },
  { title: "Register", path: "/register" }
];

function Header() {
  const router = useRouter();

  // UPDATED: helpers for active state and color
  // const isActivePath = (path) => router.pathname === path;
  // Move this outside your component or memoize it


const handleProfile = () => {
    // Navigate to profile page
    console.log('Opening profile...');
  };

  const handleSettings = () => {
    // Navigate to settings page
    console.log('Opening settings...');
  };

 



const isActivePath = useCallback((path) => {
  return router.pathname === path;
}, [router.pathname]);

  const activeColor = "#FFC107";

  // UI states
  const [anchorEl, setAnchorEl] = React.useState(null);
  const [openSubMenu, setOpenSubMenu] = React.useState("");
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [openCollapse, setOpenCollapse] = React.useState({});

  // Auth/user state
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [userRole, setUserRole] = React.useState(""); // "user" | "admin" | ""

  const [userProfile, setUserProfile] = React.useState([]); // "user" | "admin" | ""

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

      const userprofiledata = JSON.parse(localStorage.getItem("user"));

setUserProfile(userprofiledata)
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        const now = Math.floor(Date.now() / 1000);

        if (payload.exp && payload.exp < now) {
          if (refreshToken) {
            try {
              const res = await axios.post(`${API}/users/refresh-token`, {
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
              router.push("/login");
              return;
            }
          } else {
            setIsLoggedIn(false);
            localStorage.removeItem("accessToken");
            setUserRole("");
            router.push("/login");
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
  console.log('user profile', userProfile)
 const user = {
    name: userProfile.name,
    email: userProfile.email,
    role: userProfile.role,
    avatar: null // or URL to user's avatar image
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
          <>
            <ListItemButton
              selected={isActivePath("/registerUser")}
              sx={{
                "&.Mui-selected": {
                  color: activeColor,
                },
              }}
              onClick={() => {
                router.push("/registerUser");
                handleMobileDrawerToggle();
              }}
            >
              <ListItemText primary="Sign Up" />
            </ListItemButton>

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
          </>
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
          minHeight: { xs: 56, sm: 64, md: 72 },
        }}
      >
        {/* Logos row: fixed 3 logos at equal distance */}
        <Box
          sx={{
            backgroundColor: "#f5f5f5",
            px: 2,
            py: 1,
            height: { xs: 64, sm: 72 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly", // Equal spacing between logos
          }}
        >
          {/* MeitY Logo */}
          <Box 
            sx={{ 
              position: "relative", 
              width: { xs: 120, sm: 140, md: 160 }, 
              height: { xs: 40, sm: 50, md: 56 }
            }}
          >
            <Image
              src="/miety-head.png"
              alt="MietY"
              fill
              style={{ objectFit: "contain" }}
              priority
            />
          </Box>

          {/* Startup Challenge Logo */}
          <Box 
            sx={{ 
              position: "relative", 
              width: { xs: 120, sm: 140, md: 160 }, 
              height: { xs: 40, sm: 50, md: 56 }
            }}
          >
            <Image
              src="/logo-3.png"
              alt="Startup Challenge"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>

          {/* NBF Logo */}
          <Box 
            sx={{ 
              position: "relative", 
              width: { xs: 120, sm: 140, md: 160 }, 
              height: { xs: 40, sm: 50, md: 56 }
            }}
          >
            <Image
              src="/nbfLogo.png"
              alt="NBF"
              fill
              style={{ objectFit: "contain" }}
            />
          </Box>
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
            {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Typography
                component={Link}
                href="/"
                variant="h6"
                sx={{
                  textDecoration: "none",
                  color: "white",
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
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
                    whiteSpace: { xs: "normal", sm: "nowrap" },
                  }}
                >
                  Driven by Blockchain & Web3 innovation
                </Typography>
              </Typography>
            </Box> */}

            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
  <Typography
    component={Link}
    href="/"
    variant="h6"
    sx={{
      textDecoration: "none",
      color: "white",
      display: "flex",
      flexDirection: "column",  // Always stack vertically
      alignItems: "flex-start",
      gap: 0.2,  // Reduced gap for better tagline appearance
      fontWeight: 800,
      fontSize: { xs: "1rem", sm: "1.25rem", md: "1.5rem" },
    }}
  >
    {/* Main title - always on one line */}
    <Box component="span" sx={{ whiteSpace: "nowrap" }}>
      Startup Challenge
    </Box>
    
    {/* Tagline - italic and smaller */}
    <Typography
      component="span"
      variant="caption"  // Changed from subtitle2 to caption for tagline appearance
      sx={{
        fontWeight: 400,  // Lighter weight for tagline
        fontStyle: "italic",  // Made italic
        opacity: 0.8,  // Slightly more subtle
        fontSize: { xs: "0.9rem", sm: "0.9rem", md: "0.92rem" },  // Smaller font size
        color: "rgba(255, 255, 255, 0.9)",  // Slightly muted color
        whiteSpace: "nowrap",  // Prevent wrapping if space allows
        lineHeight: 1.2,
      }}
    >
      Driven by Blockchain & Web3 innovation
    </Typography>
  </Typography>
</Box>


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
                          color: active ? activeColor : "white",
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
                <>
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

                  <Button
                    onClick={() => router.push("/registerUser")}
                    variant="outlined"
                    sx={{
                      color: "white",
                      borderColor: "rgba(255,255,255,0.6)",
                      textTransform: "none",
                      "&:hover": { borderColor: "white", background: "transparent" },
                    }}
                  >
                    Sign Up
                  </Button>
                </>
              ) : (
                // <Button
                //   onClick={handleLogout}
                //   variant="outlined"
                //   sx={{
                //     ml: 2,
                //     color: "white",
                //     borderColor: "rgba(255,255,255,0.6)",
                //     textTransform: "none",
                //     "&:hover": { borderColor: "white", background: "transparent" },
                //   }}
                // >
                //   Logout
                // </Button>


                <ProfileButton
        user={user}
        onLogout={handleLogout}
        onProfile={handleProfile}
      
      />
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
          sx: { width: { xs: "80%", sm: 280 } },
        }}
      >
        {mobileMenu}
      </Drawer>
    </>
  );
}

export default Header;
