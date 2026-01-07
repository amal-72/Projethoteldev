import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import AuthStack from './AuthStack';
import ClientTabs from './ClientTabs';
import AdminStack from './AdminStack';
import LoadingIndicator from '../components/LoadingIndicator';

const Stack = createStackNavigator();

import { useAuth } from '../context/AuthContext';

const AppNavigator = () => {
    const { userRole, isLoading } = useAuth();
    console.log("AppNavigator render. Role:", userRole, "Loading:", isLoading);

    if (isLoading) {
        return <LoadingIndicator />;
    }

    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                {userRole === 'admin' ? (
                    <Stack.Screen name="AdminStack" component={AdminStack} />
                ) : userRole === 'client' ? (
                    <Stack.Screen name="ClientTabs" component={ClientTabs} />
                ) : (
                    <Stack.Screen name="AuthStack" component={AuthStack} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
