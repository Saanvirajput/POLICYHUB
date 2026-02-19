export interface User {
    _id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
    phone?: string;
    gender?: string;
    company?: string;
    createdAt: string;
}

export interface Policy {
    _id: string;
    user: User | string; // Can be populated user object or ID string
    provider: string;
    policyNumber: string;
    type: string;
    premiumAmount: number;
    frequency: string;
    startDate: string;
    nextDueDate: string;
    sumAssured: number;
    status: 'Active' | 'Expired' | 'Lapsed' | 'Grace Period' | 'Pending';
    documentUrl?: string;
    createdAt: string;
}

export interface DashboardStats {
    totalUsers: number;
    totalPolicies: number;
    activePolicies: number;
    pendingPolicies: number;
    complianceRating: number;
}
