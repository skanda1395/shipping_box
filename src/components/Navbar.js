import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

const Navbar = ({ setView, currentView }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Shipping Box
        </Typography>
        <Button
          color="inherit"
          onClick={() => setView('form')}
          sx={{ backgroundColor: currentView === 'form' ? 'rgba(255, 255, 255, 0.2)' : 'transparent' }}
        >
          Add Box
        </Button>
        <Button
          color="inherit"
          onClick={() => setView('list')}
          sx={{ ml: 2, backgroundColor: currentView === 'list' ? 'rgba(255, 255, 255, 0.2)' : 'transparent' }}
        >
          List Boxes
        </Button>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
