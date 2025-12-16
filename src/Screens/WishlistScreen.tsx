import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'

const WishlistScreen = () => {
  const wishlistCount = 0

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.heading}>Wishlist</Text>
        <Text style={styles.subHeading}>{wishlistCount} items saved</Text>
      </View>

      <View style={styles.divider} />

      {/* Empty State */}
      <View style={styles.emptyContainer}>
        <View style={styles.iconWrapper}>
          <Ionicons name="heart-outline" size={42} color="#9CA3AF" />
        </View>

        <Text style={styles.emptyTitle}>Your wishlist is empty</Text>
        <Text style={styles.emptySubtitle}>
          Add items you love to your wishlist
        </Text>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* Header */
  header: {
    paddingTop: 24,
    paddingHorizontal: 18,
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
  },

  subHeading: {
    marginTop: 4,
    fontSize: 13,
    color: '#6B7280',
  },

  divider: {
    marginTop: 14,
    height: 1,
    backgroundColor: '#E5E7EB',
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
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },

  emptySubtitle: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
})


export default WishlistScreen
