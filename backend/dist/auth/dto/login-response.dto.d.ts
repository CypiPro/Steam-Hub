export declare class AuthUserDto {
    id: string;
    email: string;
}
export declare class LoginResponseDto {
    accessToken: string;
    user: AuthUserDto;
}
