import React, { useState, useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from './components/Navbar';
import BoxForm from './components/BoxForm';
import BoxTable from './components/BoxTable';

// Currency multipliers for shipping destinations
export const SHIPPING_MULTIPLIERS = {
  'Sweden': 7.35,
  'China': 11.53,
  'Brazil': 15.63,
  'Australia': 50.09
};

// Helper function to calculate shipping cost
export const calculateShippingCost = (weight, country) => {
  const multiplier = SHIPPING_MULTIPLIERS[country] || 0;
  return weight * multiplier;
};

const App = () => {
  const [boxes, setBoxes] = useState(() => {
    try {
      const savedBoxes = JSON.parse(localStorage.getItem('shippingBoxes')) || [];
      return savedBoxes;
    } catch (error) {
      console.error("Failed to load boxes from local storage:", error);
      return [];
    }
  });
  
  const [view, setView] = useState('form');

  // This useEffect hook is now solely responsible for saving data.
  useEffect(() => {
    localStorage.setItem('shippingBoxes', JSON.stringify(boxes));
  }, [boxes]);

  const handleSaveBox = (newBox) => {
    setBoxes([...boxes, newBox]);
  };

  return (
    <Box>
      <Navbar setView={setView} currentView={view} />
      <Box sx={{ p: { xs: 2, md: 4 } }}>
        {view === 'form' ? (
          <BoxForm onSave={handleSaveBox} setView={setView} />
        ) : (
          <BoxTable boxes={boxes} />
        )}
      </Box>
    </Box>
  );
};

export default App;
