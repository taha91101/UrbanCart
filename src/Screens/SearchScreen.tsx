import { StyleSheet, Text, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import GlobalSearchBar from '../Components/GlobalSearchBar'

const SORT_OPTIONS = [
  'Featured',
  'Price: Low to High',
  'Price: High to Low',
  'Highest Rated',
]

const SearchScreen = () => {
  const [selectedSort, setSelectedSort] = useState('Featured')
  const [showDropdown, setShowDropdown] = useState(false)

  return (
    <View style={styles.screen}>
      <View style={styles.headerCard}>
        <Text style={styles.heading}>Search Products</Text>

        {/* Search */}
        <View style={styles.searchWrapper}>
          <GlobalSearchBar />
        </View>

        {/* Filters Row */}
        <View style={styles.filterRow}>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options-outline" size={16} color="#111" />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>

          <View style={{ position: 'relative' }}>
            <TouchableOpacity
              style={styles.sortButton}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Text style={styles.sortText}>{selectedSort}</Text>
              <Ionicons
                name={showDropdown ? 'chevron-up' : 'chevron-down'}
                size={16}
                color="#365be2"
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
      
    </View>
  )
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  headerCard: {
    paddingTop: 24,
    paddingHorizontal: 18,
    backgroundColor: '#fff',
    zIndex: 10, // important for dropdown
  },

  heading: {
    fontSize: 22,
    fontWeight: '800',
    color: '#111',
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
    backgroundColor: '#F4F5F7',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },

  filterText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '500',
    color: '#111',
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
    backgroundColor: '#fff',
  },

  sortText: {
    fontSize: 14,
    fontWeight: '400',
    // color: '#365be2',
    marginRight: 6,
  },

  /* Dropdown */
  dropdown: {
    position: 'absolute',
    top: 44,
    right: 0,
    width: 190,
    backgroundColor: '#fff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E5E5E5',

    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
  },

  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
  },

  dropdownText: {
    fontSize: 14,
    color: '#111',
  },

  activeItem: {
    backgroundColor: '#365be2',
  },

  activeText: {
    color: '#fff',
    fontWeight: '600',
  },

  divider: {
    marginTop: 18,
    height: 1,
    backgroundColor: '#E5E5E5',
    marginHorizontal: 15,
  },
})

export default SearchScreen
