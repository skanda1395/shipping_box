import React, { useState } from 'react';
import {
  Container,
  Paper,
  Box,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TablePagination,
  Typography
} from '@mui/material';

const BoxTable = ({ boxes }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const hexToRgb = (hex) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? `(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)})` : null;
  };

  const emptyRows = rowsPerPage - Math.min(rowsPerPage, boxes.length - page * rowsPerPage);

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h5" component="h2" gutterBottom align="center">
        List of Boxes
      </Typography>
      
      {/* Mobile view: Stacked cards */}
      <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
        {(rowsPerPage > 0
          ? boxes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
          : boxes
        ).map((box, index) => (
          <Paper key={index} elevation={3} sx={{ p: 2, mb: 2, borderRadius: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">
                {box.receiverName}
              </Typography>
              <Box sx={{ width: 20, height: 20, backgroundColor: box.boxColor, border: '1px solid #ccc', borderRadius: '4px' }} />
            </Box>
            <Typography variant="body2" color="text.secondary">
              Weight: {box.weight} kg
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Destination: {box.destination}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Shipping Cost: {box.shippingCost.toFixed(2)} INR
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Desktop view: Classic table */}
      <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, overflowX: 'auto', display: { xs: 'none', sm: 'block' } }}>
        <TableContainer>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Receiver Name</TableCell>
                <TableCell>Weight (kg)</TableCell>
                <TableCell>Box Colour</TableCell>
                <TableCell>Destination</TableCell>
                <TableCell>Shipping Cost (INR)</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(rowsPerPage > 0
                ? boxes.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                : boxes
              ).map((box, index) => (
                <TableRow key={index}>
                  <TableCell>{box.receiverName}</TableCell>
                  <TableCell>{box.weight}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: 20, height: 20, mr: 1, backgroundColor: box.boxColor, border: '1px solid #ccc', borderRadius: '4px' }} />
                      {hexToRgb(box.boxColor)}
                    </Box>
                  </TableCell>
                  <TableCell>{box.destination}</TableCell>
                  <TableCell>{box.shippingCost.toFixed(2)}</TableCell>
                </TableRow>
              ))}
              {emptyRows > 0 && (
                <TableRow style={{ height: 53 * emptyRows }}>
                  <TableCell colSpan={5} />
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={boxes.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Paper>

      {boxes.length === 0 && (
        <Typography variant="body1" align="center" sx={{ mt: 2, color: 'text.secondary' }}>
          No boxes added yet.
        </Typography>
      )}
    </Container>
  );
};

export default BoxTable;
