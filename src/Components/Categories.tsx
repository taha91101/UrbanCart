import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { FlatList } from 'react-native-gesture-handler'
import { useAppData } from '../Context/AppData'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 30 - 20) / 3 // padding + spacing

const Categories = () => {
    const { categories } = useAppData()

    const renderItem = ({ item }: any) => (
        <TouchableOpacity style={styles.categoryCard}>
            <Ionicons name={item.icon} size={22} color="#365be2" />
            <Text style={styles.categoryLabel}>{item.label}</Text>
        </TouchableOpacity>
    )
    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <FlatList
                data={categories}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={styles.columnWrapper}
                scrollEnabled={false}
            />
        </View>
    )
}

export default Categories

const styles = StyleSheet.create({
    /* Category Card */
    categoryCard: {
        width: CARD_WIDTH,
        height: 90,
        backgroundColor: '#fff',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 14,

        // Shadow (iOS)
        shadowColor: '#000',
        shadowOpacity: 0.06,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },

        // Shadow (Android)
        elevation: 3,
    },

    categoryLabel: {
        marginTop: 6,
        fontSize: 14,
        fontWeight: '500',
        color: '#111',
        textAlign: 'center',
    },
    /* Section */
    section: {
        padding: 15,
    },

    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 14,
        color: '#111',
    },

    columnWrapper: {
        justifyContent: 'space-between',
    },

})