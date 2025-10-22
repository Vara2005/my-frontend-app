import React from 'react';
import { Card, CardContent, CardMedia, Typography, Button, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

function CropCard({ crop, isFarmer = false }) {
  const { t } = useTranslation();
  return (
    <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="140"
        image={crop.imageUrl}
        alt={crop.name}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h5" component="div">
          {crop.name}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('price')}: ₹{crop.price} / kg
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {t('quantity_available')}: {crop.quantity} kg
        </Typography>
      </CardContent>
      <Box sx={{ p: 2, pt: 0 }}>
        {isFarmer ? (
          <Button size="small" variant="outlined" fullWidth>{t('edit_listing')}</Button>
        ) : (
          <Button size="small" variant="contained" fullWidth>{t('make_offer')}</Button>
        )}
      </Box>
    </Card>
  );
}

export default CropCard;