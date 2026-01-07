import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, ImageBackground, StatusBar, TouchableOpacity } from 'react-native';
import reservationService from '../services/reservationService';
import LoadingIndicator from '../components/LoadingIndicator';
import { COLORS, SHADOWS } from '../theme/colors';

const ReservationsScreen = ({ navigation }) => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchReservations = async () => {
        setLoading(true);
        try {
            const data = await reservationService.getMyReservations();
            setReservations(data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            fetchReservations();
        });
        return unsubscribe;
    }, [navigation]);

    const cancelReservation = async (id) => {
        // Confirmer direct pour le web (pas d'Alert)
        try {
            await reservationService.cancelReservation(id);
            fetchReservations();
        } catch (error) {
            console.log('Erreur annulation', error);
        }
    };

    const renderItem = ({ item }) => {
        const isCancelled = item.status === 'cancelled';

        return (
            <View style={[styles.card, isCancelled && styles.cardCancelled]}>
                <View style={styles.cardHeader}>
                    <View>
                        <Text style={styles.reservationId}>RÉSERVATION #{item.id}</Text>
                        <Text style={styles.roomName}>{item.roomName || 'Suite Prestige'}</Text>
                    </View>
                    <View style={[styles.statusBadge, isCancelled && styles.statusBadgeCancelled]}>
                        <Text style={[styles.statusText, isCancelled && styles.statusTextCancelled]}>
                            {item.status === 'confirmed' ? 'CONFIRMÉE' : item.status === 'cancelled' ? 'ANNULÉE' : item.status}
                        </Text>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.detailsRow}>
                    <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>ARRIVÉE</Text>
                        <Text style={styles.detailValue}>{new Date(item.startDate).toLocaleDateString()}</Text>
                    </View>
                    <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>DÉPART</Text>
                        <Text style={styles.detailValue}>{new Date(item.endDate).toLocaleDateString()}</Text>
                    </View>
                    {/* Placeholder for Price if available in future */}
                    {/* <View style={styles.detailItem}>
                        <Text style={styles.detailLabel}>TOTAL</Text>
                        <Text style={styles.detailValue}>450€</Text>
                    </View> */}
                </View>

                {!isCancelled && (
                    <TouchableOpacity
                        style={styles.cancelBtn}
                        onPress={() => cancelReservation(item.id)}
                    >
                        <Text style={styles.cancelBtnText}>ANNULER LE SÉJOUR</Text>
                    </TouchableOpacity>
                )}
            </View>
        );
    };

    if (loading) return <LoadingIndicator />;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />

            {/* Header */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' }}
                style={styles.header}
            >
                <View style={styles.headerOverlay}>
                    <Text style={styles.headerTitle}>MON AGENDA</Text>
                    <Text style={styles.headerSubtitle}>Vos séjours d'exception</Text>
                </View>
            </ImageBackground>

            <FlatList
                data={reservations}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Aucune réservation en cours</Text>
                        <Text style={styles.emptySubtext}>Explorez nos suites pour planifier votre prochain séjour</Text>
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
        height: 150,
        justifyContent: 'center',
    },
    headerOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(10, 25, 47, 0.7)',
        justifyContent: 'center',
        padding: 24,
        paddingTop: 40,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.primary,
        letterSpacing: 2,
        fontFamily: 'serif',
    },
    headerSubtitle: {
        fontSize: 14,
        color: COLORS.white,
        marginTop: 4,
    },
    list: {
        padding: 20,
    },
    card: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        ...SHADOWS.medium,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    cardCancelled: {
        opacity: 0.7,
        borderLeftColor: '#ccc',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    reservationId: {
        fontSize: 10,
        color: COLORS.textLight,
        marginBottom: 2,
        fontWeight: 'bold',
    },
    roomName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.secondary,
        fontFamily: 'serif',
    },
    statusBadge: {
        backgroundColor: 'rgba(212, 175, 55, 0.1)',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 4,
    },
    statusBadgeCancelled: {
        backgroundColor: '#f5f5f5',
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    statusTextCancelled: {
        color: '#999',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 15,
    },
    detailsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    detailItem: {
        flex: 1,
    },
    detailLabel: {
        fontSize: 10,
        color: COLORS.textLight,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    detailValue: {
        fontSize: 14,
        color: COLORS.text,
        fontWeight: '500',
    },
    cancelBtn: {
        alignItems: 'center',
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: COLORS.error,
        borderRadius: 8,
    },
    cancelBtnText: {
        color: COLORS.error,
        fontWeight: 'bold',
        fontSize: 12,
        letterSpacing: 1,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        color: COLORS.secondary,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptySubtext: {
        fontSize: 14,
        color: COLORS.textLight,
        textAlign: 'center',
    },
});

export default ReservationsScreen;
