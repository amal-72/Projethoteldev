import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import roomService from '../services/roomService';

const AddEditRoomScreen = ({ route, navigation }) => {
    const roomToEdit = route.params?.room;
    const isEditMode = !!roomToEdit;

    const [name, setName] = useState(isEditMode ? roomToEdit.name : '');
    const [price, setPrice] = useState(isEditMode ? String(roomToEdit.price) : '');
    const [capacity, setCapacity] = useState(isEditMode ? String(roomToEdit.capacity) : '');
    const [description, setDescription] = useState(isEditMode ? roomToEdit.description : '');
    const [imageUrl, setImageUrl] = useState(isEditMode ? roomToEdit.imageUrl : '');
    const [loading, setLoading] = useState(false);

    const onSubmit = async () => {
        if (!name || !price || !capacity) {
            Alert.alert('Erreur', 'Veuillez remplir les champs obligatoires');
            return;
        }

        setLoading(true);
        const roomData = {
            name,
            price: parseFloat(price),
            capacity: parseInt(capacity, 10),
            description,
            imageUrl,
        };

        try {
            if (isEditMode) {
                await roomService.updateRoom(roomToEdit.id, roomData);
                Alert.alert('Succès', 'Chambre modifiée');
            } else {
                await roomService.createRoom(roomData);
                Alert.alert('Succès', 'Chambre créée');
            }
            navigation.goBack();
        } catch (error) {
            Alert.alert('Erreur', "Opération échouée");
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>{isEditMode ? 'Modifier Chambre' : 'Ajouter Chambre'}</Text>

            <CustomInput placeholder="Nom" value={name} setValue={setName} />
            <CustomInput placeholder="Prix" value={price} setValue={setPrice} keyboardType="numeric" />
            <CustomInput placeholder="Capacité" value={capacity} setValue={setCapacity} keyboardType="numeric" />
            <CustomInput placeholder="Description" value={description} setValue={setDescription} />
            <CustomInput placeholder="URL Image" value={imageUrl} setValue={setImageUrl} />

            <CustomButton
                title={isEditMode ? "Mettre à jour" : "Créer"}
                onPress={onSubmit}
                isLoading={loading}
            />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 20,
        backgroundColor: 'white',
        flexGrow: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
});

export default AddEditRoomScreen;
