import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Button,
  Divider,
  Avatar,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import ImageSearchRoundedIcon from '@mui/icons-material/ImageSearchRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded';
import FavoriteRoundedIcon from '@mui/icons-material/FavoriteRounded';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import StatusChip from '../components/StatusChip';
import ConfidenceGauge from '../components/ConfidenceGauge';
import { classSignal } from '../styles/theme';

const PatientDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalScans: 0,
    latestResult: null,
    recentScans: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatientData();
  }, []);

  const fetchPatientData = async () => {
    setLoading(true);
    try {
      const results = await api.get('/predictions/my-results');
      const latest = results.data.length > 0 ? results.data[0] : null;

      setStats({
        totalScans: results.data.length,
        latestResult: latest,
        recentScans: results.data.slice(0, 5),
      });
    } catch (error) {
      console.error('Failed to fetch patient data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading your scan history…" />;

  const latest = stats.latestResult;
  const latestSignal = latest ? classSignal[latest.predicted_class] : null;

  return (
    <Box>
      <PageHeader
        eyebrow="Patient workspace"
        title={`Welcome back, ${user?.full_name?.split(' ')[0] || ''}`}
        subtitle="Track your uploaded scans and review your latest results."
        action={
          <Button variant="contained" startIcon={<CloudUploadRoundedIcon />} onClick={() => navigate('/patient/upload')}>
            Upload scan
          </Button>
        }
      />

      <Grid container spacing={2.5}>
        <Grid item xs={12} sm={4}>
          <StatCard label="Total Scans" value={stats.totalScans} icon={<ImageSearchRoundedIcon fontSize="small" />} accent="#0EA5A4" accentSoft="#E3F6F5" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard label="Predictions Run" value={stats.totalScans} icon={<AnalyticsRoundedIcon fontSize="small" />} accent="#2A5FB0" accentSoft="#E7EEFA" />
        </Grid>
        <Grid item xs={12} sm={4}>
          <Paper sx={{ p: 2.5, height: '100%', display: 'flex', alignItems: 'center', gap: 2 }}>
            {latest ? (
              <>
                <ConfidenceGauge
                  value={latest.probabilities[latest.predicted_class] * 100}
                  color={latestSignal.color}
                  size={64}
                  thickness={7}
                  label=""
                />
                <Box>
                  <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 600, mb: 0.5 }}>Latest result</Typography>
                  <StatusChip predictedClass={latest.predicted_class} size="small" />
                </Box>
              </>
            ) : (
              <Typography variant="body2" color="text.secondary">No results yet — upload a scan to get started.</Typography>
            )}
          </Paper>
        </Grid>
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 0, overflow: 'hidden' }}>
            <Box sx={{ px: 3, py: 2.25, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1">Recent scans</Typography>
            </Box>
            {stats.recentScans.length === 0 ? (
              <EmptyState
                icon={<ImageSearchRoundedIcon />}
                title="No scans uploaded yet"
                subtitle="Upload your first MRI scan and we'll run it through the detection model right away."
                actionLabel="Upload a scan"
                onAction={() => navigate('/patient/upload')}
              />
            ) : (
              <Box>
                {stats.recentScans.map((scan, index) => (
                  <React.Fragment key={scan.prediction_id || index}>
                    <Box
                      onClick={() => navigate(`/patient/results/${scan.prediction_id}`)}
                      sx={{ display: 'flex', alignItems: 'center', gap: 2, px: 3, py: 1.75, cursor: 'pointer', '&:hover': { bgcolor: '#FAFBFD' } }}
                    >
                      <Avatar sx={{ bgcolor: classSignal[scan.predicted_class]?.soft, color: classSignal[scan.predicted_class]?.color }}>
                        <ImageSearchRoundedIcon fontSize="small" />
                      </Avatar>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, fontFamily: '"JetBrains Mono", monospace' }}>
                          Scan #{scan.scan_id}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>
                          {new Date(scan.created_at).toLocaleString()} · {(scan.probabilities[scan.predicted_class] * 100).toFixed(1)}% confidence
                        </Typography>
                      </Box>
                      <StatusChip predictedClass={scan.predicted_class} size="small" />
                    </Box>
                    {index < stats.recentScans.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>Quick actions</Typography>
            <Button variant="contained" startIcon={<CloudUploadRoundedIcon />} fullWidth onClick={() => navigate('/patient/upload')} sx={{ py: 1.25 }}>
              Upload new scan
            </Button>
            <Button variant="outlined" startIcon={<RefreshRoundedIcon />} fullWidth onClick={fetchPatientData} sx={{ py: 1.25 }}>
              Refresh results
            </Button>
            <Divider sx={{ my: 0.5 }} />
            <Box sx={{ display: 'flex', gap: 1.25, bgcolor: '#FCE9E5', p: 1.75, borderRadius: 2 }}>
              <FavoriteRoundedIcon sx={{ color: '#D0402B', fontSize: 20 }} />
              <Typography variant="body2" sx={{ color: '#7a2d20', fontSize: '0.82rem' }}>
                Early detection saves lives. Keep up with regular checkups alongside these scans.
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientDashboard;
