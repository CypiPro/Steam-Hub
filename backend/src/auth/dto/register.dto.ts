import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterDto {
    @ApiProperty({
        example: 'user@example.com',
        format: 'email'
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        example: 'UserP@ssword123',
        minLength: 8,
        maxLength: 64,
        format: 'password'
    })
    @IsString()
    @MinLength(8)
    @MaxLength(64)
    password: string;
}