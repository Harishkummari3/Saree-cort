import React from 'react';
import { Box, Container, Typography, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <Container sx={{ py: 8, textAlign: 'center' }}>
      <Typography variant="h1" sx={{ fontWeight: 'bold', color: '#D81B60', mb: 2 }}>
        404
      </Typography>
      <Typography variant="h5" mb={3}>
        Page Not Found
      </Typography>
      <Button component={Link} to="/" variant="contained" sx={{ bgcolor: '#D81B60' }}>
        Go to Home
      </Button>
    </Container>
  );
};

export default NotFound;
