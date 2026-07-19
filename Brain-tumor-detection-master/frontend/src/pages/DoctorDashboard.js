import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Avatar,
  Divider,
  Button,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import ImageSearchRoundedIcon from '@mui/icons-material/ImageSearchRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

const DoctorDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDoctorData();
  }, []);

  const fetchDoctorData = async () => {
    setLoading(true);
    try {
      const patientsRes = await api.get('/doctors/patients');
      setPatients(patientsRes.data);
    } catch (error) {
      console.error('Failed to fetch doctor data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading your patient panel…" />;

  return (
    <Box>
      <PageHeader
        eyebrow="Doctor workspace"
        title={`Welcome back, Dr. ${user?.full_name?.split(' ').slice(-1)[0] || ''}`}
        subtitle="Review your assigned patients and their scan history."
      />

      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={4}>
          <StatCard label="My Patients" value={patients.length} icon={<GroupRoundedIcon fontSize="small" />} accent="#0EA5A4" accentSoft="#E3F6F5" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Awaiting Review" value={patients.filter((p) => !p.doctor).length} icon={<AnalyticsRoundedIcon fontSize="small" />} accent="#C07A12" accentSoft="#FBF0DD" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Scan Reviews" value={patients.length ? 'View history' : '—'} icon={<ImageSearchRoundedIcon fontSize="small" />} accent="#2A5FB0" accentSoft="#E7EEFA" />
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 0, overflow: 'hidden' }}>
            <Box sx={{ px: 3, py: 2.25, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1">My patients</Typography>
            </Box>
            {patients.length === 0 ? (
              <EmptyState
                icon={<GroupRoundedIcon />}
                title="No patients assigned yet"
                subtitle="Once patients are assigned to you, they'll show up here with their scan history."
              />
            ) : (
              <Box>
                {patients.map((patient, index) => (
                  <React.Fragment key={patient.id}>
                    <Box
                      onClick={() => navigate(`/doctor/patients/${patient.id}`)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 2,
                        px: 3,
                        py: 1.75,
                        cursor: 'pointer',
                        '&:hover': { bgcolor: '#FAFBFD' },
                      }}
                    >
                      <Avatar sx={{ bgcolor: '#E3F6F5', color: '#0B8281', fontWeight: 700 }}>
                        {patient.user?.full_name?.charAt(0) || 'P'}
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {patient.user?.full_name || 'Unknown patient'}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                          {patient.user?.email} · Joined {new Date(patient.created_at).toLocaleDateString()}
                        </Typography>
                      </Box>
                      <Button endIcon={<ArrowForwardRoundedIcon />} size="small">View</Button>
                    </Box>
                    {index < patients.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>Quick actions</Typography>
            <Button variant="contained" startIcon={<GroupRoundedIcon />} fullWidth onClick={() => navigate('/doctor/patients')} sx={{ py: 1.25 }}>
              Manage patients
            </Button>
            <Button variant="outlined" startIcon={<CloudUploadRoundedIcon />} fullWidth onClick={() => navigate('/doctor/upload')} sx={{ py: 1.25 }}>
              Upload a scan
            </Button>
            <Button variant="text" startIcon={<RefreshRoundedIcon />} fullWidth onClick={fetchDoctorData} sx={{ py: 1.25, color: 'text.secondary' }}>
              Refresh data
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default DoctorDashboard;
