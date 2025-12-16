import { Dimensions, Image, ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import Ionicons from '@react-native-vector-icons/ionicons'
import { FlatList } from 'react-native-gesture-handler'
import { useAppData } from '../Context/AppData'
import { useTheme } from '../Context/ThemeContext'

const { width } = Dimensions.get('window')
const CARD_WIDTH = (width - 30 - 12) / 2

const FeaturedProducts = () => {
    const { products } = useAppData()
    const { theme } = useTheme()
    const styles = useStyles(theme);

    const renderItem = ({ item }: any) => (
        <TouchableOpacity style={styles.card}>
            {/* Image */}
            <View style={{ overflow: 'hidden', backgroundColor: '#f0efefff' }}>
                <Image
                    source={{ uri: item.thumbnail }}
                    style={styles.image}
                    resizeMode="cover"
                />
            </View>


            <View style={styles.content}>
                <Text numberOfLines={2} style={styles.title}>
                    {item.title}
                </Text>

                <View style={styles.ratingRow}>
                    <Ionicons name="star" size={14} color="#f5a623" />
                    <Text style={styles.rating}>
                        {item.rating}
                    </Text>
                </View>
                <View style={{ flexDirection: 'row',alignItems:'center' }}>
                    <Text style={styles.price}>${item.price}</Text>
                    <Text style={{ paddingHorizontal: 5 ,color:theme.text,fontSize:10}}>{item.discountPercentage} %</Text>
                </View>
            </View>
        </TouchableOpacity>
    )

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Featured Products</Text>

            <FlatList
                data={products}
                renderItem={renderItem}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.columnWrapper}
                scrollEnabled={false}
            />
        </View>
    )
}

export default FeaturedProducts

const useStyles = (theme: any) => {
    return StyleSheet.create({
        section: {
            paddingHorizontal: 15,
            paddingBottom: 10,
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

        card: {
            width: CARD_WIDTH,
            backgroundColor: theme.cardBackground,
            borderRadius: 16,
            marginBottom: 16,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: theme.borderColor,
        },

        image: {
            width: '100%',
            height: 140,
        },

        content: {
            padding: 10,
        },

        title: {
            fontSize: 14,
            fontWeight: '600',
            color: theme.text,
            marginBottom: 6,
        },

        ratingRow: {
            flexDirection: 'row',
            alignItems: 'center',
            marginBottom: 6,
        },

        rating: {
            marginLeft: 4,
            fontSize: 12,
            color: '#5f5f5fff',
        },

        price: {
            fontSize: 15,
            fontWeight: '700',
            color: '#365be2',
        },
    })
}