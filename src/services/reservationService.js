import api from '../api/axios';

const createReservation = async (reservationData) => {
    try {
        const response = await api.post('/reservations', reservationData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const getMyReservations = async () => {
    try {
        // Backend should filter by logged in user via token
        const response = await api.get('/reservations');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const getAllReservations = async () => {
    // Admin only - backend checks role
    try {
        const response = await api.get('/reservations');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const updateReservationStatus = async (id, status) => {
    try {
        const response = await api.put(`/reservations/${id}`, { status });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const cancelReservation = async (id) => {
    try {
        const response = await api.delete(`/reservations/${id}`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

export default {
    createReservation,
    getMyReservations,
    getAllReservations,
    updateReservationStatus,
    cancelReservation,
};
