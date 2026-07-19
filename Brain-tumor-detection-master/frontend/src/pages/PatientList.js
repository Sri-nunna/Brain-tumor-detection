import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  Box,
  TextField,
  IconButton,
  Chip,
  Avatar,
  InputAdornment,
} from '@mui/material';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import VisibilityRoundedIcon from '@mui/icons-material/VisibilityRounded';
import GroupRoundedIcon from '@mui/icons-material/GroupRounded';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import PageHeader from '../components/PageHeader';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';

const PatientList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatients();
  }, [user]);

  useEffect(() => {
    filterPatients();
  }, [searchTerm, patients]);

  const fetchPatients = async () => {
    try {
      const endpoint = user.role === 'admin' ? '/patients' : '/doctors/patients';
      const response = await api.get(endpoint);
      setPatients(response.data);
      setFilteredPatients(response.data);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterPatients = () => {
    if (!searchTerm) {
      setFilteredPatients(patients);
    } else {
      const term = searchTerm.toLowerCase();
      setFilteredPatients(
        patients.filter(
          (p) =>
            p.user?.full_name?.toLowerCase().includes(term) ||
            p.user?.email?.toLowerCase().includes(term) ||
            p.user?.username?.toLowerCase().includes(term)
        )
      );
    }
  };

  const handleViewPatient = (patientId) => {
    navigate(user.role === 'admin' ? `/admin/patients/${patientId}` : `/doctor/patients/${patientId}`);
  };

  if (loading) return <LoadingState label="Loading patients…" />;

  return (
    <Box>
      <PageHeader eyebrow="Patient records" title="Patients" subtitle="Everyone currently under care on the platform." />

      <Paper sx={{ p: 1.5, mb: 2.5 }}>
        <TextField
          fullWidth
          placeholder="Search by name, email, or username…"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchRoundedIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            ),
          }}
        />
      </Paper>

      <Paper sx={{ overflow: 'hidden' }}>
        {filteredPatients.length === 0 ? (
          <EmptyState
            icon={<GroupRoundedIcon />}
            title="No patients found"
            subtitle={searchTerm ? 'Try a different search term.' : 'Patients will appear here once assigned.'}
          />
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Patient</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Username</TableCell>
                  <TableCell>Doctor</TableCell>
                  <TableCell>Joined</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredPatients.map((patient) => (
                  <TableRow key={patient.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
                        <Avatar sx={{ width: 30, height: 30, fontSize: '0.8rem', bgcolor: '#E3F6F5', color: '#0B8281', fontWeight: 700 }}>
                          {patient.user?.full_name?.charAt(0) || 'P'}
                        </Avatar>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {patient.user?.full_name || 'Unknown'}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{patient.user?.email}</TableCell>
                    <TableCell sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>
                      @{patient.user?.username}
                    </TableCell>
                    <TableCell>
                      {patient.doctor?.full_name ? (
                        patient.doctor.full_name
                      ) : (
                        <Chip label="Not assigned" size="small" sx={{ bgcolor: '#F0F3F8', color: 'text.secondary' }} />
                      )}
                    </TableCell>
                    <TableCell sx={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem', color: 'text.secondary' }}>
                      {new Date(patient.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell align="right">
                      <IconButton size="small" sx={{ color: 'primary.main' }} onClick={() => handleViewPatient(patient.id)}>
                        <VisibilityRoundedIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default PatientList;
