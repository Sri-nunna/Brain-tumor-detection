import React from 'react';
import { Chip } from '@mui/material';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ReportRoundedIcon from '@mui/icons-material/ReportRounded';
import { classSignal } from '../styles/theme';

/**
 * Renders a consistent, color-coded chip for any of the four model classes.
 * Keeping this in one place means "glioma" always looks the same everywhere.
 */
const StatusChip = ({ predictedClass, size = 'medium', variant = 'filled' }) => {
  const signal = classSignal[predictedClass] || {
    color: '#5B6779',
    soft: '#F0F1F4',
    label: predictedClass || 'Unknown',
  };
  const isClear = predictedClass === 'notumor';

  return (
    <Chip
      size={size}
      icon={
        isClear ? (
          <CheckCircleRoundedIcon style={{ color: signal.color }} />
        ) : (
          <ReportRoundedIcon style={{ color: signal.color }} />
        )
      }
      label={signal.label}
      sx={{
        bgcolor: variant === 'filled' ? signal.soft : 'transparent',
        color: signal.color,
        border: `1px solid ${variant === 'filled' ? signal.soft : signal.color}`,
        '& .MuiChip-icon': { color: signal.color },
      }}
    />
  );
};

export default StatusChip;
