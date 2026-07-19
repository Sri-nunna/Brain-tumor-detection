import React, { useState, useEffect } from 'react';
import {
  Grid,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
  LinearProgress,
  Avatar,
} from '@mui/material';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import LocalHospitalRoundedIcon from '@mui/icons-material/LocalHospitalRounded';
import ImageSearchRoundedIcon from '@mui/icons-material/ImageSearchRounded';
import AnalyticsRoundedIcon from '@mui/icons-material/AnalyticsRounded';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/users'),
      ]);
      setStats(statsRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      console.error('Failed to fetch admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading platform overview…" />;

  const statCards = [
    { title: 'Total Users', value: stats?.total_users || 0, icon: <GroupRoundedIcon fontSize="small" />, accent: '#0EA5A4', soft: '#E3F6F5' },
    { title: 'Patients', value: stats?.total_patients || 0, icon: <LocalHospitalRoundedIcon fontSize="small" />, accent: '#17924F', soft: '#E4F6EC' },
    { title: 'Scans Uploaded', value: stats?.total_scans || 0, icon: <ImageSearchRoundedIcon fontSize="small" />, accent: '#C07A12', soft: '#FBF0DD' },
    { title: 'Predictions Run', value: stats?.total_predictions || 0, icon: <AnalyticsRoundedIcon fontSize="small" />, accent: '#2A5FB0', soft: '#E7EEFA' },
  ];

  const maxRole = Math.max(1, ...Object.values(stats?.role_counts || { a: 1 }));

  return (
    <Box>
      <PageHeader
        eyebrow="Admin console"
        title={`Welcome back, ${user?.full_name?.split(' ')[0] || ''}`}
        subtitle="Platform-wide activity across patients, doctors, and scan predictions."
      />

      <Grid container spacing={2.5}>
        {statCards.map((s) => (
          <Grid item xs={12} sm={6} md={3} key={s.title}>
            <StatCard label={s.title} value={s.value} icon={s.icon} accent={s.accent} accentSoft={s.soft} />
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 0, overflow: 'hidden' }}>
            <Box sx={{ px: 3, py: 2.25, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1">Recently registered users</Typography>
            </Box>
            {users.length === 0 ? (
              <EmptyState title="No users yet" subtitle="New patients and doctors will appear here once they register." />
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>User</TableCell>
                      <TableCell>Email</TableCell>
                      <TableCell>Role</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Joined</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {users.slice(0, 10).map((u) => (
                      <TableRow key={u.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                            <Avatar sx={{ width: 30, height: 30, fontSize: '0.8rem', bgcolor: '#E3F6F5', color: '#0B8281', fontWeight: 700 }}>
                              {u.full_name?.charAt(0) || '?'}
                            </Avatar>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{u.full_name}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{u.email}</TableCell>
                        <TableCell>
                          <Chip
                            label={u.role}
                            size="small"
                            sx={{
                              bgcolor: u.role === 'admin' ? '#E3F6F5' : '#F0F3F8',
                              color: u.role === 'admin' ? '#0B8281' : 'text.secondary',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={u.is_active ? 'Active' : 'Inactive'}
                            size="small"
                            sx={{
                              bgcolor: u.is_active ? '#E4F6EC' : '#FCE9E5',
                              color: u.is_active ? '#17924F' : '#D0402B',
                            }}
                          />
                        </TableCell>
                        <TableCell sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: 'text.secondary' }}>
                          {new Date(u.created_at).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2.5 }}>Users by role</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {stats?.role_counts && Object.entries(stats.role_counts).map(([role, count]) => (
                <Box key={role}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>{role}s</Typography>
                    <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', color: 'text.secondary' }}>{count}</Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={(count / maxRole) * 100}
                    sx={{ bgcolor: '#EDF1F7', '& .MuiLinearProgress-bar': { bgcolor: '#0EA5A4' } }}
                  />
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
