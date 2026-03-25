import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { FlatList } from 'react-native-gesture-handler'
import { useAppData } from '../Context/AppData'
import { useTheme } from '../Context/ThemeContext'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 30 - 20) / 3 // padding + spacing

const Categories = () => {
    const { categories, selectedCategory, setSelectedCategory } = useAppData()
    const { theme } = useTheme();
    const styles = useStyles(theme);

    const renderItem = ({ item }: any) => (
        <TouchableOpacity
            style={[
                styles.categoryCard,
                selectedCategory === item.id && styles.activeCategoryCard,
            ]}
            onPress={() =>
                setSelectedCategory(selectedCategory === item.id ? null : item.id)
            }
        >
            <Ionicons
                name={item.icon}
                size={22}
                color={selectedCategory === item.id ? theme.secondary : theme.primary}
            />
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

const useStyles = (theme: any) => {
    return StyleSheet.create({
        /* Category Card */
        categoryCard: {
            width: CARD_WIDTH,
            height: 90,
            backgroundColor: theme.cardBackground,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: theme.borderColor,
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: 14,
        },
        activeCategoryCard: {
            borderColor: theme.secondary,
            borderWidth: 1.5,
        },

        categoryLabel: {
            marginTop: 6,
            fontSize: 14,
            fontWeight: '500',
            color: theme.text,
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
            color: theme.text,
        },

        columnWrapper: {
            justifyContent: 'space-between',
        },

    })
}