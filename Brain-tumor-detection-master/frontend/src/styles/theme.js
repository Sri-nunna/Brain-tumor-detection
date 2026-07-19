import { createTheme } from '@mui/material/styles';

/**
 * Neurovue design tokens
 * A clinical diagnostic-workstation palette: near-black navy chrome,
 * a calm off-white clinical canvas, and a single teal "diagnostic" accent.
 * Signal colors map 1:1 to the four model classes so color always means
 * the same thing everywhere in the app.
 */
export const tokens = {
  ink900: '#0B1220',
  ink800: '#111A2E',
  ink700: '#182644',
  ink600: '#25365B',
  line: '#E4E9F1',
  lineDark: '#26314A',
  surface: '#F5F7FB',
  card: '#FFFFFF',
  textPrimary: '#0F1729',
  textSecondary: '#5B6779',
  textMuted: '#8893A6',

  accent: '#0EA5A4',
  accentDark: '#0B8281',
  accentSoft: '#E3F6F5',

  clear: '#17924F',
  clearSoft: '#E4F6EC',
  critical: '#D0402B',
  criticalSoft: '#FCE9E5',
  warning: '#C07A12',
  warningSoft: '#FBF0DD',
  info: '#2A5FB0',
  infoSoft: '#E7EEFA',
};

// Class -> signal color mapping used across StatusChip / ConfidenceGauge / charts
export const classSignal = {
  notumor: { color: tokens.clear, soft: tokens.clearSoft, label: 'No Tumor' },
  glioma: { color: tokens.critical, soft: tokens.criticalSoft, label: 'Glioma' },
  meningioma: { color: tokens.warning, soft: tokens.warningSoft, label: 'Meningioma' },
  pituitary: { color: tokens.info, soft: tokens.infoSoft, label: 'Pituitary' },
};

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: tokens.accent, dark: tokens.accentDark, contrastText: '#FFFFFF' },
    secondary: { main: tokens.ink700 },
    success: { main: tokens.clear, light: tokens.clearSoft },
    error: { main: tokens.critical, light: tokens.criticalSoft },
    warning: { main: tokens.warning, light: tokens.warningSoft },
    info: { main: tokens.info, light: tokens.infoSoft },
    background: { default: tokens.surface, paper: tokens.card },
    text: { primary: tokens.textPrimary, secondary: tokens.textSecondary },
    divider: tokens.line,
  },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
    h1: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h2: { fontFamily: '"Manrope", sans-serif', fontWeight: 800 },
    h3: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    h4: { fontFamily: '"Manrope", sans-serif', fontWeight: 700, letterSpacing: '-0.01em' },
    h5: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    h6: { fontFamily: '"Manrope", sans-serif', fontWeight: 700 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600, color: tokens.textSecondary },
    button: { fontWeight: 600, textTransform: 'none' },
    caption: { color: tokens.textMuted },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { backgroundColor: tokens.surface },
        '::selection': { backgroundColor: tokens.accentSoft, color: tokens.accentDark },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          border: `1px solid ${tokens.line}`,
        },
        elevation1: { boxShadow: '0 1px 2px rgba(15, 23, 41, 0.04)' },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          border: `1px solid ${tokens.line}`,
          boxShadow: '0 1px 2px rgba(15, 23, 41, 0.04)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 9,
          paddingTop: 9,
          paddingBottom: 9,
          boxShadow: 'none',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        sizeLarge: { paddingTop: 12, paddingBottom: 12 },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 7 },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          fontSize: '0.72rem',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textTransform: 'uppercase',
          color: tokens.textMuted,
          backgroundColor: '#FAFBFD',
          borderBottom: `1px solid ${tokens.line}`,
        },
        body: {
          borderBottom: `1px solid ${tokens.line}`,
          fontSize: '0.875rem',
        },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'medium' },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: { borderRadius: 9, backgroundColor: '#FFFFFF' },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: { borderRadius: 8, height: 6 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: tokens.ink900,
          fontSize: '0.75rem',
          borderRadius: 6,
        },
      },
    },
  },
});

export default theme;
