import React from 'react'
import { createStackNavigator } from '@react-navigation/stack';
import TabNavigation from './TabNavigation';
import ProductDetailScreen from '../Screens/ProductDetailScreen';

const Stack = createStackNavigator();

const AppNavigation = () => {
    return (
        <Stack.Navigator >
            <Stack.Screen name="Main" component={TabNavigation} options={{ headerShown: false }} />
            <Stack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
              options={{ title: 'Product Details' }}
            />
        </Stack.Navigator>
    )
}

export default AppNavigation
