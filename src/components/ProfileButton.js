import React, { useState } from 'react';
import {
  Button,
  Avatar,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Typography,
  Box,
  Badge
} from '@mui/material';
import {
  Person as PersonIcon,
  Logout as LogoutIcon,
  Settings as SettingsIcon,
  AccountCircle as AccountCircleIcon,
  KeyboardArrowDown as ArrowDownIcon
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';

const ProfileButton = ({ 
  user = { name: '', email:'', avatar: null ,role : ''},
  onLogout,
  onProfile,
  onSettings
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const router = useRouter();

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose();
    onLogout?.();
  };

  const handleProfile = () => {
    handleClose();
    router.push('/userProfile');

  };

 

  // Generate initials from user name
  const getInitials = (name) => {
    return name
      ?.split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2) || 'U';
  };

  return (
    <>
      <Button
        onClick={handleClick}
        sx={{
          ml: 2,
          color: "white",
          borderColor: "rgba(255,255,255,0.6)",
          textTransform: "none",
          borderRadius: "50px",
          padding: "6px 16px",
          minWidth: "auto",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          transition: "all 0.3s ease",
          "&:hover": { 
            borderColor: "white", 
            backgroundColor: "rgba(255,255,255,0.1)",
            transform: "translateY(-1px)",
            boxShadow: "0 4px 12px rgba(255,255,255,0.15)"
          },
          "&:active": {
            transform: "translateY(0px)"
          }
        }}
        variant="outlined"
        endIcon={
          <ArrowDownIcon 
            sx={{ 
              fontSize: "1rem",
              transition: "transform 0.3s ease",
              transform: open ? "rotate(180deg)" : "rotate(0deg)"
            }} 
          />
        }
      >
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          badgeContent={
            <Box
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                backgroundColor: '#4caf50',
                border: '2px solid white',
              }}
            />
          }
        >
          <Avatar
            src={user.avatar}
            sx={{
              width: 32,
              height: 32,
              fontSize: "0.875rem",
              fontWeight: 600,
              backgroundColor: user.avatar ? "transparent" : "#1976d2",
              border: "2px solid rgba(255,255,255,0.3)"
            }}
          >
            {!user.avatar && getInitials(user.name)}
          </Avatar>
        </Badge>
        
        <Box sx={{ 
          display: { xs: 'none', sm: 'flex' },
          flexDirection: 'column',
          alignItems: 'flex-start',
          minWidth: 0
        }}>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'white',
              fontWeight: 600,
              fontSize: '0.875rem',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '120px'
            }}
          >
            {user.name}
          </Typography>
          <Typography 
            variant="caption" 
            sx={{ 
              color: 'rgba(255,255,255,0.7)',
              fontSize: '0.75rem',
              lineHeight: 1,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              maxWidth: '120px'
            }}
          >
            {user.email}
          </Typography>
        </Box>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 8,
          sx: {
            overflow: 'visible',
            filter: 'drop-shadow(0px 4px 12px rgba(0,0,0,0.15))',
            mt: 1.5,
            minWidth: 200,
            borderRadius: 2,
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 20,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        {/* User Info Header */}
        <Box sx={{ px: 2, py: 1.5, borderBottom: '1px solid #f0f0f0' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
              badgeContent={
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#4caf50',
                    border: '2px solid white',
                  }}
                />
              }
            >
              <Avatar
                src={user.avatar}
                sx={{
                  width: 40,
                  height: 40,
                  fontSize: "1rem",
                  fontWeight: 600,
                  backgroundColor: user.avatar ? "transparent" : "#1976d2"
                }}
              >
                {!user.avatar && getInitials(user.name)}
              </Avatar>
            </Badge>
            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  fontWeight: 600,
                  lineHeight: 1.2,
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {user.name}
              </Typography>
               <Typography 
                variant="body2" 
                // color="text.secondary"
                sx={{ 
                  fontSize: '0.9rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                Role: {user.role}
              </Typography>
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ 
                  fontSize: '0.8rem',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                {user.email}
              </Typography>

             
            </Box>
          </Box>
        </Box>

        {/* Menu Items */}
        <MenuItem 
          onClick={handleProfile}
          sx={{ 
            py: 1.5,
            '&:hover': {
              backgroundColor: 'rgba(25, 118, 210, 0.04)'
            }
          }}
        >
          <ListItemIcon>
            <PersonIcon fontSize="small" color="primary" />
          </ListItemIcon>
          <ListItemText>
            <Typography variant="body2" fontWeight={500}>
              View Profile
            </Typography>
          </ListItemText>
        </MenuItem>

       

        <Divider sx={{ my: 1 }} />

        <MenuItem 
          onClick={handleLogout}
          sx={{ 
            py: 1.5,
            color: 'error.main',
            '&:hover': {
              backgroundColor: 'rgba(244, 67, 54, 0.04)'
            }
          }}
        >
          <ListItemIcon>
            <LogoutIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>
            <Typography variant="body2" fontWeight={500} color="error">
              Logout
            </Typography>
          </ListItemText>
        </MenuItem>
      </Menu>
    </>
  );
};

export default ProfileButton;
