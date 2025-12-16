import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from '../Screens/HomeScreen'
import SearchScreen from '../Screens/SearchScreen'
import ProfileScreen from '../Screens/ProfileScreen'
import WishlistScreen from '../Screens/WishlistScreen'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../Context/ThemeContext'

const Tab = createBottomTabNavigator()

const TabNavigation = () => {
    const {theme} = useTheme();
    return (
        <Tab.Navigator   screenOptions={({ route }) => ({
        headerShown: false,

        // 🎨 Tab bar container style
        tabBarStyle: {
          backgroundColor: theme.background,
          height: 62,
          borderTopWidth: 1,
            borderTopColor: theme.borderColor,
        },

        // 🎯 Active / Inactive colors
        tabBarActiveTintColor: theme.primary,
        tabBarInactiveTintColor: theme.text + '80',

        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 6,
        },

        tabBarIcon: ({ color, size, focused }) => {
          let iconName: any = 'home-outline';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Search') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'Wishlist') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })} >
          <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Wishlist" component={WishlistScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    )
}

export default TabNavigation

const styles = StyleSheet.create({})