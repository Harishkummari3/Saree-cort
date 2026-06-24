import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Rating,
  IconButton,
} from '@mui/material';
import { Favorite, FavoriteBorder, ShoppingCart } from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/helpers';

const SareeCard = ({ saree, onWishlistToggle, isWishlisted }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(saree, 1);
  };

  const discountedPrice = saree.price - saree.discount;
  const discountPercentage = saree.discount > 0 ? 
    ((saree.discount / saree.price) * 100).toFixed(0) : 0;

  return (
    <Card sx={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      transition: 'transform 0.3s, box-shadow 0.3s',
      '&:hover': {
        transform: 'translateY(-8px)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
      },
    }}>
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="250"
          image={saree.images?.[0] || '/placeholder.jpg'}
          alt={saree.name}
        />
        {discountPercentage > 0 && (
          <Box sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            bgcolor: '#FF6F00',
            color: 'white',
            px: 1.5,
            py: 0.5,
            borderRadius: 1,
            fontSize: '0.875rem',
            fontWeight: 'bold',
          }}>
            -{discountPercentage}%
          </Box>
        )}
        <IconButton
          sx={{
            position: 'absolute',
            top: 10,
            left: 10,
            bgcolor: 'rgba(255,255,255,0.9)',
            '&:hover': { bgcolor: 'white' },
          }}
          onClick={() => onWishlistToggle(saree.id)}
        >
          {isWishlisted ? (
            <Favorite sx={{ color: '#D81B60' }} />
          ) : (
            <FavoriteBorder sx={{ color: '#666' }} />
          )}
        </IconButton>
      </Box>

      <CardContent sx={{ flexGrow: 1 }}>
        <Link to={`/saree/${saree.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <Typography gutterBottom variant="h6" component="div" sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            '&:hover': { color: '#D81B60' },
          }}>
            {saree.name}
          </Typography>
        </Link>

        <Typography variant="body2" color="textSecondary" mb={1}>
          {saree.category}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
          <Rating value={saree.averageRating || 0} readOnly size="small" />
          <Typography variant="body2" color="textSecondary">
            ({saree.reviewCount || 0})
          </Typography>
        </Box>

        <Typography variant="body2" color="textSecondary" mb={2}>
          Fabric: {saree.fabricType}
        </Typography>

        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          <Typography variant="h6" sx={{ color: '#D81B60', fontWeight: 'bold' }}>
            {formatCurrency(discountedPrice)}
          </Typography>
          {saree.discount > 0 && (
            <Typography variant="body2" sx={{
              textDecoration: 'line-through',
              color: 'textSecondary',
            }}>
              {formatCurrency(saree.price)}
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions sx={{ pt: 0 }}>
        <Button
          fullWidth
          variant="contained"
          sx={{ bgcolor: '#D81B60', '&:hover': { bgcolor: '#A00E4F' } }}
          startIcon={<ShoppingCart />}
          onClick={handleAddToCart}
          disabled={saree.stock === 0}
        >
          {saree.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardActions>
    </Card>
  );
};

export default SareeCard;
