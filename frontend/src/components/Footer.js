import React from 'react';
import { Box, Container, Typography, Link, Grid, Divider } from '@mui/material';
import { Facebook, Twitter, Instagram, LinkedIn } from '@mui/icons-material';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box sx={{ bgcolor: '#2C3E50', color: 'white', pt: 8, pb: 4, mt: 8 }}>
      <Container>
        <Grid container spacing={4} mb={4}>
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" mb={2} fontWeight="bold">
              🎀 SareeKart
            </Typography>
            <Typography variant="body2" color="gray" paragraph>
              Premium collection of handpicked sarees from across India.
            </Typography>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" mb={2} fontWeight="bold">
              Quick Links
            </Typography>
            <Link href="/" color="inherit" display="block" mb={1}>
              Home
            </Link>
            <Link href="/cart" color="inherit" display="block" mb={1}>
              Shop
            </Link>
            <Link href="/orders" color="inherit" display="block" mb={1}>
              My Orders
            </Link>
            <Link href="/profile" color="inherit" display="block">
              Profile
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" mb={2} fontWeight="bold">
              Support
            </Typography>
            <Link href="/about" color="inherit" display="block" mb={1}>
              About Us
            </Link>
            <Link href="/contact" color="inherit" display="block" mb={1}>
              Contact
            </Link>
            <Link href="/faq" color="inherit" display="block" mb={1}>
              FAQ
            </Link>
            <Link href="/returns" color="inherit" display="block">
              Returns
            </Link>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="h6" mb={2} fontWeight="bold">
              Follow Us
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Link href="#" color="inherit" title="Facebook">
                <Facebook />
              </Link>
              <Link href="#" color="inherit" title="Twitter">
                <Twitter />
              </Link>
              <Link href="#" color="inherit" title="Instagram">
                <Instagram />
              </Link>
              <Link href="#" color="inherit" title="LinkedIn">
                <LinkedIn />
              </Link>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', mb: 2 }} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" color="gray">
            &copy; {currentYear} SareeKart. All rights reserved. | 
            <Link href="/privacy" color="inherit" mx={1}>
              Privacy Policy
            </Link>
            | 
            <Link href="/terms" color="inherit" mx={1}>
              Terms of Service
            </Link>
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
