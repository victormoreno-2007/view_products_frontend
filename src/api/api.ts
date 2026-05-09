import axios from 'axios';


const apiProducts = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

apiProducts.interceptors.request.use((config) => {
    const token = localStorage.getItem('mi_llave_secreta');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
})

export default apiProducts;