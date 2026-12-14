import { ApiProperty } from "@nestjs/swagger";

export class GetUserResponseDto {
    @ApiProperty({
        description: "User email address",
        examples: [],
        type: String
    })
    email: string;

    @ApiProperty({
        description: "User account group list",
        examples: [],
        type: [Object]
    })
    accountGroups: object[];

    @ApiProperty({
        description: "User steam account list",
        examples: [],
        type: [Object]
    })
    steamAccounts: object[];

    @ApiProperty({
        description: "User account creation date",
        example: [],
        type: Date
    })
    createdAt: Date;
}