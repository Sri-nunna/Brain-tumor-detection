import React from 'react';
import { Box, Typography } from '@mui/material';

/**
 * Radial confidence gauge — the signature "instrument reading" element.
 * Echoes the dial displays on diagnostic imaging equipment rather than
 * a generic progress ring.
 */
const ConfidenceGauge = ({ value = 0, color = '#0EA5A4', label = 'Confidence', size = 120, thickness = 10 }) => {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, value));
  const dash = (clamped / 100) * circumference;

  return (
    <Box sx={{ position: 'relative', width: size, height: size, display: 'inline-flex' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#EDF1F7"
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />
      </svg>
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography
          sx={{
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 600,
            fontSize: size / 4.6,
            color: '#0F1729',
            lineHeight: 1,
          }}
        >
          {clamped.toFixed(0)}%
        </Typography>
        {label && (
          <Typography sx={{ fontSize: '0.62rem', color: '#8893A6', mt: 0.4, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
            {label}
          </Typography>
        )}
      </Box>
    </Box>
  );
};

export default ConfidenceGauge;
