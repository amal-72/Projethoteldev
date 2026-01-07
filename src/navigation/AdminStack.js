import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AdminHomeScreen from '../screens/AdminHomeScreen';
import AddEditRoomScreen from '../screens/AddEditRoomScreen';
import AdminReservationsScreen from '../screens/AdminReservationsScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Stack for Room Management
const RoomsStack = () => (
    <Stack.Navigator>
        <Stack.Screen name="RoomsList" component={AdminHomeScreen} options={{ title: 'Gestion des Chambres' }} />
        <Stack.Screen name="AddEditRoom" component={AddEditRoomScreen} options={{ title: 'Chambre' }} />
    </Stack.Navigator>
);

// Main Admin Tabs
const AdminStack = () => {
    return (
        <Tab.Navigator>
            <Tab.Screen
                name="RoomsManagement"
                component={RoomsStack}
                options={{ title: 'Chambres', headerShown: false }}
            />
            <Tab.Screen
                name="ReservationsManagement"
                component={AdminReservationsScreen}
                options={{ title: 'Réservations' }}
            />
        </Tab.Navigator>
    );
};

export default AdminStack;
