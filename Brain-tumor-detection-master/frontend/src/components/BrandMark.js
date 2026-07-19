import React from 'react';
import { Box, Typography } from '@mui/material';

// Signature mark: a scan crosshair over a stylised hemisphere contour —
// reads as "targeting a scan", not a generic medical cross.
const BrandGlyph = ({ size = 28, color = '#0EA5A4' }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M20 4C11.2 4 4 10.7 4 19c0 6.9 5 12.7 11.8 14.5.6.2 1-.3.9-.9-.4-2-.1-3.4 1-4.3 1.4-1.2 1.6-2.6.7-4.2-.8-1.5-.3-2.8 1.1-3.6 1.7-1 2-2.5 1-4.2-.9-1.6-.2-3 1.5-3.6 2.3-.8 3.3-2.5 2.6-4.6C23.9 6.1 22 4 20 4Z"
      stroke={color}
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="19" r="4.5" stroke={color} strokeWidth="1.6" />
    <path d="M20 11v3.2M20 23.8V27M12 19h3.2M24.8 19H28" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

const BrandMark = ({ size = 28, color = '#0EA5A4', textColor = '#0F1729', showText = true, subtitle }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
    <BrandGlyph size={size} color={color} />
    {showText && (
      <Box sx={{ lineHeight: 1 }}>
        <Typography
          sx={{
            fontFamily: '"Manrope", sans-serif',
            fontWeight: 800,
            fontSize: '1.15rem',
            letterSpacing: '-0.01em',
            color: textColor,
            lineHeight: 1.1,
          }}
        >
          Neurovue
        </Typography>
        {subtitle && (
          <Typography sx={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            {subtitle}
          </Typography>
        )}
      </Box>
    )}
  </Box>
);

export default BrandMark;
