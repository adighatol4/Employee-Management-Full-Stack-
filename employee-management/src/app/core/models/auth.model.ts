// Login Request
export interface LoginRequest {
    email: string;
    password: string;
}

// Login Response
export interface LoginResponse {
    token: string;
    role: string;
    fullName: string;
    email: string;
    userId: number;
}

// Signup Request
export interface SignupRequest {
    fullName: string;
    email: string;
    password: string;
    phoneNumber: string;
    designation: string;
    address: string;
    dateOfJoining: string;
    role: string;
    salary: number;
    department: string;
}

// Signup Response
export interface SignupResponse {
    message: string;
    userId: number;
    email: string;
    role: string;
}