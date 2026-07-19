import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Divider,
  Avatar,
} from '@mui/material';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import PhoneRoundedIcon from '@mui/icons-material/PhoneRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ImageSearchRoundedIcon from '@mui/icons-material/ImageSearchRounded';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import LoadingState from '../components/LoadingState';
import EmptyState from '../components/EmptyState';
import StatusChip from '../components/StatusChip';

const InfoRow = ({ icon, children }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1.25 }}>
    <Box sx={{ color: 'text.secondary', display: 'flex' }}>{icon}</Box>
    <Typography variant="body2">{children}</Typography>
  </Box>
);

const PatientDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [patient, setPatient] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatientData();
  }, [id]);

  const fetchPatientData = async () => {
    try {
      const [patientRes, resultsRes] = await Promise.all([
        api.get(`/patients/${id}`),
        api.get(`/predictions/results/${id}`),
      ]);
      setPatient(patientRes.data);
      setResults(resultsRes.data);
    } catch (error) {
      console.error('Failed to fetch patient data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading patient record…" />;

  if (!patient) {
    return (
      <Box>
        <PageHeader title="Patient details" onBack={() => navigate(-1)} />
        <EmptyState title="Patient not found" subtitle="This patient record may have been removed." />
      </Box>
    );
  }

  return (
    <Box>
      <PageHeader eyebrow={`Patient #${patient.id}`} title="Patient details" onBack={() => navigate(-1)} />

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2.5 }}>
              <Avatar sx={{ width: 76, height: 76, bgcolor: '#0EA5A4', fontSize: 30, fontWeight: 700 }}>
                {patient.user?.full_name?.charAt(0) || 'P'}
              </Avatar>
              <Typography variant="h6" sx={{ mt: 1.5 }}>{patient.user?.full_name}</Typography>
              <Chip label={`ID ${patient.id}`} size="small" variant="outlined" sx={{ mt: 0.75, fontFamily: '"JetBrains Mono", monospace' }} />
            </Box>

            <Divider />

            <Box sx={{ mt: 2.5 }}>
              <InfoRow icon={<EmailRoundedIcon fontSize="small" />}>{patient.user?.email}</InfoRow>
              <InfoRow icon={<PersonRoundedIcon fontSize="small" />}>@{patient.user?.username}</InfoRow>
              <InfoRow icon={<PhoneRoundedIcon fontSize="small" />}>{patient.user?.phone || 'Not provided'}</InfoRow>
              <InfoRow icon={<CalendarMonthRoundedIcon fontSize="small" />}>
                Joined {new Date(patient.created_at).toLocaleDateString()}
              </InfoRow>
            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Typography variant="subtitle2" sx={{ mb: 1.25 }}>Medical information</Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Gender</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{patient.gender || 'Not specified'}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Blood group</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{patient.blood_group || 'Not specified'}</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Assigned doctor</Typography>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>{patient.doctor?.full_name || 'Not assigned'}</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 0, overflow: 'hidden' }}>
            <Box sx={{ px: 3, py: 2.25, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle1">Scan history</Typography>
            </Box>
            {results.length === 0 ? (
              <EmptyState icon={<ImageSearchRoundedIcon />} title="No scans yet" subtitle="This patient hasn't uploaded any scans for review." />
            ) : (
              <Box>
                {results.map((result, index) => (
                  <React.Fragment key={result.prediction_id}>
                    <Box sx={{ px: 3, py: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 1, flexWrap: 'wrap' }}>
                        <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: '"JetBrains Mono", monospace' }}>
                          Scan #{result.scan_id}
                        </Typography>
                        <StatusChip predictedClass={result.predicted_class} size="small" />
                        <Chip
                          label={`${(result.probabilities[result.predicted_class] * 100).toFixed(1)}% confidence`}
                          size="small"
                          variant="outlined"
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.82rem' }}>
                        {new Date(result.created_at).toLocaleString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.8rem', mt: 0.5, fontFamily: '"JetBrains Mono", monospace' }}>
                        Glioma {(result.probabilities.glioma * 100).toFixed(1)}% · Meningioma{' '}
                        {(result.probabilities.meningioma * 100).toFixed(1)}% · No Tumor{' '}
                        {(result.probabilities.notumor * 100).toFixed(1)}% · Pituitary{' '}
                        {(result.probabilities.pituitary * 100).toFixed(1)}%
                      </Typography>
                    </Box>
                    {index < results.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PatientDetail;
