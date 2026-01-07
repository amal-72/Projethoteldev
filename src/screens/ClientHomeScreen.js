import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ImageBackground, Image } from 'react-native';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { COLORS, SHADOWS } from '../theme/colors';

const ClientHomeScreen = ({ navigation }) => {
    const { signOut } = useAuth();
    const [name, setName] = useState('');

    useEffect(() => {
        setName('Privilégié'); // "Privileged" sounds more luxury than "Client"
    }, []);

    const onLogout = async () => {
        await signOut();
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            {/* Hero Section */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' }}
                style={styles.hero}
            >
                <View style={styles.heroOverlay}>
                    <Text style={styles.hotelBrand}>HOTEL SEVEN</Text>
                    <Text style={styles.greeting}>Ravi de vous revoir, {name}</Text>
                    <Text style={styles.heroSubtitle}>L'élégance et le confort, réinventés pour vous.</Text>
                </View>
            </ImageBackground>

            {/* Hotel Description / "Philosophy" */}
            <View style={styles.aboutSection}>
                <Text style={styles.sectionTitle}>Notre Philosophie</Text>
                <Text style={styles.aboutText}>
                    Niché au cœur de la ville, l'Hôtel Seven incarne le luxe discret et le raffinement intemporel.
                    Nous avons conçu chaque espace pour offrir une expérience sensorielle unique, mêlant architecture moderne, matériaux nobles et service d'exception.
                </Text>
                <View style={styles.badgeRow}>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>⭐ 5 Étoiles</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>🏆 Excellence</Text>
                    </View>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>🍸 Spa & Bar</Text>
                    </View>
                </View>
            </View>

            {/* Services Section */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Nos Équipements & Services</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.servicesScroll}>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>📶</Text>
                        </View>
                        <Text style={styles.serviceTitle}>WiFi Gratuit</Text>
                        <Text style={styles.serviceDesc}>Haut débit fibre</Text>
                    </View>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>🛎️</Text>
                        </View>
                        <Text style={styles.serviceTitle}>Réception 24/7</Text>
                        <Text style={styles.serviceDesc}>Toujours disponible</Text>
                    </View>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>❄️</Text>
                        </View>
                        <Text style={styles.serviceTitle}>Climatisation</Text>
                        <Text style={styles.serviceDesc}>Contrôle individuel</Text>
                    </View>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>📺</Text>
                        </View>
                        <Text style={styles.serviceTitle}>Smart TV</Text>
                        <Text style={styles.serviceDesc}>Netflix & Canal+</Text>
                    </View>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>🔒</Text>
                        </View>
                        <Text style={styles.serviceTitle}>Coffre-fort</Text>
                        <Text style={styles.serviceDesc}>Sécurité maximale</Text>
                    </View>
                    <View style={styles.serviceCard}>
                        <View style={styles.serviceIconContainer}>
                            <Text style={styles.serviceIcon}>🧳</Text>
                        </View>
                        <Text style={styles.serviceTitle}>Bagagerie</Text>
                        <Text style={styles.serviceDesc}>Service gratuit</Text>
                    </View>
                </ScrollView>
            </View>

            {/* Quick Actions */}
            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Votre Séjour</Text>
                <View style={styles.actionsGrid}>
                    <TouchableOpacity
                        style={[styles.actionCard, styles.cardGold]}
                        onPress={() => navigation.navigate('Rooms')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.iconCircle}>
                            <Text style={styles.actionIcon}>🛎️</Text>
                        </View>
                        <Text style={styles.actionTitle}>Nos Suites</Text>
                        <Text style={styles.actionSubtitle}>Découvrez nos chambres d'exception</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.actionCard, styles.cardNavy]}
                        onPress={() => navigation.navigate('Reservations')}
                        activeOpacity={0.9}
                    >
                        <View style={styles.iconCircle}>
                            <Text style={styles.actionIcon}>📅</Text>
                        </View>
                        <Text style={[styles.actionTitle, { color: COLORS.white }]}>Mon Agenda</Text>
                        <Text style={[styles.actionSubtitle, { color: COLORS.textLight }]}>Gérez vos réservations</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* Logout */}
            <View style={styles.logoutSection}>
                <CustomButton
                    title="Se déconnecter"
                    onPress={onLogout}
                    type="TERTIARY"
                    fgColor={COLORS.error}
                />
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    content: {
        paddingBottom: 40,
    },
    hero: {
        height: 300,
        justifyContent: 'flex-end',
    },
    heroOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(10, 25, 47, 0.6)',
        justifyContent: 'center',
        padding: 30,
    },
    hotelBrand: {
        color: COLORS.primary,
        fontSize: 14,
        fontWeight: 'bold',
        letterSpacing: 3,
        marginBottom: 10,
        textTransform: 'uppercase',
    },
    greeting: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.white,
        fontFamily: 'serif',
        marginBottom: 10,
    },
    heroSubtitle: {
        fontSize: 16,
        color: '#E0E0E0',
        lineHeight: 24,
        maxWidth: '80%',
    },
    aboutSection: {
        padding: 24,
        backgroundColor: COLORS.white,
        marginTop: -30,
        marginHorizontal: 20,
        borderRadius: 16,
        ...SHADOWS.medium,
        marginBottom: 10,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 15, // increased margin
        fontFamily: 'serif',
    },
    aboutText: {
        fontSize: 15,
        color: COLORS.text,
        lineHeight: 24,
        marginBottom: 16,
    },
    badgeRow: {
        flexDirection: 'row',
        gap: 10,
        flexWrap: 'wrap',
    },
    badge: {
        backgroundColor: COLORS.background,
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    badgeText: {
        color: COLORS.secondary,
        fontWeight: '600',
        fontSize: 12,
    },
    section: {
        padding: 20,
    },
    /* Services Styles */
    servicesScroll: {
        gap: 15,
        paddingRight: 20,
    },
    serviceCard: {
        backgroundColor: COLORS.white,
        padding: 15,
        borderRadius: 16,
        width: 140,
        alignItems: 'center',
        ...SHADOWS.small,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    serviceIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    serviceIcon: {
        fontSize: 24,
    },
    serviceTitle: {
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 4,
        textAlign: 'center',
    },
    serviceDesc: {
        fontSize: 11,
        color: COLORS.textLight,
        textAlign: 'center',
    },
    /* Actions Styles */
    actionsGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    actionCard: {
        flex: 1,
        padding: 24,
        borderRadius: 20,
        alignItems: 'flex-start',
        ...SHADOWS.small,
        height: 180,
        justifyContent: 'space-between',
    },
    cardGold: {
        backgroundColor: COLORS.white,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    cardNavy: {
        backgroundColor: COLORS.secondary,
        borderLeftWidth: 4,
        borderLeftColor: COLORS.primary,
    },
    iconCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: 'rgba(212, 175, 55, 0.1)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    actionIcon: {
        fontSize: 24,
    },
    actionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.secondary,
        marginBottom: 4,
    },
    actionSubtitle: {
        fontSize: 13,
        color: '#666',
    },
    logoutSection: {
        padding: 20,
        paddingTop: 0,
    },
});

export default ClientHomeScreen;
