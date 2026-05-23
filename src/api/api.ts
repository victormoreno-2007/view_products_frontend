import axios from 'axios';


const apiProducts = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});



apiProducts.interceptors.request.use((config) => {
    const isLoginRoute = config.url?.includes('/login') || config.url?.includes('/register');
    const isRegisterRoute = config.url?.includes('/users');
    const token = localStorage.getItem('mi_llave_secreta');
    if (token && !isLoginRoute && !isRegisterRoute) {
     config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    if (error.response && error.response.status === 401) {
        localStorage.removeItem("mi_llave_secreta");
        window.location.href = "/login";
    }
    return Promise.reject(error);
} )

export default apiProducts;