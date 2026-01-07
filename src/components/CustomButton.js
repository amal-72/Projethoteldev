import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';

const CustomButton = ({ title, onPress, isLoading, type = 'PRIMARY' }) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[styles.container, styles[`container_${type}`]]}
            disabled={isLoading}
        >
            {isLoading ? (
                <ActivityIndicator color="white" />
            ) : (
                <Text style={[styles.text, styles[`text_${type}`]]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        padding: 15,
        marginVertical: 5,
        alignItems: 'center',
        borderRadius: 5,
    },
    container_PRIMARY: {
        backgroundColor: '#3B71F3',
    },
    container_SECONDARY: {
        borderColor: '#3B71F3',
        borderWidth: 2,
    },
    container_TERTIARY: {
        backgroundColor: 'transparent',
    },
    container_DANGER: {
        backgroundColor: '#dc3545',
    },
    text: {
        fontWeight: 'bold',
        color: 'white',
    },
    text_SECONDARY: {
        color: '#3B71F3',
    },
    text_TERTIARY: {
        color: 'gray',
    },
});

export default CustomButton;
