
export type Employee = {
    id: number;
    employee_id: string;
    first_name: string;
    middle_name: string | null;
    last_name: string;
};

export type User = {
    id: number;
    name: string;
    email: string;
    employee_id: number | null;
    employee: Employee | null;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown;
};

export type Auth = {
    user: User;
};
