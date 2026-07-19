import React from 'react';
import { Box, Typography } from '@mui/material';

const Corner = ({ top, bottom, left, right, color }) => (
  <Box
    sx={{
      position: 'absolute',
      width: 18,
      height: 18,
      top,
      bottom,
      left,
      right,
      borderTop: top !== undefined ? `2px solid ${color}` : 'none',
      borderBottom: bottom !== undefined ? `2px solid ${color}` : 'none',
      borderLeft: left !== undefined ? `2px solid ${color}` : 'none',
      borderRight: right !== undefined ? `2px solid ${color}` : 'none',
      opacity: 0.85,
    }}
  />
);

/**
 * ScanViewport — the app's signature visual motif: a diagnostic-viewer
 * style frame with viewfinder corner brackets, used anywhere an MRI image
 * is shown (upload preview, result detail, history). `active` adds a
 * scanning sweep to signal in-progress analysis.
 */
const ScanViewport = ({
  src,
  alt = 'MRI scan',
  height = 260,
  active = false,
  accent = '#0EA5A4',
  emptyLabel = 'No image selected',
  children,
}) => {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        height,
        borderRadius: 2,
        bgcolor: '#0B1220',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {src ? (
        <Box
          component="img"
          src={src}
          alt={alt}
          sx={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'grayscale(15%) contrast(1.05)' }}
        />
      ) : (
        <Typography sx={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem' }}>{emptyLabel}</Typography>
      )}

      {/* subtle diagnostic grid overlay */}
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {active && (
        <Box
          sx={{
            position: 'absolute',
            left: 0,
            right: 0,
            height: '30%',
            background: `linear-gradient(180deg, transparent, ${accent}33, transparent)`,
            animation: 'scan-sweep 1.8s ease-in-out infinite',
            '@keyframes scan-sweep': {
              '0%': { top: '-30%' },
              '100%': { top: '100%' },
            },
          }}
        />
      )}

      <Corner top={10} left={10} color={accent} />
      <Corner top={10} right={10} color={accent} />
      <Corner bottom={10} left={10} color={accent} />
      <Corner bottom={10} right={10} color={accent} />

      {children}
    </Box>
  );
};

export default ScanViewport;
