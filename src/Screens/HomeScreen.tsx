import React, { useMemo, useState } from 'react'
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import GlobalSearchBar from '../Components/GlobalSearchBar'
import Categories from '../Components/Categories'
import FeaturedProducts from '../Components/FeaturedProducts'
import { useTheme } from '../Context/ThemeContext'
import { useAppData } from '../Context/AppData'
import { Product } from '../types/product'



const HomeScreen = () => {
  const {theme} = useTheme();
  const styles = useStyles(theme);
  const { products, selectedCategory, isLoadingProducts, productError } = useAppData()


  const [searchText, setSearchText] = useState('')

  // 🔍 Filter products by title
  const filteredProducts = useMemo(() => {
    if (!searchText.trim()) return products

    return products.filter((item: Product) => {
      const matchSearch = item.title.toLowerCase().includes(searchText.toLowerCase())
      const matchCategory = selectedCategory ? item.category === selectedCategory : true
      return matchSearch && matchCategory
    })
  }, [products, searchText, selectedCategory])


  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.headerCard}>
        <Text style={styles.heading}>UrbanCart</Text>
        <Text style={styles.tagline}>Your City. Your Cart.</Text>

        <View style={styles.searchWrapper}>
          <GlobalSearchBar 
            searchText={searchText}
            onChange={setSearchText}
          />
        </View>
      </View>

      <View style={styles.divider} />

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
       {isLoadingProducts ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="small" color={theme.primary} />
          <Text style={styles.loadingText}>Loading products...</Text>
        </View>
       ) : null}
       {productError ? <Text style={styles.errorText}>{productError}</Text> : null}
       <Categories/>
       <FeaturedProducts products={filteredProducts}/>
      </ScrollView>
    </View>
  )
}
const useStyles=(theme: any) =>{ 
  return StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background,
  },

  /* Header */
  headerCard: {
    paddingVertical: 24,
    paddingHorizontal: 18,
    backgroundColor: theme.cardBackground,
    borderBottomLeftRadius: 18,
    borderBottomRightRadius: 18,
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.text,
  },

  tagline: {
    marginTop: 4,
    fontSize: 14,
    color: theme.text + 'AA',
  },

  searchWrapper: {
    marginTop: 18,
  },

  divider: {
    height: 1,
    backgroundColor: theme.borderColor,
    marginHorizontal: 15,
  },
  loadingWrap: {
    paddingTop: 16,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 8,
    color: theme.text,
    fontSize: 13,
  },
  errorText: {
    color: '#B45309',
    fontSize: 12,
    paddingHorizontal: 16,
    paddingTop: 12,
  },
})
}


export default HomeScreen
