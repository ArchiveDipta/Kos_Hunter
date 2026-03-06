export declare class RegisterSocietyDto {
    name: string;
    email: string;
    password: string;
    phone?: string;
}
export declare class RegisterOwnerDto extends RegisterSocietyDto {
}
export declare class LoginDto {
    email: string;
    password: string;
}
export declare class UpdateProfileDto {
    name?: string;
    phone?: string;
}
export declare class ChangePasswordDto {
    old_password: string;
    new_password: string;
}
