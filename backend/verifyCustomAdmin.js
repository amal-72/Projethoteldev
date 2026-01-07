const axios = require('axios');

const API_URL = 'http://localhost:3000';

const verifyCustom = async () => {
    try {
        console.log('Testing Custom Admin Login...');
        const response = await axios.post(`${API_URL}/auth/login`, {
            email: 'amaljawhari72@gmail.com',
            password: 'amal1234'
        });

        const { token, role } = response.data;
        console.log('✅ Login Successful');
        console.log(`   Role: ${role}`);

        if (role !== 'admin') {
            console.error('❌ Role mismatch! Expected admin, got:', role);
        } else {
            console.log('🎉 Admin access confirmed');
        }

    } catch (error) {
        console.error('❌ Login Failed:', error.message);
        if (error.response) {
            console.error('   Data:', error.response.data);
        }
    }
};

verifyCustom();
