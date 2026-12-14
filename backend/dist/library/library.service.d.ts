import { GetLibraryResultsDto } from './dto/get-library-results.dto';
import { SteamApiService } from '../steam-api/steam-api.service';
export declare class LibraryService {
    private readonly steamApi;
    constructor(steamApi: SteamApiService);
    getLibrary(steamIds: string[], include_played_free_games: boolean, include_family_licenses: boolean, include_all_free_games: boolean, limit?: number, offset?: number): Promise<GetLibraryResultsDto>;
}
