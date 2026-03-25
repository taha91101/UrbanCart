import { ActivityIndicator, StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native'
import React, { useMemo, useState } from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import GlobalSearchBar from '../Components/GlobalSearchBar'
import { useTheme } from '../Context/ThemeContext'
import FeaturedProducts from '../Components/FeaturedProducts'
import { useAppData } from '../Context/AppData'
import { Product } from '../types/product'

const SORT_OPTIONS = [
  'Featured',
  'Price: Low to High',
  'Price: High to Low',
  'Highest Rated',
]

const SearchScreen = () => {
  const { theme } = useTheme();
  const styles = useStyles(theme);
  const { products, isLoadingProducts, productError } = useAppData();
  const [selectedSort, setSelectedSort] = useState('Featured')
  const [showDropdown, setShowDropdown] = useState(false)

    const [searchText, setSearchText] = useState('')

  // 🔍 SEARCH + SORT LOGIC
  const sortedProducts = useMemo(() => {
    let data = [...products]

    // 1️⃣ Search by title
    if (searchText.trim()) {
      data = data.filter((item: Product) =>
        item.title.toLowerCase().includes(searchText.toLowerCase())
      )
    }

    // 2️⃣ Sorting
    switch (selectedSort) {
      case 'Price: Low to High':
        data.sort((a: Product, b: Product) => a.price - b.price)
        break

      case 'Price: High to Low':
        data.sort((a: Product, b: Product) => b.price - a.price)
        break

      case 'Highest Rated':
        data.sort((a: Product, b: Product) => b.rating - a.rating)
        break

      case 'Featured':
      default:
        // Keep original order
        break
    }

    return data
  }, [products, searchText, selectedSort])

  return (
    <View style={styles.screen}>
      <View style={styles.headerCard}>
        <Text style={styles.heading}>Search Products</Text>

        {/* Search */}
        <View style={styles.searchWrapper}>
          <GlobalSearchBar 
            searchText={searchText}
            onChange={setSearchText}
          />
        </View>

        {/* Filters Row */}
        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={16} color={theme.text} />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>

          <View style={styles.relativeWrap}>
            <TouchableOpacity
              style={styles.sortButton}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Text style={styles.sortText}>{selectedSort}</Text>
              <Ionicons
                name={showDropdown ? 'chevron-up' : 'chevron-down'}
                size={16}
                color={theme.text}
              />
            </TouchableOpacity>

            {/* Dropdown */}
            {showDropdown && (
              <View style={styles.dropdown}>
                {SORT_OPTIONS.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.dropdownItem,
                      selectedSort === option && styles.activeItem,
                    ]}
                    onPress={() => {
                      setSelectedSort(option)
                      setShowDropdown(false)
                    }}
                  >
                    <Text
                      style={[
                        styles.dropdownText,
                        selectedSort === option && styles.activeText,
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>
      </View>
      <View style={styles.divider} />
      {isLoadingProducts ? (
        <View style={styles.loadingWrap}>
          <ActivityIndicator size="small" color={theme.primary} />
          <Text style={styles.loadingText}>Loading products...</Text>
        </View>
      ) : null}
      {productError ? <Text style={styles.errorText}>{productError}</Text> : null}
      <ScrollView showsVerticalScrollIndicator={false} style={styles.resultsWrap}>
        <FeaturedProducts products={sortedProducts} />
      </ScrollView>
    </View>
  )
}

const useStyles = (theme: any) => {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: theme.background,
    },

    headerCard: {
      paddingTop: 24,
      paddingHorizontal: 18,
      backgroundColor: theme.cardBackground,
      borderBottomLeftRadius: 18,
      borderBottomRightRadius: 18,
      zIndex: 10, // important for dropdown
    },

    heading: {
      fontSize: 22,
      fontWeight: '800',
      color: theme.text,
    },

    searchWrapper: {
      marginTop: 16,
    },

    filterRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: 14,
    },

    filterButton: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: theme.cardBackground,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderWidth: 1,
      borderColor: theme.borderColor,
      borderRadius: 10,
    },

    filterText: {
      marginLeft: 6,
      fontSize: 14,
      fontWeight: '500',
      color: theme.text,
    },

    sortButton: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1.5,
      borderColor: '#365be2',
      paddingHorizontal: 14,
      paddingVertical: 8,
      borderRadius: 12,
      marginLeft: 12,
      backgroundColor: theme.cardBackground,
    },

    sortText: {
      fontSize: 14,
      fontWeight: '400',
      color: theme.text,
      marginRight: 6,
    },

    /* Dropdown */
    dropdown: {
      position: 'absolute',
      top: 44,
      right: 0,
      width: 190,
      backgroundColor: theme.background,
      borderRadius: 10,
      borderWidth: 1,
      borderColor: theme.borderColor,

      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 6 },
      elevation: 5,
    },
    relativeWrap: {
      position: 'relative',
    },

    dropdownItem: {
      paddingVertical: 10,
      paddingHorizontal: 14,
    },

    dropdownText: {
      fontSize: 14,
      color: theme.text,
    },

    activeItem: {
      backgroundColor: '#365be2',
    },

    activeText: {
      color: theme.text,
      fontWeight: '600',
    },

    divider: {
      marginTop: 18,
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
    resultsWrap: {
      marginTop: 10,
    },
  })
}

export default SearchScreen
