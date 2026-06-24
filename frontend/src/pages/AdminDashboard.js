import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 2 }}>
        📊 Admin Dashboard
      </Typography>
      <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
        <Typography variant="body1">
          Dashboard content will be displayed here with statistics and charts.
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminDashboard;
