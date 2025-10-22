import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const { email, password } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');

    // --- FRONTEND ONLY SIMULATION ---
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    console.log('Simulating login with:', formData);
    // Directly navigate to the dashboard on successful "login"
    navigate('/farmer-dashboard'); 
  };

  return (
    <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 400, mx: 'auto' }}>
      <Typography component="h1" variant="h5">Sign In</Typography>
      {error && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={onSubmit} sx={{ mt: 1 }}>
        <TextField margin="normal" required fullWidth label="Email Address" name="email" value={email} onChange={onChange} autoComplete="email" autoFocus />
        <TextField margin="normal" required fullWidth label="Password" name="password" value={password} onChange={onChange} type="password" />
        <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>Sign In</Button>
        <Typography variant="body2" sx={{ textAlign: 'center' }}>
          Don't have an account? <Link to="/register">Sign Up</Link>
        </Typography>
      </Box>
    </Box>
  );
}

export default Login;