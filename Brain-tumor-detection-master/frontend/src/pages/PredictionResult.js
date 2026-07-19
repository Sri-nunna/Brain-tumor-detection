import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Paper, Typography, Grid, Alert } from '@mui/material';
import MedicalInformationRoundedIcon from '@mui/icons-material/MedicalInformationRounded';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import StatusChip from '../components/StatusChip';
import ConfidenceGauge from '../components/ConfidenceGauge';
import ScanViewport from '../components/ScanViewport';
import LoadingState from '../components/LoadingState';
import { classSignal } from '../styles/theme';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const CLASS_ORDER = ['glioma', 'meningioma', 'notumor', 'pituitary'];

const PredictionResult = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchResult();
  }, [id]);

  const fetchResult = async () => {
    try {
      const response = await api.get(`/predictions/my-results`);
      const found = response.data.find((r) => r.prediction_id === parseInt(id));
      if (found) setResult(found);
      else setError('Result not found');
    } catch (err) {
      setError('Failed to load result');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingState label="Loading prediction result…" />;

  if (error) {
    return (
      <Box>
        <PageHeader title="Prediction results" onBack={() => navigate(-1)} />
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (!result) return null;

  const signal = classSignal[result.predicted_class] || { color: '#5B6779', label: result.predicted_class };
  const confidence = result.probabilities[result.predicted_class] * 100;

  const barData = {
    labels: CLASS_ORDER.map((c) => classSignal[c].label),
    datasets: [
      {
        label: 'Confidence (%)',
        data: CLASS_ORDER.map((c) => result.probabilities[c] * 100),
        backgroundColor: CLASS_ORDER.map((c) => classSignal[c].color),
        borderRadius: 6,
        maxBarThickness: 56,
      },
    ],
  };

  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0B1220',
        titleFont: { family: 'Manrope' },
        bodyFont: { family: 'JetBrains Mono' },
        callbacks: { label: (ctx) => `${ctx.parsed.y.toFixed(1)}%` },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: '#EDF1F7' },
        ticks: { callback: (v) => `${v}%`, font: { family: 'JetBrains Mono', size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Inter', weight: 600, size: 12 } },
      },
    },
  };

  return (
    <Box>
      <PageHeader
        eyebrow={`Prediction #${result.prediction_id}`}
        title="Scan result"
        subtitle="Model output for this uploaded MRI scan."
        onBack={() => navigate(-1)}
      />

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3, height: '100%' }}>
            <Typography variant="subtitle1" sx={{ mb: 1.5 }}>Scan record</Typography>
            <ScanViewport height={190} emptyLabel="Source image not retained for display" />
            <Box sx={{ mt: 2.5, display: 'flex', flexDirection: 'column', gap: 0.75 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Scan ID</Typography>
                <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 600 }}>
                  {result.scan_id}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="body2" color="text.secondary">Analyzed</Typography>
                <Typography variant="body2" sx={{ fontFamily: '"JetBrains Mono", monospace' }}>
                  {new Date(result.created_at).toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <ConfidenceGauge value={confidence} color={signal.color} size={128} thickness={11} />
              <Box>
                <Typography sx={{ fontSize: '0.78rem', color: 'text.secondary', fontWeight: 600, mb: 1 }}>
                  Predicted classification
                </Typography>
                <StatusChip predictedClass={result.predicted_class} />
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5, maxWidth: 340 }}>
                  {result.predicted_class === 'notumor'
                    ? 'No signs of a tumor were detected in this scan.'
                    : `The model detected patterns consistent with a ${signal.label.toLowerCase()}.`}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="subtitle1" sx={{ mb: 2 }}>Confidence by class</Typography>
            <Box sx={{ height: 280 }}>
              <Bar data={barData} options={barOptions} />
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3, display: 'flex', gap: 1.5, bgcolor: '#E7EEFA', border: 'none' }}>
            <MedicalInformationRoundedIcon sx={{ color: '#2A5FB0' }} />
            <Typography variant="body2" sx={{ color: '#1c3e73' }}>
              {result.predicted_class === 'notumor'
                ? 'No tumor detected. Continue with regular checkups as recommended by your care team.'
                : 'A possible tumor has been flagged. Please consult a healthcare professional to confirm this finding.'}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PredictionResult;
