import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import UploadScan from './pages/UploadScan';
import PredictionResult from './pages/PredictionResult';
import PatientList from './pages/PatientList';
import PatientDetail from './pages/PatientDetail';
import Profile from './pages/Profile';
import theme from './styles/theme';

const AppRoutes = () => {
  const { user } = useAuth();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={
          user.role === 'admin' ? <Navigate to="/admin" /> :
          user.role === 'doctor' ? <Navigate to="/doctor" /> :
          <Navigate to="/patient" />
        } />
        
        {/* Admin Routes */}
        <Route path="admin" element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route index element={<AdminDashboard />} />
          <Route path="patients" element={<PatientList />} />
          <Route path="patients/:id" element={<PatientDetail />} />
        </Route>
        
        {/* Doctor Routes */}
        <Route path="doctor" element={<ProtectedRoute allowedRoles={['doctor']} />}>
          <Route index element={<DoctorDashboard />} />
          <Route path="patients" element={<PatientList />} />
          <Route path="patients/:id" element={<PatientDetail />} />
          <Route path="upload" element={<UploadScan />} />
        </Route>
        
        {/* Patient Routes */}
        <Route path="patient" element={<ProtectedRoute allowedRoles={['patient']} />}>
          <Route index element={<PatientDashboard />} />
          <Route path="upload" element={<UploadScan />} />
          <Route path="results/:id" element={<PredictionResult />} />
        </Route>
        
        {/* Common Routes */}
        <Route path="profile" element={<Profile />} />
      </Route>
      
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;