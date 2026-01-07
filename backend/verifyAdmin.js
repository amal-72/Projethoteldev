const axios = require('axios');

const API_URL = 'http://localhost:3000';

const verify = async () => {
    try {
        // 1. Login
        console.log('Testing Admin Login...');
        const response = await axios.post(`${API_URL}/auth/login`, {
            email: 'admin@hotel.com',
            password: 'admin123'
        });

        const { token, role } = response.data;
        console.log('✅ Login Successful');
        console.log(`   Role: ${role}`);
        console.log(`   Token: ${token.substring(0, 20)}...`);

        if (role !== 'admin') {
            console.error('❌ Role mismatch! Expected admin, got:', role);
            return;
        }

        // 2. Test Protected Route (Create a dummy room or just check access? GET /rooms is public)
        // Let's try to GET reservations which is protected for admin to see all
        console.log('\nTesting Protected Route (GET /reservations)...');
        try {
            const resRes = await axios.get(`${API_URL}/reservations`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            console.log(`✅ Protected Route Accessed. Found ${resRes.data.length} reservations.`);
        } catch (err) {
            console.error('❌ Failed to access protected route:', err.message);
            if (err.response) console.error('   Status:', err.response.status);
        }

    } catch (error) {
        console.error('❌ Login Failed:', error.message);
        if (error.response) {
            console.error('   Data:', error.response.data);
            console.error('   Status:', error.response.status);
        }
    }
};

verify();
