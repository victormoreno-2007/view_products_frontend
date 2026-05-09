export type UserRole = 'ADMIN' | 'USER';

export interface User {
    id: String;
    firstName:String;
    lastName:String;
    email:String;
    role: UserRole;
}