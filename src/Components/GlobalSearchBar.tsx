import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { useTheme } from '../Context/ThemeContext';

const GlobalSearchBar = () => {
    const {theme} = useTheme();
    const styles = useStyles(theme);
    return (
        <View>
            <Ionicons name='search-outline' size={18} style={{ position: 'absolute', top: 22, left: 15, zIndex: 1, color: 'grey' }} />
            <TextInput  placeholderTextColor={"grey"} placeholder='Search for products...' style={styles.search} />
        </View>
    )
}

export default GlobalSearchBar

const useStyles =(theme:any)=>{
    return StyleSheet.create({
    search: {
        height: 45,
        width: '100%',
        fontSize: 14,
        marginTop: 10,
        paddingHorizontal: 40,
        paddingVertical: 8,
        borderWidth: 1,
        borderColor: theme.borderColor,
        borderRadius: 8,
        backgroundColor: theme.cardBackground,
        color: '#000000ff'
    }
})}