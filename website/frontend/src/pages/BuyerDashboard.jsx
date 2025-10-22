import React, { useState } from 'react';
import { Box, Typography, Grid, TextField } from '@mui/material';
import CropCard from '../components/CropCard';
import { useTranslation } from 'react-i18next';

// --- MOCK DATA FOR UI DEMO ---
const sampleAllCrops = [
  { _id: '1', name: 'Tomatoes', price: 25, quantity: 100, imageUrl: 'https://placehold.co/600x400/FF6347/FFFFFF?text=Tomatoes' },
  { _id: '2', name: 'Onions', price: 15, quantity: 250, imageUrl: 'https://placehold.co/600x400/DDA0DD/FFFFFF?text=Onions' },
  { _id: '3', name: 'Potatoes', price: 20, quantity: 500, imageUrl: 'https://placehold.co/600x400/CD853F/FFFFFF?text=Potatoes' },
  { _id: '4', name: 'Carrots', price: 30, quantity: 150, imageUrl: 'https://placehold.co/600x400/FFA500/FFFFFF?text=Carrots' },
  { _id: '5', name: 'Spinach', price: 10, quantity: 80, imageUrl: 'https://placehold.co/600x400/2E8B57/FFFFFF?text=Spinach' },
];

function BuyerDashboard() {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCrops = sampleAllCrops.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box>
      <Typography variant="h4" component="h1" sx={{ mb: 2 }}>{t('buyer_dashboard')}</Typography>
      <TextField
        fullWidth
        label={t('search_produce')}
        variant="outlined"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{ mb: 4 }}
      />
      <Grid container spacing={4}>
        {filteredCrops.map((crop) => (
          <Grid item key={crop._id} xs={12} sm={6} md={4}>
            <CropCard crop={crop} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default BuyerDashboard;