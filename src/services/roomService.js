import api from '../api/axios';

const getRooms = async () => {
    try {
        const response = await api.get('/rooms');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const getRoomById = async (id) => {
    try {
        // Assuming the backend supports retrieving a single room
        // If not, we might need to filter from getRooms, but usually REST has this.
        // However the prompt list of API endpoints didn't explicitly list GET /rooms/:id
        // But "Voir le détail d’une chambre" implies we need data. 
        // If the list API returns full details, we can use that. 
        // For now I will assume we might need to fetch it or pass it from navigationParams.
        // I'll add a fetch just in case, or default to filtering on client if backend lacks it.
        // Based on standard REST:
        const response = await api.get(`/rooms/${id}`);
        return response.data;
    } catch (error) {
        // If 404, maybe fallback or just throw
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const createRoom = async (roomData) => {
    try {
        const response = await api.post('/rooms', roomData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const updateRoom = async (id, roomData) => {
    try {
        const response = await api.put(`/rooms/${id}`, roomData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

const deleteRoom = async (id) => {
    try {
        const response = await api.delete(`/rooms/${id}`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};

export default {
    getRooms,
    getRoomById,
    createRoom,
    updateRoom,
    deleteRoom,
};
