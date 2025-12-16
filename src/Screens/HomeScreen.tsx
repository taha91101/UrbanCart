import React from 'react'
import {
  StyleSheet,
  Text,
  View,
  Dimensions,
} from 'react-native'
import { FlatList, ScrollView } from 'react-native-gesture-handler'
import Ionicons from '@react-native-vector-icons/ionicons'
import GlobalSearchBar from '../Components/GlobalSearchBar'
import Categories from '../Components/Categories'
import FeaturedProducts from '../Components/FeaturedProducts'
import { useTheme } from '../Context/ThemeContext'



const HomeScreen = () => {
  const {theme} = useTheme();
  const styles = useStyles(theme);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.headerCard}>
        <Text style={styles.heading}>UrbanCart</Text>
        <Text style={styles.tagline}>Your City. Your Cart.</Text>

        <View style={styles.searchWrapper}>
          <GlobalSearchBar />
        </View>
      </View>

      <View style={styles.divider} />

      {/* Content */}
      <ScrollView showsVerticalScrollIndicator={false}>
       <Categories/>
       <FeaturedProducts/>
      </ScrollView>
    </View>
  )
}
const useStyles=(theme: any) =>{ 
  return StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: theme.background, // Default to light background
  },

  /* Header */
  headerCard: {
    paddingVertical: 24,
    paddingHorizontal: 18,
    backgroundColor: theme.background, // Default to light card background
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: theme.text, // Default to light text color
  },

  tagline: {
    marginTop: 4,
    fontSize: 14,
    color: '#666',
  },

  searchWrapper: {
    marginTop: 18,
  },

  divider: {
    height: 1,
    backgroundColor: theme.borderColor,
    marginHorizontal: 15,
  }, 
})
}


export default HomeScreen
