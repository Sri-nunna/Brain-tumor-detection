import React, { useState, useCallback } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  Alert,
  LinearProgress,
  Grid,
} from '@mui/material';
import CloudUploadRoundedIcon from '@mui/icons-material/CloudUploadRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import { useDropzone } from 'react-dropzone';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import PageHeader from '../components/PageHeader';
import ScanViewport from '../components/ScanViewport';
import { classSignal } from '../styles/theme';

const UploadScan = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [predicting, setPredicting] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const f = acceptedFiles[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
      setResult(null);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
  });

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const uploadResponse = await api.post('/predictions/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const { scan_id } = uploadResponse.data;

      setUploading(false);
      setPredicting(true);

      const predictResponse = await api.post(`/predictions/predict/${scan_id}`);
      setResult(predictResponse.data);

      setTimeout(() => {
        navigate(`/patient/results/${predictResponse.data.prediction_id}`);
      }, 1800);
    } catch (err) {
      setError(err.response?.data?.detail || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
      setPredicting(false);
    }
  };

  const isBusy = uploading || predicting;

  return (
    <Box>
      <PageHeader
        eyebrow="New analysis"
        title="Upload a brain scan"
        subtitle="Upload an MRI image to run it through the tumor detection model."
      />

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={6}>
          <Paper
            {...getRootProps()}
            sx={{
              p: 4,
              textAlign: 'center',
              cursor: 'pointer',
              border: '1.5px dashed',
              borderColor: isDragActive ? 'primary.main' : 'divider',
              borderRadius: 2.5,
              minHeight: 320,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              transition: 'all 0.15s ease',
              bgcolor: isDragActive ? '#E3F6F5' : 'background.paper',
            }}
          >
            <input {...getInputProps()} />
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '50%',
                bgcolor: '#E3F6F5',
                color: '#0B8281',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2,
              }}
            >
              <CloudUploadRoundedIcon sx={{ fontSize: 30 }} />
            </Box>
            <Typography variant="subtitle1" sx={{ mb: 0.5 }}>
              {isDragActive ? 'Drop the image here' : 'Drag & drop an MRI image'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              or click to browse your files
            </Typography>
            <Typography variant="caption" sx={{ mt: 1.5, display: 'block' }}>
              Supported formats: JPG, PNG, JPEG
            </Typography>
            {file && (
              <Typography variant="body2" sx={{ mt: 2, fontWeight: 700, fontFamily: '"JetBrains Mono", monospace', fontSize: '0.8rem' }}>
                {file.name}
              </Typography>
            )}
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="subtitle1" sx={{ mb: 1.5 }}>Scan viewport</Typography>

            <ScanViewport src={preview} height={220} active={predicting} />

            {isBusy && (
              <Box sx={{ width: '100%', mt: 2 }}>
                <LinearProgress sx={{ bgcolor: '#EDF1F7', '& .MuiLinearProgress-bar': { bgcolor: '#0EA5A4' } }} />
                <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                  {uploading ? 'Uploading image…' : 'Analyzing image…'}
                </Typography>
              </Box>
            )}

            {error && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {error}
              </Alert>
            )}

            {result && (
              <Alert severity="success" icon={<CheckCircleRoundedIcon />} sx={{ mt: 2 }}>
                Prediction complete — redirecting to your results…
              </Alert>
            )}

            <Button
              variant="contained"
              onClick={handleUpload}
              disabled={!file || isBusy}
              fullWidth
              size="large"
              sx={{ mt: 'auto', pt: 2.5 }}
            >
              {uploading ? 'Uploading…' : predicting ? 'Analyzing…' : 'Upload & analyze'}
            </Button>
          </Paper>
        </Grid>
      </Grid>

      <Paper sx={{ mt: 2.5, p: 3 }}>
        <Typography variant="subtitle1" sx={{ mb: 0.75 }}>What the model looks for</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2, maxWidth: 720 }}>
          The detection model is trained on thousands of brain MRI images and classifies each
          scan into one of four categories:
        </Typography>
        <Grid container spacing={1.5}>
          {Object.entries(classSignal).map(([key, s]) => (
            <Grid item xs={6} sm={3} key={key}>
              <Box sx={{ bgcolor: s.soft, color: s.color, borderRadius: 2, px: 2, py: 1.5, textAlign: 'center' }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.85rem' }}>{s.label}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
};

export default UploadScan;
