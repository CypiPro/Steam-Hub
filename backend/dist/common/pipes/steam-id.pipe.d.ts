import { ArgumentMetadata, PipeTransform } from "@nestjs/common";
export declare class SteamIdPipe implements PipeTransform {
    transform(value: string, metadata: ArgumentMetadata): string;
}
