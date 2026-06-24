import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminAddSaree = () => {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
        ➕ Add New Saree
      </Typography>
      <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
        <Typography variant="body1">
          Add saree form will be displayed here.
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminAddSaree;
