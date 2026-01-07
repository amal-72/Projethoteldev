import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';

import ClientHomeScreen from '../screens/ClientHomeScreen';
import RoomsScreen from '../screens/RoomsScreen';
import RoomDetailsScreen from '../screens/RoomDetailsScreen';
import ReservationsScreen from '../screens/ReservationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

// Nested stack for Rooms to allow detail view inside the tab
const RoomsStack = () => (
    <Stack.Navigator>
        <Stack.Screen name="RoomsList" component={RoomsScreen} options={{ title: 'Nos Chambres' }} />
        <Stack.Screen name="RoomDetails" component={RoomDetailsScreen} options={{ title: 'Détails' }} />
    </Stack.Navigator>
);

const ClientTabs = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={ClientHomeScreen} options={{ title: 'Accueil' }} />
            <Tab.Screen name="Rooms" component={RoomsStack} options={{ title: 'Chambres', headerShown: false }} />
            <Tab.Screen name="Reservations" component={ReservationsScreen} options={{ title: 'Mes Réservations' }} />
        </Tab.Navigator>
    );
};

export default ClientTabs;
