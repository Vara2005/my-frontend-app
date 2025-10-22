import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert } from '@mui/material';
import { useNavigate, Link } from 'react-router-dom';

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const { name, email, password } = formData;

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');

    // --- FRONTEND ONLY SIMULATION ---
    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    
    console.log('Simulating registration with:', formData);
    // Redirect to login page after "successful" registration
    navigate('/login');
  };

  return (
    <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', maxWidth: 400, mx: 'auto' }}>
      <Typography component="h1" variant="h5">Sign Up</Typography>
      {error && <Alert severity="error" sx={{ width: '100%', mt: 2 }}>{error}</Alert>}
      <Box component="form" onSubmit={onSubmit} sx={{ mt: 1 }}>
        <TextField margin="normal" required fullWidth label="Name" name="name" value={name} onChange={onChange} autoFocus />
        <TextField margin="normal" required fullWidth label="Email Address" name="email" value={email} onChange={onChange} autoComplete="email" />
        <TextField margin="normal" required fullWidth label="Password" name="password" value={password} onChange={onChange} type="password" />
        <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>Sign Up</Button>
        <Typography variant="body2" sx={{ textAlign: 'center' }}>
          Already have an account? <Link to="/login">Sign In</Link>
        </Typography>
      </Box>
    </Box>
  );
}

export default Register;