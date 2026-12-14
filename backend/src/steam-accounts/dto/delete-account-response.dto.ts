import { ApiProperty } from "@nestjs/swagger";

export class DeleteAccountResponseDto {
    @ApiProperty({
        description: "Email address of the deleted user account.",
        examples: [],
        type: String
    })
    email: string;

    @ApiProperty({
        description: "Deleted accounts creation date.",
        examples: [],
        type: Date
    })
    createdAt: Date;
}