import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import AppNavigation from './AppNavigation'
import { NavigationContainer } from '@react-navigation/native'


const StackNavigation = () => {
    return (
        <NavigationContainer>
            <AppNavigation />
        </NavigationContainer>
    )
}

export default StackNavigation

const styles = StyleSheet.create({})