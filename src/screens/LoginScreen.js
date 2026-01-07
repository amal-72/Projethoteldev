import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, ImageBackground, Dimensions } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import authService from '../services/authService';
import { useAuth } from '../context/AuthContext';
import { COLORS, SHADOWS } from '../theme/colors';

const { height } = Dimensions.get('window');

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const { signIn, signInWithGoogle } = useAuth();

    const onLoginPressed = async () => {
        if (!email || !password) {
            Alert.alert('Erreur', 'Veuillez remplir tous les champs');
            return;
        }

        setIsLoggingIn(true);
        try {
            await signIn(email, password);
        } catch (error) {
            Alert.alert('❌ Erreur de connexion', error.message || 'Identifiants incorrects');
        } finally {
            setIsLoggingIn(false);
        }
    };

    const onRegisterPressed = () => {
        navigation.navigate('Register');
    };

    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80' }}
            style={styles.backgroundImage}
        >
            <View style={styles.overlay} />
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.root}>
                    <View style={styles.headerContainer}>
                        <Text style={styles.hotelName}>HOTEL SEVEN</Text>
                        <Text style={styles.subtext}>L'excellence à la française</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <Text style={styles.title}>Bienvenue</Text>

                        <CustomInput
                            placeholder="Email"
                            value={email}
                            setValue={setEmail}
                            keyboardType="email-address"
                            style={styles.input}
                        />
                        <CustomInput
                            placeholder="Mot de passe"
                            value={password}
                            setValue={setPassword}
                            secureTextEntry
                            style={styles.input}
                        />

                        <CustomButton
                            title="Se connecter"
                            onPress={onLoginPressed}
                            isLoading={isLoggingIn}
                            bgColor={COLORS.primary}
                            fgColor={COLORS.white}
                        />

                        <CustomButton
                            title="Continuer avec Google"
                            onPress={() => signInWithGoogle().catch(e => Alert.alert('Erreur', e.message))}
                            bgColor={COLORS.white}
                            fgColor={COLORS.secondary}
                        />

                        <CustomButton
                            title="Créer un compte"
                            onPress={onRegisterPressed}
                            type="TERTIARY"
                            fgColor={COLORS.goldLight}
                        />
                    </View>
                </View>
            </ScrollView>
        </ImageBackground>
    );
};

const styles = StyleSheet.create({
    backgroundImage: {
        flex: 1,
        width: '100%',
        height: '100%',
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(10, 25, 47, 0.75)', // Deep Navy Overlay
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    root: {
        alignItems: 'center',
        padding: 20,
    },
    headerContainer: {
        marginBottom: 40,
        alignItems: 'center',
    },
    hotelName: {
        fontSize: 40,
        fontWeight: 'bold',
        color: COLORS.primary, // Gold
        letterSpacing: 3,
        textAlign: 'center',
        fontFamily: 'serif',
    },
    subtext: {
        color: COLORS.white,
        fontSize: 14,
        letterSpacing: 2,
        marginTop: 5,
        textTransform: 'uppercase',
    },
    formContainer: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: 30,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.3)', // Faint gold border
        backdropFilter: 'blur(10px)', // Works on Web
        ...SHADOWS.large,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 20,
        textAlign: 'center',
    },
});

export default LoginScreen;
