import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, Alert, ScrollView, TouchableOpacity, Dimensions, TextInput, StatusBar } from 'react-native';
import roomService from '../services/roomService';
import reservationService from '../services/reservationService';
import LoadingIndicator from '../components/LoadingIndicator';
import CustomButton from '../components/CustomButton';
import { COLORS, SHADOWS } from '../theme/colors';

const { width } = Dimensions.get('window');

const RoomDetailsScreen = ({ route, navigation }) => {
    const { roomId } = route.params;
    const [room, setRoom] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingLoading, setBookingLoading] = useState(false);

    // Payment State
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');

    useEffect(() => {
        const fetchRoom = async () => {
            try {
                const data = await roomService.getRoomById(roomId);
                setRoom(data);
            } catch (error) {
                Alert.alert('Erreur', 'Impossible de charger les détails de la chambre');
                navigation.goBack();
            } finally {
                setLoading(false);
            }
        };
        fetchRoom();
    }, [roomId]);

    const processPayment = async () => {
        // Basic Validation - keep it simple for now
        if (cardNumber.length !== 16 || isNaN(cardNumber)) {
            console.log('Erreur: Numéro de carte invalide');
            return;
        }
        // if (expiryDate.length !== 5 || !expiryDate.includes('/')) {
        //     console.log('Erreur: Date invalide');
        //     return;
        // }
        // if (cvv.length !== 3 || isNaN(cvv)) {
        //     console.log('Erreur: CVV invalide');
        //     return;
        // }

        setShowPaymentModal(false);
        setBookingLoading(true);

        try {
            const reservationData = {
                roomId: room.id,
                startDate: new Date().toISOString(),
                endDate: new Date(Date.now() + 86400000).toISOString(),
            };
            await reservationService.createReservation(reservationData);

            // Web Alert workaround - or just navigate
            console.log('Reservation confirmée');
            navigation.navigate('Reservations');

        } catch (error) {
            console.log('Erreur réservation', error);
        } finally {
            setBookingLoading(false);
            setCardNumber('');
            setExpiryDate('');
            setCvv('');
        }
    };

    const onBookPressed = async () => {
        setShowPaymentModal(true);
    };

    if (loading) return <LoadingIndicator />;
    if (!room) return null;

    return (
        <View style={styles.mainContainer}>
            <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Hero Image */}
                <View style={styles.heroContainer}>
                    <Image
                        source={{ uri: room.imageUrl || 'https://via.placeholder.com/400x300' }}
                        style={styles.heroImage}
                    />
                    <View style={styles.heroOverlay}>
                        <View style={styles.topBadges}>
                            <View style={styles.capacityBadge}>
                                <Text style={styles.capacityText}>👥 {room.capacity} PERSONNES</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Content */}
                <View style={styles.contentContainer}>
                    <View style={styles.headerSection}>
                        <Text style={styles.title}>{room.name}</Text>
                        <Text style={styles.price}>{room.price}€ <Text style={styles.priceLabel}>/ nuit</Text></Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Description</Text>
                        <Text style={styles.description}>
                            {room.description || "Cette suite d'exception incarne le summum du raffinement. Profitez d'un espace généreux, d'un mobilier design et d'une vue imprenable."}
                        </Text>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Équipements de luxe</Text>
                        <View style={styles.featuresGrid}>
                            <View style={styles.featureItem}>
                                <Text>🛏️ Lit King Size</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <Text>🛁 Bain à remous</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <Text>📺 TV 4K</Text>
                            </View>
                            <View style={styles.featureItem}>
                                <Text>🍸 Minibar</Text>
                            </View>
                        </View>
                    </View>

                    {/* Check-in / Check-out placeholder */}
                    <View style={styles.infoBox}>
                        <View>
                            <Text style={styles.infoLabel}>Arrivée</Text>
                            <Text style={styles.infoValue}>15:00</Text>
                        </View>
                        <View style={styles.verticalLine} />
                        <View>
                            <Text style={styles.infoLabel}>Départ</Text>
                            <Text style={styles.infoValue}>11:00</Text>
                        </View>
                    </View>

                </View>

                {/* Footer Spacer */}
                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Fixed Bottom Button */}
            <View style={styles.bottomBar}>
                <View>
                    <Text style={styles.totalLabel}>Total pour 1 nuit</Text>
                    <Text style={styles.totalPrice}>{room.price}€</Text>
                </View>
                <CustomButton
                    title="RÉSERVER"
                    onPress={onBookPressed}
                    isLoading={bookingLoading}
                    bgColor={COLORS.secondary}
                    fgColor={COLORS.primary}
                    style={{ width: 160, borderRadius: 10 }}
                />
            </View>

            {/* Payment Overlay */}
            {showPaymentModal && (
                <View style={styles.overlayContainer}>
                    <View style={styles.overlayContent}>
                        <View style={styles.overlayHeader}>
                            <Text style={styles.modalTitle}>Paiement Sécurisé</Text>
                            <Text style={styles.secureIcon}>🔒</Text>
                        </View>

                        <Text style={styles.modalSubtitle}>Total à régler : <Text style={{ color: COLORS.secondary, fontWeight: 'bold' }}>{room.price}€</Text></Text>

                        <Text style={styles.label}>Numéro de Carte Premium</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="0000 0000 0000 0000"
                            placeholderTextColor="#999"
                            keyboardType="numeric"
                            maxLength={16}
                            value={cardNumber}
                            onChangeText={setCardNumber}
                        />

                        <View style={styles.row}>
                            <View style={styles.col}>
                                <Text style={styles.label}>Expiration</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="MM/YY"
                                    placeholderTextColor="#999"
                                    maxLength={5}
                                    value={expiryDate}
                                    onChangeText={setExpiryDate}
                                />
                            </View>
                            <View style={styles.col}>
                                <Text style={styles.label}>CVV</Text>
                                <TextInput
                                    style={styles.input}
                                    placeholder="123"
                                    placeholderTextColor="#999"
                                    keyboardType="numeric"
                                    maxLength={3}
                                    value={cvv}
                                    onChangeText={setCvv}
                                />
                            </View>
                        </View>

                        <CustomButton
                            title={`CONFIRMER ${room.price}€`}
                            onPress={processPayment}
                            isLoading={bookingLoading}
                            bgColor={COLORS.primary}
                            fgColor={COLORS.white}
                        />

                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setShowPaymentModal(false)}
                        >
                            <Text style={styles.closeButtonText}>Annuler</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    container: {
        flex: 1,
    },
    heroContainer: {
        height: 350,
        position: 'relative',
    },
    heroImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.2)',
        padding: 24,
        justifyContent: 'flex-start',
        paddingTop: 60,
    },
    topBadges: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
    },
    capacityBadge: {
        backgroundColor: 'rgba(10, 25, 47, 0.8)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    capacityText: {
        color: COLORS.primary,
        fontSize: 12,
        fontWeight: 'bold',
    },
    contentContainer: {
        marginTop: -30,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        backgroundColor: COLORS.background,
        padding: 24,
        minHeight: 500,
    },
    headerSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 20,
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: COLORS.secondary,
        flex: 1,
        fontFamily: 'serif',
    },
    price: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    priceLabel: {
        fontSize: 14,
        color: COLORS.textLight,
        fontWeight: 'normal',
    },
    divider: {
        height: 1,
        backgroundColor: COLORS.border,
        marginVertical: 20,
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 12,
    },
    description: {
        fontSize: 15,
        color: COLORS.text,
        lineHeight: 24,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    featureItem: {
        backgroundColor: COLORS.white,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    infoBox: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 16,
        marginTop: 10,
        ...SHADOWS.small,
    },
    infoLabel: {
        fontSize: 12,
        color: COLORS.textLight,
        textAlign: 'center',
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.secondary,
    },
    verticalLine: {
        width: 1,
        height: 30,
        backgroundColor: COLORS.border,
    },
    bottomBar: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: COLORS.white,
        padding: 20,
        paddingBottom: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        ...SHADOWS.large,
    },
    totalLabel: {
        fontSize: 12,
        color: COLORS.textLight,
    },
    totalPrice: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.secondary,
    },
    /* Overlay */
    overlayContainer: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(10, 25, 47, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 2000,
        padding: 20,
    },
    overlayContent: {
        backgroundColor: COLORS.white,
        borderRadius: 24,
        padding: 24,
        width: '100%',
        maxWidth: 380,
        ...SHADOWS.large,
    },
    overlayHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginRight: 8,
    },
    secureIcon: {
        fontSize: 20,
    },
    modalSubtitle: {
        fontSize: 14,
        color: COLORS.textLight,
        textAlign: 'center',
        marginBottom: 24,
    },
    label: {
        fontSize: 12,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 6,
        textTransform: 'uppercase',
        letterSpacing: 1,
    },
    input: {
        backgroundColor: '#F3F4F6',
        borderRadius: 12,
        padding: 14,
        marginBottom: 16,
        fontSize: 16,
        borderWidth: 1,
        borderColor: COLORS.border,
        color: COLORS.text,
    },
    row: {
        flexDirection: 'row',
        gap: 16,
    },
    col: {
        flex: 1,
    },
    closeButton: {
        marginTop: 16,
        alignItems: 'center',
        padding: 12,
    },
    closeButtonText: {
        color: COLORS.textLight,
        fontSize: 14,
        fontWeight: '600',
    },
});

export default RoomDetailsScreen;
