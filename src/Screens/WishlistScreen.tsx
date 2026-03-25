import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../Context/ThemeContext'
import FeaturedProducts from '../Components/FeaturedProducts'
import { ScrollView } from 'react-native-gesture-handler'
import { useAppData } from '../Context/AppData'

const WishlistScreen = () => {
  const { wishlistProducts } = useAppData()
  const wishlistCount = wishlistProducts.length
  const { theme } = useTheme();
  const styles = useStyles(theme);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Wishlist</Text>
        <Text style={styles.subHeading}>{wishlistCount} items saved</Text>
      </View>

      <View style={styles.divider} />

      {/* State */}
      {wishlistCount === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.iconWrapper}>
            <Ionicons name="heart-outline" size={42} color="#9CA3AF" />
          </View>

          <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
          <Text style={styles.emptySubtitle}>
            Add items you love to your wishlist
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <FeaturedProducts products={wishlistProducts} />
        </ScrollView>
      )}
    </View>
  )
}
const useStyles = (theme: any) => {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.background,
    },

    /* Header */
    header: {
      paddingTop: 24,
      paddingBottom: 18,
      paddingHorizontal: 18,
      backgroundColor: theme.cardBackground,
      borderBottomLeftRadius: 18,
      borderBottomRightRadius: 18,
    },

    heading: {
      fontSize: 22,
      fontWeight: '800',
      color: theme.text,
    },

    subHeading: {
      marginTop: 4,
      fontSize: 13,
      color: theme.text + 'AA',
    },

    divider: {
      marginTop: 14,
      height: 1,
      backgroundColor: theme.borderColor,
      marginHorizontal: 15,
    },

    /* Empty State */
    emptyContainer: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 30,
    },

    iconWrapper: {
      width: 80,
      height: 80,
      borderRadius: 40,
      borderWidth: 1,
      borderColor: theme.borderColor,
      backgroundColor: theme.cardBackground,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 18,
    },

    emptyTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: theme.text,
      marginBottom: 6,
    },

    emptySubtitle: {
      fontSize: 14,
      color: '#6B7280',
      textAlign: 'center',
      lineHeight: 20,
    },
  })
}


export default WishlistScreen
