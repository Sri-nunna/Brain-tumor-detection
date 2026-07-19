import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Box,
  IconButton,
  Avatar,
  Menu,
  MenuItem,
  Divider,
  Typography,
  Chip,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import { useAuth } from '../context/AuthContext';

const roleLabel = { admin: 'Administrator', doctor: 'Doctor', patient: 'Patient' };

const Topbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleLogout = () => {
    setAnchorEl(null);
    logout();
    navigate('/login');
  };

  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        height: 64,
        px: { xs: 2, md: 3 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        bgcolor: 'rgba(245,247,251,0.86)',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px solid #E4E9F1',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <IconButton onClick={onMenuClick} sx={{ display: { xs: 'inline-flex', md: 'none' } }}>
          <MenuRoundedIcon />
        </IconButton>
        {user?.role && (
          <Chip
            size="small"
            label={roleLabel[user.role] || user.role}
            sx={{
              display: { xs: 'none', sm: 'inline-flex' },
              bgcolor: '#E3F6F5',
              color: '#0B8281',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '0.7rem',
            }}
          />
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
        <IconButton sx={{ color: 'text.secondary' }}>
          <NotificationsNoneRoundedIcon fontSize="small" />
        </IconButton>

        <IconButton onClick={(e) => setAnchorEl(e.currentTarget)} sx={{ ml: 0.5 }}>
          <Avatar sx={{ width: 34, height: 34, bgcolor: '#0EA5A4', fontSize: '0.9rem', fontWeight: 700 }}>
            {user?.full_name?.charAt(0) || user?.username?.charAt(0) || 'U'}
          </Avatar>
        </IconButton>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={() => setAnchorEl(null)}
          transformOrigin={{ horizontal: 'right', vertical: 'top' }}
          anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          PaperProps={{ sx: { mt: 1, minWidth: 200, borderRadius: 2 } }}
        >
          <Box sx={{ px: 2, py: 1.25 }}>
            <Typography sx={{ fontWeight: 700, fontSize: '0.88rem' }}>{user?.full_name}</Typography>
            <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary' }}>{user?.email}</Typography>
          </Box>
          <Divider />
          <MenuItem component={Link} to="/profile" onClick={() => setAnchorEl(null)}>
            <PersonRoundedIcon fontSize="small" sx={{ mr: 1.25, color: 'text.secondary' }} />
            Profile
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <LogoutRoundedIcon fontSize="small" sx={{ mr: 1.25, color: 'text.secondary' }} />
            Log out
          </MenuItem>
        </Menu>
      </Box>
    </Box>
  );
};

export default Topbar;
