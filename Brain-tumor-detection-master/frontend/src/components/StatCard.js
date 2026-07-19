import React from 'react';
import { Card, Box, Typography } from '@mui/material';

const StatCard = ({ icon, label, value, accent = '#0EA5A4', accentSoft = '#E3F6F5', footer }) => (
  <Card sx={{ p: 2.5, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <Box>
        <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 600, mb: 0.75 }}>
          {label}
        </Typography>
        <Typography
          sx={{
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 800,
            fontSize: '2rem',
            color: 'text.primary',
            lineHeight: 1,
          }}
        >
          {value}
        </Typography>
      </Box>
      {icon && (
        <Box
          sx={{
            width: 40,
            height: 40,
            borderRadius: 2.5,
            bgcolor: accentSoft,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon}
        </Box>
      )}
    </Box>
    {footer && (
      <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', mt: 1.5 }}>{footer}</Typography>
    )}
  </Card>
);

export default StatCard;
