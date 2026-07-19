import React from 'react';
import { Box, Typography, CircularProgress } from '@mui/material';

const LoadingState = ({ label = 'Loading…' }) => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      py: 10,
      gap: 1.5,
    }}
  >
    <CircularProgress size={28} thickness={4} />
    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
      {label}
    </Typography>
  </Box>
);

export default LoadingState;
