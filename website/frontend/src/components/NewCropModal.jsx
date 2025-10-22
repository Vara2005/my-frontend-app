import React, { useState } from 'react';
import { Modal, Box, Typography, TextField, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function NewCropModal({ open, handleClose, handleAddCrop }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', price: '', quantity: '' });

  const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    handleAddCrop(formData);
    handleClose();
    setFormData({ name: '', price: '', quantity: '' }); // Reset form
  };

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h6" component="h2">{t('list_new_crop')}</Typography>
        <Box component="form" onSubmit={onSubmit} sx={{ mt: 2 }}>
          <TextField margin="normal" required fullWidth label={t('crop_name')} name="name" value={formData.name} onChange={onChange} />
          <TextField margin="normal" required fullWidth label={t('price_per_kg')} name="price" type="number" value={formData.price} onChange={onChange} />
          <TextField margin="normal" required fullWidth label={t('quantity_in_kg')} name="quantity" type="number" value={formData.quantity} onChange={onChange} />
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>{t('add_crop')}</Button>
        </Box>
      </Box>
    </Modal>
  );
}

export default NewCropModal;