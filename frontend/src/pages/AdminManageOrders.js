import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminManageOrders = () => {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
        📋 Manage Orders
      </Typography>
      <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
        <Typography variant="body1">
          Manage orders view will be displayed here.
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminManageOrders;
