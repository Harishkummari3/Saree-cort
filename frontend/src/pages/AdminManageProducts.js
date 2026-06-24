import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminManageProducts = () => {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
        📦 Manage Products
      </Typography>
      <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
        <Typography variant="body1">
          Manage products view will be displayed here.
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminManageProducts;
