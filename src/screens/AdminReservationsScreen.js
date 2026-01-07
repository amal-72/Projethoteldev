import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import reservationService from '../services/reservationService';
import LoadingIndicator from '../components/LoadingIndicator';
import CustomButton from '../components/CustomButton';

const AdminReservationsScreen = ({ navigation }) => {
    const [reservations, setReservations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all'); // all, confirmed, cancelled

    const fetchReservations = async () => {
        setLoading(true);
        try {
            const data = await reservationService.getAllReservations();
            setReservations(data);
        } catch (error) {
            console.log(error);
            Alert.alert('Erreur', 'Impossible de charger les réservations');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReservations();
    }, []);

    const updateStatus = async (id, newStatus) => {
        try {
            await reservationService.updateReservationStatus(id, newStatus);
            fetchReservations();
            Alert.alert('Succès', 'Statut mis à jour');
        } catch (error) {
            Alert.alert('Erreur', 'Impossible de mettre à jour');
        }
    };

    const deleteReservation = async (id) => {
        Alert.alert(
            "Supprimer",
            "Voulez-vous vraiment supprimer cette réservation ?",
            [
                { text: "Non", style: "cancel" },
                {
                    text: "Oui",
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await reservationService.cancelReservation(id);
                            fetchReservations();
                        } catch (error) {
                            Alert.alert('Erreur', "Impossible de supprimer");
                        }
                    }
                }
            ]
        );
    };

    const filteredReservations = filter === 'all'
        ? reservations
        : reservations.filter(r => r.status === filter);

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <View>
                    <Text style={styles.reservationId}>Réservation #{item.id}</Text>
                    <Text style={styles.roomName}>{item.roomName || 'Chambre'}</Text>
                </View>
                <View style={[
                    styles.statusBadge,
                    { backgroundColor: item.status === 'confirmed' ? '#28a745' : '#dc3545' }
                ]}>
                    <Text style={styles.statusText}>{item.status}</Text>
                </View>
            </View>

            <View style={styles.cardBody}>
                <Text style={styles.infoText}>Client ID: {item.userId}</Text>
                <Text style={styles.infoText}>Du: {new Date(item.startDate).toLocaleDateString()}</Text>
                <Text style={styles.infoText}>Au: {new Date(item.endDate).toLocaleDateString()}</Text>
            </View>

            <View style={styles.actions}>
                {item.status === 'confirmed' && (
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.cancelBtn]}
                        onPress={() => updateStatus(item.id, 'cancelled')}
                    >
                        <Text style={styles.actionBtnText}>Annuler</Text>
                    </TouchableOpacity>
                )}
                {item.status === 'cancelled' && (
                    <TouchableOpacity
                        style={[styles.actionBtn, styles.confirmBtn]}
                        onPress={() => updateStatus(item.id, 'confirmed')}
                    >
                        <Text style={styles.actionBtnText}>Confirmer</Text>
                    </TouchableOpacity>
                )}
                <TouchableOpacity
                    style={[styles.actionBtn, styles.deleteBtn]}
                    onPress={() => deleteReservation(item.id)}
                >
                    <Text style={styles.actionBtnText}>Supprimer</Text>
                </TouchableOpacity>
            </View>
        </View>
    );

    if (loading) return <LoadingIndicator />;

    return (
        <View style={styles.container}>
            <View style={styles.filterBar}>
                <TouchableOpacity
                    style={[styles.filterBtn, filter === 'all' && styles.filterBtnActive]}
                    onPress={() => setFilter('all')}
                >
                    <Text style={[styles.filterBtnText, filter === 'all' && styles.filterBtnTextActive]}>
                        Toutes ({reservations.length})
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterBtn, filter === 'confirmed' && styles.filterBtnActive]}
                    onPress={() => setFilter('confirmed')}
                >
                    <Text style={[styles.filterBtnText, filter === 'confirmed' && styles.filterBtnTextActive]}>
                        Confirmées ({reservations.filter(r => r.status === 'confirmed').length})
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.filterBtn, filter === 'cancelled' && styles.filterBtnActive]}
                    onPress={() => setFilter('cancelled')}
                >
                    <Text style={[styles.filterBtnText, filter === 'cancelled' && styles.filterBtnTextActive]}>
                        Annulées ({reservations.filter(r => r.status === 'cancelled').length})
                    </Text>
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredReservations}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Aucune réservation trouvée</Text>
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f7fa',
    },
    filterBar: {
        flexDirection: 'row',
        padding: 15,
        backgroundColor: 'white',
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0',
        gap: 10,
    },
    filterBtn: {
        flex: 1,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 8,
        backgroundColor: '#f0f0f0',
        alignItems: 'center',
    },
    filterBtnActive: {
        backgroundColor: '#3B71F3',
    },
    filterBtnText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
    },
    filterBtnTextActive: {
        color: 'white',
    },
    list: {
        padding: 15,
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12,
    },
    reservationId: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
    },
    roomName: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    statusText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    cardBody: {
        marginBottom: 12,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    infoText: {
        fontSize: 14,
        color: '#666',
        marginBottom: 4,
    },
    actions: {
        flexDirection: 'row',
        gap: 10,
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    confirmBtn: {
        backgroundColor: '#28a745',
    },
    cancelBtn: {
        backgroundColor: '#ffc107',
    },
    deleteBtn: {
        backgroundColor: '#dc3545',
    },
    actionBtnText: {
        color: 'white',
        fontWeight: '600',
        fontSize: 14,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 40,
        fontSize: 16,
        color: '#999',
    },
});

export default AdminReservationsScreen;
