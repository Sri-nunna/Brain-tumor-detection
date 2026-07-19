import React from 'react';
import { Box, Typography, Button } from '@mui/material';

const EmptyState = ({ icon, title, subtitle, actionLabel, onAction }) => (
  <Box sx={{ textAlign: 'center', py: 6, px: 2 }}>
    {icon && (
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          bgcolor: '#F0F3F8',
          color: 'text.muted',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mx: 'auto',
          mb: 2,
        }}
      >
        {icon}
      </Box>
    )}
    <Typography sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>{title}</Typography>
    {subtitle && (
      <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 360, mx: 'auto' }}>
        {subtitle}
      </Typography>
    )}
    {actionLabel && (
      <Button variant="contained" onClick={onAction} sx={{ mt: 2.5 }}>
        {actionLabel}
      </Button>
    )}
  </Box>
);

export default EmptyState;
