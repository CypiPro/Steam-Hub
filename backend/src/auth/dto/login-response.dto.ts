import { ApiProperty } from "@nestjs/swagger";

export class AuthUserDto {
    @ApiProperty({
        description: 'Unique user identifier.',
        example: 'a1b2c3d4-e5f6-7890-abcd-123456789012',
    })
    id: string;

    @ApiProperty({
        description: 'User email address.',
        example: 'user@example.com',
    })
    email: string;
}

export class LoginResponseDto {
    @ApiProperty({
        description: 'JWT access token.',
        example: 'eyJhbGciOiJIUzI1NiIs...',
    })
    accessToken: string;

    @ApiProperty({
        description: 'Authenticated user information.',
        type: AuthUserDto,
    })
    user: AuthUserDto;
}