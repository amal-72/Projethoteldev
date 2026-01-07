import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Image, TextInput, Dimensions, StatusBar, ImageBackground } from 'react-native';
import roomService from '../services/roomService';
import LoadingIndicator from '../components/LoadingIndicator';
import { COLORS, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');
const isWeb = width > 768;

const RoomsScreen = ({ navigation }) => {
    const [rooms, setRooms] = useState([]);
    const [filteredRooms, setFilteredRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [priceFilter, setPriceFilter] = useState('all');

    const fetchRooms = async () => {
        try {
            const data = await roomService.getRooms();
            setRooms(data);
            setFilteredRooms(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRooms();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [searchQuery, priceFilter, rooms]);

    const applyFilters = () => {
        let filtered = [...rooms];

        if (searchQuery) {
            filtered = filtered.filter(room =>
                room.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (priceFilter === 'low') {
            filtered = filtered.filter(room => room.price < 100);
        } else if (priceFilter === 'medium') {
            filtered = filtered.filter(room => room.price >= 100 && room.price < 200);
        } else if (priceFilter === 'high') {
            filtered = filtered.filter(room => room.price >= 200);
        }

        setFilteredRooms(filtered);
    };

    const renderRoomCard = ({ item }) => (
        <TouchableOpacity
            style={[styles.card, isWeb && styles.cardWeb]}
            onPress={() => navigation.navigate('RoomDetails', { roomId: item.id })}
            activeOpacity={0.9}
        >
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: item.imageUrl || 'https://via.placeholder.com/400x250' }}
                    style={styles.image}
                />
                <View style={styles.priceBadge}>
                    <Text style={styles.priceText}>{item.price}€</Text>
                    <Text style={styles.priceLabel}>/ nuit</Text>
                </View>
            </View>

            <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                    <Text style={styles.roomName}>{item.name}</Text>
                    <View style={styles.capacityBadge}>
                        <Text style={styles.capacityText}>👥 {item.capacity} PERS</Text>
                    </View>
                </View>

                <Text style={styles.description} numberOfLines={2}>
                    {item.description || 'Une suite élégante conçue pour votre confort absolu.'}
                </Text>

                <View style={styles.cardFooter}>
                    <Text style={styles.viewDetailsText}>VOIR LES DÉTAILS</Text>
                    <Text style={styles.arrowIcon}>→</Text>
                </View>
            </View>
        </TouchableOpacity>
    );

    if (loading) return <LoadingIndicator />;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Header - Compacted */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' }}
                style={styles.header}
            >
                <View style={styles.headerOverlay}>
                    <Text style={styles.headerTitle}>NOS SUITES</Text>
                    <Text style={styles.headerSubtitle}>Luxe & Sérénité</Text>
                </View>
            </ImageBackground>

            {/* Search & Filters - Compacted */}
            <View style={styles.controlsContainer}>
                <View style={styles.searchWrapper}>
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Rechercher une suite..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor={COLORS.textLight}
                    />
                </View>

                <View style={styles.filterContainer}>
                    <TouchableOpacity
                        style={[styles.filterChip, priceFilter === 'all' && styles.filterChipActive]}
                        onPress={() => setPriceFilter('all')}
                    >
                        <Text style={[styles.filterChipText, priceFilter === 'all' && styles.filterChipTextActive]}>Tout</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterChip, priceFilter === 'low' && styles.filterChipActive]}
                        onPress={() => setPriceFilter('low')}
                    >
                        <Text style={[styles.filterChipText, priceFilter === 'low' && styles.filterChipTextActive]}>{'<100€'}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterChip, priceFilter === 'medium' && styles.filterChipActive]}
                        onPress={() => setPriceFilter('medium')}
                    >
                        <Text style={[styles.filterChipText, priceFilter === 'medium' && styles.filterChipTextActive]}>Confort</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.filterChip, priceFilter === 'high' && styles.filterChipActive]}
                        onPress={() => setPriceFilter('high')}
                    >
                        <Text style={[styles.filterChipText, priceFilter === 'high' && styles.filterChipTextActive]}>Prestige</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Rooms Grid */}
            <FlatList
                data={filteredRooms}
                renderItem={renderRoomCard}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.gridContainer}
                numColumns={isWeb ? 2 : 1}
                key={isWeb ? 'web' : 'mobile'}
                refreshing={loading}
                onRefresh={fetchRooms}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Aucune suite disponible</Text>
                        <Text style={styles.emptySubtext}>Veuillez ajuster vos filtres</Text>
                    </View>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        height: 120, // Reduced height
        justifyContent: 'center',
    },
    headerOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(10, 25, 47, 0.7)', // Navy Overlay
        justifyContent: 'center',
        padding: 24,
        paddingTop: 30, // Reduced top padding
    },
    headerTitle: {
        fontSize: 20, // Slightly smaller
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 4,
        letterSpacing: 2,
        fontFamily: 'serif',
    },
    headerSubtitle: {
        fontSize: 12, // Slightly smaller
        color: COLORS.white,
        fontStyle: 'italic',
        opacity: 0.9,
    },
    controlsContainer: {
        backgroundColor: COLORS.white,
        ...SHADOWS.small,
        zIndex: 10,
        flexDirection: 'row', // Row layout for compact search/filter
        alignItems: 'center',
        padding: 10,
        gap: 10,
    },
    searchWrapper: {
        flex: 1,
    },
    searchInput: {
        backgroundColor: '#F3F4F6',
        borderRadius: 8,
        padding: 8, // Compact
        fontSize: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        color: COLORS.text,
        height: 40,
    },
    filterContainer: {
        flexDirection: 'row',
        gap: 5,
    },
    filterChip: {
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 20,
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    filterChipActive: {
        backgroundColor: COLORS.secondary,
        borderColor: COLORS.secondary,
    },
    filterChipText: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.textLight,
    },
    filterChipTextActive: {
        color: COLORS.primary,
    },
    gridContainer: {
        padding: 16,
    },
    card: {
        flex: 1,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
        ...SHADOWS.medium,
        borderWidth: 1, // Added visible border
        borderColor: COLORS.primary, // Gold border
    },
    cardWeb: {
        margin: 10,
        maxWidth: '48%',
    },
    imageContainer: {
        position: 'relative',
    },
    image: {
        width: '100%',
        height: 180, // Reduced height
        backgroundColor: '#eee',
    },
    priceBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: COLORS.primary, // Gold
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 4,
        flexDirection: 'row',
        alignItems: 'baseline',
        ...SHADOWS.small,
    },
    priceText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    priceLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.9)',
        marginLeft: 4,
    },
    cardContent: {
        padding: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    roomName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.secondary,
        letterSpacing: 0.5,
        flex: 1,
    },
    capacityBadge: {
        backgroundColor: COLORS.background,
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 4,
        marginLeft: 10,
    },
    capacityText: {
        fontSize: 9,
        color: COLORS.text,
        fontWeight: 'bold',
    },
    description: {
        fontSize: 13,
        color: COLORS.textLight,
        lineHeight: 18,
        marginBottom: 12,
    },
    cardFooter: {
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    viewDetailsText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: COLORS.secondary,
        letterSpacing: 1,
    },
    arrowIcon: {
        fontSize: 16,
        color: COLORS.primary,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: COLORS.textLight,
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: '#bbb',
    },
});

export default RoomsScreen;
