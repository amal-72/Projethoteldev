import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Alert, TouchableOpacity, TextInput, Image, StatusBar } from 'react-native';
import CustomButton from '../components/CustomButton';
import roomService from '../services/roomService';
import authService from '../services/authService';
import LoadingIndicator from '../components/LoadingIndicator';
import { useIsFocused } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { COLORS, SHADOWS } from '../theme/colors';

const AdminHomeScreen = ({ navigation }) => {
    const { signOut } = useAuth();
    const [rooms, setRooms] = useState([]);
    const [filteredRooms, setFilteredRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [priceFilter, setPriceFilter] = useState('all'); // all, low, medium, high
    const isFocused = useIsFocused();

    const fetchRooms = async () => {
        setLoading(true);
        try {
            const data = await roomService.getRooms();
            setRooms(data);
            setFilteredRooms(data);
        } catch (error) {
            console.log(error);
            Alert.alert("Erreur", "Impossible de charger les chambres.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isFocused) {
            fetchRooms();
        }
    }, [isFocused]);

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

    const onDeleteRoom = (id) => {
        Alert.alert(
            "Supprimer",
            "Voulez-vous vraiment supprimer cette chambre ?",
            [
                { text: "Non", style: "cancel" },
                {
                    text: "Oui",
                    style: 'destructive',
                    onPress: async () => {
                        await roomService.deleteRoom(id);
                        fetchRooms();
                    }
                }
            ]
        );
    };

    const onLogout = async () => {
        await signOut();
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <Image
                source={{ uri: item.imageUrl || 'https://via.placeholder.com/400x300' }}
                style={styles.cardImage}
            />
            <View style={styles.cardOverlay}>
                <View style={styles.priceTag}>
                    <Text style={styles.priceText}>{item.price}€</Text>
                </View>
            </View>

            <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                    <Text style={styles.roomName}>{item.name}</Text>
                    <View style={styles.capacityBadge}>
                        <Text style={styles.capacityText}>{item.capacity} PERS</Text>
                    </View>
                </View>

                <Text style={styles.roomDescription} numberOfLines={2}>
                    {item.description || 'Description non disponible'}
                </Text>

                <View style={styles.actions}>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.editBtn]}
                        onPress={() => navigation.navigate('AddEditRoom', { room: item })}
                    >
                        <Text style={styles.actionBtnText}>EDITER</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.deleteBtn]}
                        onPress={() => onDeleteRoom(item.id)}
                    >
                        <Text style={[styles.actionBtnText, { color: COLORS.error }]}>SUPPRIMER</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.secondary} />

            {/* Admin Header - Compacted */}
            <View style={styles.adminHeader}>
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                    <View>
                        <Text style={styles.headerTitle}>ADMIN DASHBOARD</Text>
                        <Text style={styles.headerSubtitle}>{rooms.length} Chambres</Text>
                    </View>
                    <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
                        <Text style={styles.logoutText}>Sortie</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Combined Search & Filters - Compacted */}
            <View style={styles.controlsSection}>
                <TextInput
                    style={styles.searchInput}
                    placeholder="🔍 Rechercher..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#999"
                />

                <View style={styles.filterBar}>
                    {['all', 'low', 'medium', 'high'].map(filter => (
                        <TouchableOpacity
                            key={filter}
                            style={[styles.filterBtn, priceFilter === filter && styles.filterBtnActive]}
                            onPress={() => setPriceFilter(filter)}
                        >
                            <Text style={[styles.filterBtnText, priceFilter === filter && styles.filterBtnTextActive]}>
                                {filter === 'all' ? 'Tout' : filter === 'low' ? '<100' : filter === 'medium' ? '100-200' : '>200'}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            {loading ? <LoadingIndicator /> : (
                <FlatList
                    data={filteredRooms}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={styles.list}
                    ListHeaderComponent={
                        <CustomButton
                            title="+ NOUVELLE CHAMBRE"
                            onPress={() => navigation.navigate('AddEditRoom')}
                            bgColor={COLORS.primary}
                            fgColor={COLORS.white}
                            style={{ marginBottom: 15, height: 45 }}
                        />
                    }
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Aucune chambre disponible</Text>
                    }
                />
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    adminHeader: {
        backgroundColor: COLORS.secondary,
        padding: 15, // Reduced padding
        paddingTop: 40, // Reduced top padding
    },
    headerTitle: {
        color: COLORS.primary,
        fontSize: 18, // Slightly smaller
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    headerSubtitle: {
        color: COLORS.textLight,
        fontSize: 11,
        marginTop: 2,
    },
    logoutBtn: {
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        borderRadius: 4,
    },
    logoutText: {
        color: COLORS.white,
        fontSize: 11,
    },
    controlsSection: {
        backgroundColor: COLORS.white,
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
    },
    searchInput: {
        flex: 1,
        backgroundColor: COLORS.background,
        borderRadius: 8,
        padding: 8, // Compact padding
        fontSize: 14,
        borderWidth: 1,
        borderColor: COLORS.border,
        height: 40,
    },
    filterBar: {
        flexDirection: 'row',
        gap: 5,
    },
    filterBtn: {
        paddingVertical: 6,
        paddingHorizontal: 10,
        borderRadius: 15,
        backgroundColor: COLORS.background,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    filterBtnActive: {
        backgroundColor: COLORS.secondary,
        borderColor: COLORS.secondary,
    },
    filterBtnText: {
        fontSize: 11,
        color: COLORS.textLight,
        fontWeight: '600',
    },
    filterBtnTextActive: {
        color: COLORS.primary,
    },
    list: {
        padding: 15,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        marginBottom: 20,
        overflow: 'hidden',
        ...SHADOWS.medium,
        borderWidth: 1, // Added visible border
        borderColor: COLORS.primary, // Gold border for visibility/frame
    },
    cardImage: {
        width: '100%',
        height: 180, // Slightly reduced height
        backgroundColor: '#eee',
    },
    cardOverlay: {
        position: 'absolute',
        top: 15,
        right: 15,
    },
    priceTag: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 4,
    },
    priceText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: 14,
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
    },
    capacityBadge: {
        backgroundColor: COLORS.background,
        paddingHorizontal: 6,
        paddingVertical: 3,
        borderRadius: 4,
    },
    capacityText: {
        color: COLORS.textLight,
        fontSize: 9,
        fontWeight: 'bold',
    },
    roomDescription: {
        fontSize: 13,
        color: COLORS.text,
        lineHeight: 18,
        marginBottom: 15,
    },
    actions: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 10,
    },
    actionBtn: {
        flex: 1,
        alignItems: 'center',
        paddingVertical: 8,
    },
    editBtn: {
        borderRightWidth: 1,
        borderRightColor: COLORS.border,
    },
    deleteBtn: {},
    actionBtnText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: COLORS.secondary,
        letterSpacing: 1,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        color: COLORS.textLight,
    },
});

export default AdminHomeScreen;
