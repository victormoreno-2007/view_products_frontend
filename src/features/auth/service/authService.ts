import apiProducts from "../../../api/api";

export interface Credentials { 
    email: string,
    password: string,
}

export interface AuthResponse {
    token: string
}

async function loginUser(loginCredential: Credentials) {
    const { data } = await apiProducts.post<AuthResponse>('/auth/login', loginCredential)

    return data;
}

export default loginUser;