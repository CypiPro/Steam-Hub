import { ArgumentMetadata, BadRequestException, PipeTransform } from "@nestjs/common";


export class SteamIdPipe implements PipeTransform {
    transform(value: string, metadata: ArgumentMetadata) : string {
        if (!/^\d{17}$/.test(value)) throw new BadRequestException(
            'SteamID64 must consist of exactly 17 digits'
        );

        return value;
    }
}