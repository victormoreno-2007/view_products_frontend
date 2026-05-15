import apiProducts from "../../../api/api";

export interface Credentials { 
    email: string,
    password: string,
}
export interface RegisterCredential {
    firstname: string,
    lastName: string,
    email:string,
    password:string
}

export interface AuthResponse {
    token: string
}

async function loginUser(loginCredential: Credentials) {
    const { data } = await apiProducts.post<AuthResponse>('/auth/login', loginCredential)

    return data;
}

export async function register(credentials:RegisterCredential) {
    const {data } = await apiProducts.post('/users', credentials)
    return data;
}

export default loginUser;