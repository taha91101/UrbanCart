import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import HomeScreen from '../Screens/HomeScreen'
import SearchScreen from '../Screens/SearchScreen'
import ProfileScreen from '../Screens/ProfileScreen'
import WishlistScreen from '../Screens/WishlistScreen'
import Ionicons from '@react-native-vector-icons/ionicons'

const Tab = createBottomTabNavigator()

const TabNavigation = () => {
    return (
        <Tab.Navigator screenOptions={{headerShown:false}}>
            <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: () => (<Ionicons name='home-outline' size={18} />) }} />
            <Tab.Screen name="Search" component={SearchScreen} options={{ tabBarIcon: () => (<Ionicons name='search-outline' size={18} />) }} />
            <Tab.Screen name="Wishlist" component={WishlistScreen} options={{ tabBarIcon: () => (<Ionicons name='heart-outline' size={18} />) }} />
            <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: () => (<Ionicons name='person-outline' size={18} />) }} />
        </Tab.Navigator>
    )
}

export default TabNavigation

const styles = StyleSheet.create({})