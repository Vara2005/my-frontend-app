import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Box sx={{ textAlign: 'center', mt: 10 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Welcome to Kisan Mitra
      </Typography>
      <Typography variant="h5" color="text.secondary" sx={{ mb: 4 }}>
        Connecting Farmers Directly to Buyers
      </Typography>
      <Button component={Link} to="/login" variant="contained" size="large">
        Get Started
      </Button>
    </Box>
  );
}

export default Home;