import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Box, Drawer, Typography, Divider } from '@mui/material';
import SpaceDashboardRoundedIcon from '@mui/icons-material/SpaceDashboardRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import FiberManualRecordRoundedIcon from '@mui/icons-material/FiberManualRecordRounded';
import BrandMark from './BrandMark';
import { useAuth } from '../context/AuthContext';

export const SIDEBAR_WIDTH = 248;

const getNavItems = (role) => {
  const dashboard = { label: 'Dashboard', icon: <SpaceDashboardRoundedIcon fontSize="small" />, to: `/${role}` };
  const profile = { label: 'Profile', icon: <PersonRoundedIcon fontSize="small" />, to: '/profile' };

  if (role === 'admin') {
    return [dashboard, { label: 'Patients', icon: <GroupRoundedIcon fontSize="small" />, to: '/admin/patients' }, profile];
  }
  if (role === 'doctor') {
    return [
      dashboard,
      { label: 'Patients', icon: <GroupRoundedIcon fontSize="small" />, to: '/doctor/patients' },
      { label: 'Upload Scan', icon: <CloudUploadRoundedIcon fontSize="small" />, to: '/doctor/upload' },
      profile,
    ];
  }
  return [
    dashboard,
    { label: 'Upload Scan', icon: <CloudUploadRoundedIcon fontSize="small" />, to: '/patient/upload' },
    profile,
  ];
};

const NavItem = ({ item }) => {
  const location = useLocation();
  const isActive =
    location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to) && item.label !== 'Dashboard');
  const isDashboardActive = item.label === 'Dashboard' && location.pathname === item.to;
  const active = isActive || isDashboardActive;

  return (
    <Box
      component={NavLink}
      to={item.to}
      end
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        px: 1.75,
        py: 1.1,
        borderRadius: 2,
        textDecoration: 'none',
        color: active ? '#FFFFFF' : 'rgba(255,255,255,0.62)',
        bgcolor: active ? 'rgba(14,165,164,0.18)' : 'transparent',
        borderLeft: active ? '3px solid #0EA5A4' : '3px solid transparent',
        fontSize: '0.9rem',
        fontWeight: active ? 600 : 500,
        transition: 'all 0.15s ease',
        '&:hover': { bgcolor: 'rgba(255,255,255,0.06)', color: '#FFFFFF' },
      }}
    >
      {item.icon}
      {item.label}
    </Box>
  );
};

const SidebarContent = () => {
  const { user } = useAuth();
  const items = getNavItems(user?.role || 'patient');

  return (
    <Box
      sx={{
        height: '100%',
        bgcolor: '#0B1220',
        display: 'flex',
        flexDirection: 'column',
        color: '#fff',
      }}
    >
      <Box sx={{ px: 2.5, py: 3 }}>
        <BrandMark size={26} color="#0EA5A4" textColor="#FFFFFF" subtitle="Diagnostic Platform" />
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <Box sx={{ px: 1.5, py: 2.5, display: 'flex', flexDirection: 'column', gap: 0.5, flex: 1 }}>
        <Typography sx={{ px: 1.75, mb: 1, fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.35)', textTransform: 'uppercase' }}>
          Navigation
        </Typography>
        {items.map((item) => (
          <NavItem key={item.to} item={item} />
        ))}
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.08)' }} />

      <Box sx={{ px: 2.5, py: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <FiberManualRecordRoundedIcon sx={{ fontSize: 9, color: '#17C67F' }} />
          <Typography sx={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.5)', fontFamily: '"JetBrains Mono", monospace' }}>
            Model v2.1 · online
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

const Sidebar = ({ mobileOpen, onClose }) => {
  return (
    <>
      <Box
        component="nav"
        sx={{ width: { md: SIDEBAR_WIDTH }, flexShrink: { md: 0 }, display: { xs: 'none', md: 'block' } }}
      >
        <Box sx={{ position: 'fixed', top: 0, left: 0, width: SIDEBAR_WIDTH, height: '100vh' }}>
          <SidebarContent />
        </Box>
      </Box>

      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH, boxSizing: 'border-box', border: 'none' },
        }}
      >
        <SidebarContent />
      </Drawer>
    </>
  );
};

export default Sidebar;
