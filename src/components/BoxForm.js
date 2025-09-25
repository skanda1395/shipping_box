import React, { useState } from 'react';
import {
  Container,
  Paper,
  Box,
  TextField,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Button,
  Typography,
  Alert
} from '@mui/material';
import { SHIPPING_MULTIPLIERS, calculateShippingCost } from '../App';

const BoxForm = ({ onSave, setView }) => {
  const [receiverName, setReceiverName] = useState('');
  const [weight, setWeight] = useState('');
  const [boxColor, setBoxColor] = useState('#000000');
  const [destination, setDestination] = useState('Sweden');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!receiverName || weight === '' || !boxColor || !destination) {
      setError('All fields are required.');
      return;
    }

    if (weight < 0) {
      setError('Negative values are not permitted for weight.');
      setWeight(0);
      return;
    }
    
    const box = {
      receiverName,
      weight: parseFloat(weight),
      boxColor,
      destination,
      shippingCost: calculateShippingCost(parseFloat(weight), destination)
    };

    onSave(box);
    setReceiverName('');
    setWeight('');
    setBoxColor('#000000');
    setDestination('Sweden');
    setError('');
    setView('list');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom align="center">
          Add a New Box
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ '& .MuiTextField-root': { mb: 2 } }}>
          <TextField
            fullWidth
            label="Receiver Name"
            value={receiverName}
            onChange={(e) => setReceiverName(e.target.value)}
            required
          />
          <TextField
            fullWidth
            label="Weight (kg)"
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            required
            error={weight < 0}
            helperText={weight < 0 && "Negative values are not permitted"}
          />
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <InputLabel htmlFor="box-color" sx={{ mr: 2 }}>Box Colour</InputLabel>
            <TextField
              id="box-color"
              type="color"
              value={boxColor}
              onChange={(e) => setBoxColor(e.target.value)}
              sx={{ width: 80, height: 40 }}
            />
          </Box>
          <FormControl fullWidth required>
            <InputLabel id="destination-label">Destination Country</InputLabel>
            <Select
              labelId="destination-label"
              label="Destination Country"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
            >
              {Object.keys(SHIPPING_MULTIPLIERS).map(country => (
                <MenuItem key={country} value={country}>{country}</MenuItem>
              ))}
            </Select>
          </FormControl>
          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 3 }}
          >
            Save Box
          </Button>
        </Box>
      </Paper>
    </Container>
  );
};

export default BoxForm;
