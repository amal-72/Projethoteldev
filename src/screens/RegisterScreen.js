import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, ScrollView, ImageBackground } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { useAuth } from '../context/AuthContext';
import { COLORS, SHADOWS } from '../theme/colors';

const RegisterScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordRepeat, setPasswordRepeat] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { signUp, signInWithGoogle } = useAuth();

    const onRegisterPressed = async () => {
        if (!name || !email || !password) {
            Alert.alert('❌ Erreur', 'Veuillez remplir tous les champs');
            return;
        }
        if (password !== passwordRepeat) {
            Alert.alert('❌ Erreur', 'Les mots de passe ne correspondent pas');
            return;
        }
        if (password.length < 6) {
            Alert.alert('❌ Erreur', 'Le mot de passe doit contenir au moins 6 caractères');
            return;
        }

        setIsLoading(true);
        try {
            const data = await signUp(name, email, password);
            Alert.alert(
                data.role === 'admin' ? '👑 Admin Crée !' : '🎉 Inscription réussie !',
                `Bienvenue ${name} ! Votre compte ${data.role === 'admin' ? 'Administrateur' : 'Client'} a été créé.\n\nConnectez-vous maintenant.`,
                [{
                    text: 'Se connecter',
                    onPress: () => navigation.navigate('Login')
                }]
            );
        } catch (error) {
            Alert.alert('❌ Erreur d\'inscription', error.message || 'Une erreur est survenue');
        } finally {
            setIsLoading(false);
        }
    };

    const onSignInPressed = () => {
        navigation.navigate('Login');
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
                        <Text style={styles.hotelName}>Rejoignez-nous</Text>
                        <Text style={styles.subtext}>Créez votre compte privilégié</Text>
                    </View>

                    <View style={styles.formContainer}>
                        <CustomInput
                            placeholder="Nom complet"
                            value={name}
                            setValue={setName}
                        />
                        <CustomInput
                            placeholder="Email"
                            value={email}
                            setValue={setEmail}
                            keyboardType="email-address"
                        />
                        <CustomInput
                            placeholder="Mot de passe"
                            value={password}
                            setValue={setPassword}
                            secureTextEntry
                        />
                        <CustomInput
                            placeholder="Confirmer le mot de passe"
                            value={passwordRepeat}
                            setValue={setPasswordRepeat}
                            secureTextEntry
                        />

                        <CustomButton
                            title="S'inscrire"
                            onPress={onRegisterPressed}
                            isLoading={isLoading}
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
                            title="J'ai déjà un compte"
                            onPress={onSignInPressed}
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
        backgroundColor: 'rgba(10, 25, 47, 0.85)', // Slightly darker for readability
    },
    container: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingVertical: 40,
    },
    root: {
        alignItems: 'center',
        padding: 20,
    },
    headerContainer: {
        marginBottom: 30,
        alignItems: 'center',
    },
    hotelName: {
        fontSize: 32,
        fontWeight: 'bold',
        color: COLORS.primary,
        fontFamily: 'serif',
        marginBottom: 5,
    },
    subtext: {
        color: COLORS.white,
        fontSize: 14,
        letterSpacing: 1,
    },
    formContainer: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        padding: 30,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(212, 175, 55, 0.2)',
        ...SHADOWS.large,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 20,
    },
});

export default RegisterScreen;
