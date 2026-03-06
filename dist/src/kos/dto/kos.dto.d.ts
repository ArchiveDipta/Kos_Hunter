export declare class CreateKosDto {
    name: string;
    address: string;
    price_per_month: number;
    gender: 'male' | 'female' | 'all';
    description?: string;
    fasilities?: string | string[];
}
export declare class UpdateKosDto {
    name?: string;
    address?: string;
    price_per_month?: number;
    gender?: 'male' | 'female' | 'all';
    description?: string;
    is_available?: boolean;
}
export declare class FilterKosDto {
    gender?: 'male' | 'female' | 'all';
    search?: string;
}
