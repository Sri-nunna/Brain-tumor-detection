import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';

const PageHeader = ({ eyebrow, title, subtitle, action, onBack }) => (
  <Box sx={{ mb: 3.5 }}>
    {onBack && (
      <Button
        onClick={onBack}
        startIcon={<ArrowBackRoundedIcon />}
        size="small"
        sx={{ mb: 1.5, color: 'text.secondary', pl: 0, '&:hover': { bgcolor: 'transparent', color: 'primary.main' } }}
      >
        Back
      </Button>
    )}
    <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
      <Box>
        {eyebrow && (
          <Typography
            sx={{
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '0.72rem',
              fontWeight: 500,
              color: 'primary.dark',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              mb: 0.5,
            }}
          >
            {eyebrow}
          </Typography>
        )}
        <Typography variant="h4" sx={{ color: 'text.primary', fontSize: { xs: '1.5rem', md: '1.85rem' } }}>
          {title}
        </Typography>
        {subtitle && (
          <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
            {subtitle}
          </Typography>
        )}
      </Box>
      {action && <Box>{action}</Box>}
    </Box>
  </Box>
);

export default PageHeader;
