import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'

const GlobalSearchBar = () => {
    return (
        <View>
            <Ionicons name='search-outline' size={18} style={{ position: 'absolute', top: 22, left: 15, zIndex: 1, color: 'grey' }} />
            <TextInput  placeholderTextColor={"grey"} placeholder='Search for products, brands and more' style={styles.search} />
        </View>
    )
}

export default GlobalSearchBar

const styles = StyleSheet.create({
    search: {
        height: 45,
        width: '100%',
        fontSize: 14,
        marginTop: 10,
        paddingHorizontal: 40,
        paddingVertical: 8,
        borderWidth: 0,
        borderColor: '#fafafaff',    
        borderRadius: 8,
        backgroundColor: '#e0e0e0ff',
        color: '#000000ff'
    }
})