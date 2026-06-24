import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Box,
  Typography,
  CircularProgress,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
} from '@mui/material';
import { toast } from 'react-toastify';
import SareeCard from '../components/SareeCard';
import sareeService from '../services/sareeService';
import wishlistService from '../services/wishlistService';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated } = useAuth();
  const [sarees, setSarees] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    color: '',
  });

  useEffect(() => {
    loadSarees();
    if (isAuthenticated()) {
      loadWishlist();
    }
  }, [isAuthenticated]);

  const loadSarees = async () => {
    try {
      setLoading(true);
      const response = await sareeService.getAllSarees({ limit: 20 });
      setSarees(response.data);
    } catch (error) {
      toast.error('Failed to load sarees');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const loadWishlist = async () => {
    try {
      const response = await wishlistService.getWishlist();
      setWishlist(response.data.map((item) => item.sareeId || item.id));
    } catch (error) {
      console.error('Failed to load wishlist', error);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      loadSarees();
      return;
    }

    try {
      setLoading(true);
      const response = await sareeService.searchSarees(searchTerm);
      setSarees(response.data);
    } catch (error) {
      toast.error('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = async () => {
    try {
      setLoading(true);
      const filterParams = Object.keys(filters).reduce((acc, key) => {
        if (filters[key]) acc[key] = filters[key];
        return acc;
      }, {});

      const response = await sareeService.filterSarees(filterParams);
      setSarees(response.data);
    } catch (error) {
      toast.error('Filter failed');
    } finally {
      setLoading(false);
    }
  };

  const handleWishlistToggle = async (sareeId) => {
    if (!isAuthenticated()) {
      toast.error('Please login to add to wishlist');
      return;
    }

    try {
      if (wishlist.includes(sareeId)) {
        await wishlistService.removeFromWishlist(sareeId);
        setWishlist(wishlist.filter((id) => id !== sareeId));
        toast.success('Removed from wishlist');
      } else {
        await wishlistService.addToWishlist(sareeId);
        setWishlist([...wishlist, sareeId]);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Hero Section */}
      <Box sx={{
        bgcolor: 'linear-gradient(135deg, #D81B60 0%, #FF61A8 100%)',
        color: 'white',
        p: 4,
        borderRadius: 2,
        mb: 4,
        textAlign: 'center',
      }}>
        <Typography variant="h3" sx={{ fontWeight: 'bold', mb: 2 }}>
          🎀 Welcome to SareeKart
        </Typography>
        <Typography variant="h6">
          Discover beautiful handpicked sarees from across India
        </Typography>
      </Box>

      {/* Search and Filter Section */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Search sarees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <Button
              fullWidth
              variant="contained"
              sx={{ bgcolor: '#D81B60', py: 1.5 }}
              onClick={handleSearch}
            >
              Search
            </Button>
          </Grid>
        </Grid>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Category</InputLabel>
              <Select
                value={filters.category}
                label="Category"
                onChange={(e) =>
                  setFilters({ ...filters, category: e.target.value })
                }
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="wedding">Wedding</MenuItem>
                <MenuItem value="casual">Casual</MenuItem>
                <MenuItem value="party">Party</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Min Price"
              type="number"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters({ ...filters, minPrice: e.target.value })
              }
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <TextField
              fullWidth
              size="small"
              label="Max Price"
              type="number"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters({ ...filters, maxPrice: e.target.value })
              }
            />
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Button
              fullWidth
              variant="outlined"
              sx={{ color: '#D81B60', borderColor: '#D81B60', py: 1.3 }}
              onClick={handleFilter}
            >
              Apply Filters
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Sarees Grid */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : sarees.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 8 }}>
          <Typography variant="h6" color="textSecondary">
            No sarees found
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {sarees.map((saree) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={saree.id}>
              <SareeCard
                saree={saree}
                onWishlistToggle={handleWishlistToggle}
                isWishlisted={wishlist.includes(saree.id)}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Home;
