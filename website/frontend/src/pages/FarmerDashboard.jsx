import React, { useState } from 'react';
import { Box, Typography, Button, Grid } from '@mui/material';
import CropCard from '../components/CropCard';
import NewCropModal from '../components/NewCropModal';
import { useTranslation } from 'react-i18next';

// --- MOCK DATA FOR UI DEMO ---
const sampleFarmerCrops = [
  { _id: '1', name: 'Tomatoes', price: 25, quantity: 100, imageUrl: 'https://placehold.co/600x400/FF6347/FFFFFF?text=Tomatoes' },
  { _id: '2', name: 'Onions', price: 15, quantity: 250, imageUrl: 'https://placehold.co/600x400/DDA0DD/FFFFFF?text=Onions' },
];

function FarmerDashboard() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [crops, setCrops] = useState(sampleFarmerCrops);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  
  const handleAddCrop = (newCrop) => {
    // This simulates adding a new crop to the list
    const cropWithId = { ...newCrop, _id: Date.now().toString(), imageUrl: 'https://placehold.co/600x400/8FBC8F/FFFFFF?text=New+Crop' };
    setCrops([...crops, cropWithId]);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" component="h1">{t('farmer_dashboard')}</Typography>
        <Button variant="contained" color="primary" onClick={handleOpen}>{t('list_crop')}</Button>
      </Box>
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>{t('my_listings')}</Typography>
      <Grid container spacing={4}>
        {crops.map((crop) => (
          <Grid item key={crop._id} xs={12} sm={6} md={4}>
            <CropCard crop={crop} isFarmer={true} />
          </Grid>
        ))}
      </Grid>
      <NewCropModal open={open} handleClose={handleClose} handleAddCrop={handleAddCrop} />
    </Box>
  );
}

export default FarmerDashboard;