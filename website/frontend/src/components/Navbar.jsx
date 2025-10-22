import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

function Navbar() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
          Kisan Mitra
        </Typography>
        <Box sx={{ mr: 2 }}>
           <Button color="inherit" onClick={() => changeLanguage('en')}>English</Button>
           <Button color="inherit" onClick={() => changeLanguage('te')}>తెలుగు</Button>
        </Box>
        <Button color="inherit" component={Link} to="/login">{t('login')}</Button>
        <Button color="inherit" component={Link} to="/farmer-dashboard">Farmer</Button>
        <Button color="inherit" component={Link} to="/buyer-dashboard">Buyer</Button>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;