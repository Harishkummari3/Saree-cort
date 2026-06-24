import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  Container,
  Grid,
  Box,
  Typography,
  Button,
  CircularProgress,
  TextField,
  Rating,
  Paper,
  List,
  ListItem,
  ListItemText,
  Card,
  CardMedia,
} from '@mui/material';
import { toast } from 'react-toastify';
import { ShoppingCart, Favorite, FavoriteBorder } from '@mui/icons-material';
import sareeService from '../services/sareeService';
import wishlistService from '../services/wishlistService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/helpers';

const SareeDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  const [saree, setSaree] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    loadSareeDetails();
  }, [id]);

  const loadSareeDetails = async () => {
    try {
      setLoading(true);
      const sareeResponse = await sareeService.getSareeById(id);
      setSaree(sareeResponse.data);

      const reviewsResponse = await sareeService.getReviews(id);
      setReviews(reviewsResponse.data);
    } catch (error) {
      toast.error('Failed to load saree details');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    addToCart(saree, quantity);
    toast.success('Added to cart!');
  };

  const handleWishlistToggle = async () => {
    if (!isAuthenticated()) {
      toast.error('Please login to add to wishlist');
      return;
    }

    try {
      if (isWishlisted) {
        await wishlistService.removeFromWishlist(id);
        setIsWishlisted(false);
        toast.success('Removed from wishlist');
      } else {
        await wishlistService.addToWishlist(id);
        setIsWishlisted(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleAddReview = async () => {
    if (!isAuthenticated()) {
      toast.error('Please login to add a review');
      return;
    }

    try {
      await sareeService.addReview(id, {
        rating: reviewRating,
        text: reviewText,
      });
      toast.success('Review added successfully');
      setReviewText('');
      setReviewRating(5);
      loadSareeDetails();
    } catch (error) {
      toast.error('Failed to add review');
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 8, display: 'flex', justifyContent: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (!saree) {
    return (
      <Container sx={{ py: 8 }}>
        <Typography variant="h6" color="error">
          Saree not found
        </Typography>
      </Container>
    );
  }

  const discountedPrice = saree.price - saree.discount;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Image Section */}
        <Grid item xs={12} md={5}>
          <Box>
            {saree.images && saree.images.length > 0 && (
              <Card>
                <CardMedia
                  component="img"
                  image={saree.images[0]}
                  alt={saree.name}
                  sx={{ height: 400, objectFit: 'cover' }}
                />
              </Card>
            )}
            <Grid container spacing={1} mt={1}>
              {saree.images && saree.images.slice(1).map((img, idx) => (
                <Grid item xs={4} key={idx}>
                  <Card>
                    <CardMedia
                      component="img"
                      image={img}
                      alt={`${saree.name} ${idx}`}
                      sx={{ height: 100, objectFit: 'cover' }}
                    />
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Grid>

        {/* Details Section */}
        <Grid item xs={12} md={7}>
          <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
            {saree.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
            <Rating value={saree.averageRating || 0} readOnly />
            <Typography variant="body2" color="textSecondary">
              ({saree.reviewCount || 0} reviews)
            </Typography>
          </Box>

          <Paper sx={{ p: 2, mb: 3, bgcolor: '#f5f5f5' }}>
            <Typography variant="h6" sx={{ color: '#D81B60', fontWeight: 'bold', mb: 1 }}>
              {formatCurrency(discountedPrice)}
            </Typography>
            {saree.discount > 0 && (
              <Typography variant="body2" sx={{ textDecoration: 'line-through', color: 'textSecondary' }}>
                {formatCurrency(saree.price)}
              </Typography>
            )}
          </Paper>

          <Grid container spacing={2} mb={3}>
            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Category: <strong>{saree.category}</strong>
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Fabric: <strong>{saree.fabricType}</strong>
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Color: <strong>{saree.color}</strong>
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Occasion: <strong>{saree.occasion}</strong>
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="textSecondary">
                Stock: <strong>{saree.stock > 0 ? `${saree.stock} available` : 'Out of Stock'}</strong>
              </Typography>
            </Grid>
          </Grid>

          <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
            Description
          </Typography>
          <Typography variant="body2" sx={{ mb: 3, lineHeight: 1.7 }}>
            {saree.description}
          </Typography>

          <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
            <TextField
              type="number"
              label="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
              inputProps={{ min: 1, max: saree.stock }}
              sx={{ width: 120 }}
            />
            <Button
              variant="contained"
              sx={{ bgcolor: '#D81B60', px: 4 }}
              startIcon={<ShoppingCart />}
              onClick={handleAddToCart}
              disabled={saree.stock === 0}
            >
              Add to Cart
            </Button>
            <Button
              variant="outlined"
              sx={{ color: '#D81B60', borderColor: '#D81B60' }}
              startIcon={isWishlisted ? <Favorite /> : <FavoriteBorder />}
              onClick={handleWishlistToggle}
            >
              Wishlist
            </Button>
          </Box>
        </Grid>
      </Grid>

      {/* Reviews Section */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 3 }}>
          Customer Reviews
        </Typography>

        {isAuthenticated() && (
          <Paper sx={{ p: 3, mb: 4, bgcolor: '#f9f9f9' }}>
            <Typography variant="h6" mb={2}>
              Add Your Review
            </Typography>
            <Rating
              value={reviewRating}
              onChange={(e, value) => setReviewRating(value)}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Your review"
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              sx={{ bgcolor: '#D81B60' }}
              onClick={handleAddReview}
            >
              Post Review
            </Button>
          </Paper>
        )}

        {reviews.length === 0 ? (
          <Typography variant="body2" color="textSecondary">
            No reviews yet. Be the first to review!
          </Typography>
        ) : (
          <List>
            {reviews.map((review) => (
              <ListItem key={review.id} sx={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                  <Rating value={review.rating} readOnly size="small" />
                  <Typography variant="body2" color="textSecondary">
                    {review.userName}
                  </Typography>
                </Box>
                <ListItemText primary={review.text} />
              </ListItem>
            ))}
          </List>
        )}
      </Box>
    </Container>
  );
};

export default SareeDetail;
