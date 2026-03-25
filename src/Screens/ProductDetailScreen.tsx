import React from 'react';
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Ionicons from '@react-native-vector-icons/ionicons';
import { RouteProp, useRoute } from '@react-navigation/native';
import { useTheme } from '../Context/ThemeContext';
import { Product } from '../types/product';
import { useAppData } from '../Context/AppData';

type ProductDetailRoute = RouteProp<
  {
    ProductDetail: {
      product: Product;
    };
  },
  'ProductDetail'
>;

const ProductDetailScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles(theme);
  const { isInWishlist, toggleWishlist } = useAppData();
  const route = useRoute<ProductDetailRoute>();
  const { product } = route.params;

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.contentContainer}>
      <View style={styles.imageWrap}>
        <Image source={{ uri: product.thumbnail }} style={styles.image} resizeMode="cover" />
      </View>

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>{product.title}</Text>
          <TouchableOpacity
            style={styles.wishlistButton}
            onPress={() => toggleWishlist(product.id)}
          >
            <Ionicons
              name={isInWishlist(product.id) ? 'heart' : 'heart-outline'}
              size={20}
              color={isInWishlist(product.id) ? '#EF4444' : theme.text}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <Ionicons name="star" size={14} color="#F59E0B" />
            <Text style={styles.badgeText}>{product.rating.toFixed(1)}</Text>
          </View>
          <View style={styles.badge}>
            <Ionicons name="cube-outline" size={14} color={theme.primary} />
            <Text style={styles.badgeText}>Stock: {product.stock}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{product.category}</Text>
          </View>
        </View>

        <View style={styles.priceRow}>
          <Text style={styles.price}>${product.price}</Text>
          <Text style={styles.discount}>{product.discountPercentage}% OFF</Text>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>
        <Text style={styles.description}>{product.description}</Text>
      </View>
    </ScrollView>
  );
};

export default ProductDetailScreen;

const useStyles = (theme: any) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.background,
    },
    contentContainer: {
      paddingBottom: 24,
    },
    imageWrap: {
      height: 300,
      backgroundColor: '#F3F4F6',
    },
    image: {
      width: '100%',
      height: '100%',
    },
    card: {
      marginTop: -20,
      marginHorizontal: 16,
      padding: 16,
      backgroundColor: theme.cardBackground,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: theme.borderColor,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 10,
    },
    title: {
      flex: 1,
      fontSize: 20,
      fontWeight: '800',
      color: theme.text,
    },
    wishlistButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: theme.borderColor,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.background,
    },
    metaRow: {
      marginTop: 14,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingVertical: 6,
      paddingHorizontal: 10,
      borderRadius: 999,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.background,
    },
    badgeText: {
      color: theme.text,
      fontSize: 12,
      fontWeight: '600',
      textTransform: 'capitalize',
    },
    priceRow: {
      marginTop: 16,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
    },
    price: {
      color: theme.primary,
      fontSize: 24,
      fontWeight: '800',
    },
    discount: {
      fontSize: 13,
      fontWeight: '700',
      color: '#B45309',
    },
    sectionTitle: {
      marginTop: 18,
      color: theme.text,
      fontSize: 16,
      fontWeight: '700',
    },
    description: {
      marginTop: 8,
      color: theme.text,
      fontSize: 14,
      lineHeight: 22,
    },
  });
