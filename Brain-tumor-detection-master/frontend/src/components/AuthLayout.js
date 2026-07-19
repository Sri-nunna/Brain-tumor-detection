import React from 'react';
import { Box, Typography } from '@mui/material';
import BrandMark from './BrandMark';

const stats = [
  { value: '4', label: 'Scan classes detected' },
  { value: '99.9%', label: 'Uptime this quarter' },
  { value: '24/7', label: 'Care team access' },
];

/**
 * Split-screen shell shared by Login and Register: a dark diagnostic
 * brand panel on the left, the form on the right.
 */
const AuthLayout = ({ children }) => (
  <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: '#F5F7FB' }}>
    <Box
      sx={{
        display: { xs: 'none', md: 'flex' },
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '42%',
        minWidth: 420,
        p: 6,
        bgcolor: '#0B1220',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
        }}
      />
      <Box sx={{ position: 'relative' }}>
        <BrandMark size={30} color="#0EA5A4" textColor="#FFFFFF" subtitle="Diagnostic Platform" />
      </Box>

      <Box sx={{ position: 'relative' }}>
        <Typography sx={{ fontFamily: '"Manrope", sans-serif', fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.35, mb: 2, maxWidth: 420 }}>
          Coordinated care for every stage of scan review.
        </Typography>
        <Typography sx={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.95rem', maxWidth: 400 }}>
          Patients, doctors, and administrators share one workspace for uploading MRI scans,
          reviewing model predictions, and tracking outcomes.
        </Typography>

        <Box sx={{ display: 'flex', gap: 4, mt: 5 }}>
          {stats.map((s) => (
            <Box key={s.label}>
              <Typography sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600, fontSize: '1.3rem', color: '#0EA5A4' }}>
                {s.value}
              </Typography>
              <Typography sx={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.45)', mt: 0.5 }}>
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Typography sx={{ position: 'relative', fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)' }}>
        For clinical decision support only — always confirm findings with a licensed radiologist.
      </Typography>
    </Box>

    <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: { xs: 3, sm: 6 } }}>
      <Box sx={{ width: '100%', maxWidth: 420 }}>{children}</Box>
    </Box>
  </Box>
);

export default AuthLayout;
