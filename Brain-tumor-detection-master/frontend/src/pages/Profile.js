import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Avatar,
  Divider,
  Alert,
  Chip,
} from '@mui/material';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import PageHeader from '../components/PageHeader';

const Profile = () => {
  const { user, logout } = useAuth();
  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSuccess(false);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);
    setError(null);

    try {
      await api.put('/users/profile', formData);
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.detail || 'Update failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <PageHeader eyebrow="Account" title="Profile" subtitle="Manage your personal information." />

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar sx={{ width: 88, height: 88, margin: '0 auto 16px', bgcolor: '#0EA5A4', fontSize: 34, fontWeight: 700 }}>
              {user?.full_name?.charAt(0) || user?.username?.charAt(0)}
            </Avatar>
            <Typography variant="h6">{user?.full_name}</Typography>
            <Typography variant="body2" color="text.secondary">@{user?.username}</Typography>
            <Chip
              label={user?.role?.toUpperCase()}
              size="small"
              sx={{ mt: 1.25, bgcolor: '#E3F6F5', color: '#0B8281', fontFamily: '"JetBrains Mono", monospace' }}
            />
            <Divider sx={{ my: 2.5 }} />
            <Typography variant="body2" color="text.secondary">
              Member since {user?.created_at ? new Date(user.created_at).toLocaleDateString() : '—'}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2.5 }}>Edit profile</Typography>

            {success && (
              <Alert severity="success" sx={{ mb: 2.5 }}>
                Profile updated successfully.
              </Alert>
            )}
            {error && (
              <Alert severity="error" sx={{ mb: 2.5 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Full name</Typography>
                  <TextField fullWidth name="full_name" value={formData.full_name} onChange={handleChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Email</Typography>
                  <TextField fullWidth name="email" type="email" value={formData.email} onChange={handleChange} required />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Phone</Typography>
                  <TextField fullWidth name="phone" value={formData.phone} onChange={handleChange} />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" sx={{ mb: 0.75 }}>Username</Typography>
                  <TextField fullWidth value={user?.username || ''} disabled helperText="Username cannot be changed" />
                </Grid>
              </Grid>

              <Box sx={{ mt: 3, display: 'flex', gap: 1.5 }}>
                <Button type="submit" variant="contained" disabled={loading}>
                  {loading ? 'Saving…' : 'Save changes'}
                </Button>
                <Button variant="outlined" color="error" onClick={logout}>
                  Log out
                </Button>
              </Box>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Profile;
