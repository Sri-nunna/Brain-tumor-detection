import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Grid,
} from '@mui/material';
import { Visibility, VisibilityOff, PersonRounded, LocalHospitalRounded } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import AuthLayout from '../components/AuthLayout';

const RoleOption = ({ active, icon, label, onClick }) => (
  <Box
    onClick={onClick}
    sx={{
      flex: 1,
      cursor: 'pointer',
      textAlign: 'center',
      py: 1.75,
      borderRadius: 2,
      border: '1.5px solid',
      borderColor: active ? '#0EA5A4' : '#E4E9F1',
      bgcolor: active ? '#E3F6F5' : '#FFFFFF',
      color: active ? '#0B8281' : 'text.secondary',
      transition: 'all 0.15s ease',
      '&:hover': { borderColor: '#0EA5A4' },
    }}
  >
    <Box sx={{ display: 'flex', justifyContent: 'center', mb: 0.5 }}>{icon}</Box>
    <Typography sx={{ fontSize: '0.85rem', fontWeight: 600 }}>{label}</Typography>
  </Box>
);

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    full_name: '',
    role: 'patient',
    phone: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" sx={{ mb: 0.75 }}>
          Create your account
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Set up access to the scan review workspace.
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2.5 }}>
          {error}
        </Alert>
      )}

      <form onSubmit={handleSubmit}>
        <Typography variant="subtitle2" sx={{ mb: 0.75 }}>I am a</Typography>
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2.5 }}>
          <RoleOption
            active={formData.role === 'patient'}
            icon={<PersonRounded fontSize="small" />}
            label="Patient"
            onClick={() => setFormData({ ...formData, role: 'patient' })}
          />
          <RoleOption
            active={formData.role === 'doctor'}
            icon={<LocalHospitalRounded fontSize="small" />}
            label="Doctor"
            onClick={() => setFormData({ ...formData, role: 'doctor' })}
          />
        </Box>

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Full name</Typography>
            <TextField fullWidth name="full_name" placeholder="Jordan Rivera" value={formData.full_name} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Username</Typography>
            <TextField fullWidth name="username" placeholder="jrivera" value={formData.username} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Phone</Typography>
            <TextField fullWidth name="phone" placeholder="Optional" value={formData.phone} onChange={handleChange} />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Email address</Typography>
            <TextField fullWidth name="email" type="email" placeholder="you@hospital.com" value={formData.email} onChange={handleChange} required />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Password</Typography>
            <TextField
              fullWidth
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="At least 8 characters"
              value={formData.password}
              onChange={handleChange}
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
        </Grid>

        <Button fullWidth type="submit" variant="contained" size="large" disabled={loading} sx={{ mt: 3, mb: 2.5 }}>
          {loading ? 'Creating account…' : 'Create account'}
        </Button>

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            Already have an account?{' '}
            <Link to="/login" style={{ color: '#0B8281', textDecoration: 'none', fontWeight: 600 }}>
              Sign in
            </Link>
          </Typography>
        </Box>
      </form>
    </AuthLayout>
  );
};

export default Register;
