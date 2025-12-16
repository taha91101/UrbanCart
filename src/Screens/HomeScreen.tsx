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



const HomeScreen = () => {
 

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
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#fff',
  },

  /* Header */
  headerCard: {
    paddingVertical: 24,
    paddingHorizontal: 18,
    backgroundColor: '#fff',
  },

  heading: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111',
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
    backgroundColor: '#E5E5E5',
    marginHorizontal: 15,
  }, 
})


export default HomeScreen
