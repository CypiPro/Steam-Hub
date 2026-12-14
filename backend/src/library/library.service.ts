import { Injectable } from '@nestjs/common';
import { GetLibraryResultsDto, LibraryGameAccountData, LibraryGameSimple } from './dto/get-library-results.dto';
import { SteamApiService } from '../steam-api/steam-api.service';

@Injectable()
export class LibraryService {
    constructor(
        private readonly steamApi: SteamApiService,
    ) {}

  async getLibrary(
    steamIds: string[], 
    include_played_free_games: boolean, 
    include_family_licenses: boolean, 
    include_all_free_games: boolean,
    limit = 20,
    offset = 0
  ): Promise<GetLibraryResultsDto> {

    const accountLibraries = await Promise.all(
        steamIds.map(steamId =>
            this.steamApi.getOwnedGames(
                steamId,
                include_played_free_games,
                include_family_licenses,
                include_all_free_games
            )
        )
    );

    let combinedLibraryMap = new Map<number, LibraryGameSimple>();

    for (let i = 0; i < accountLibraries.length; i++) {
        const steamId = steamIds[i];
        const accountGames = accountLibraries[i].games ?? [];

      for (const addedGame of accountGames) {
        const existingGame = combinedLibraryMap.get(addedGame.appid);
        
        const playtimeCombined = (addedGame.playtime_forever ?? 0)
                               + (addedGame.playtime_disconnected ?? 0);

        const accountData: LibraryGameAccountData = {
            steam_id: steamId,
            playtime_combined: playtimeCombined,
            family_shared: addedGame.family_shared
          };

        if (existingGame) existingGame.account_specific_data.push(accountData);
        else 
          combinedLibraryMap.set(addedGame.appid, {
            appid: addedGame.appid,
            name: addedGame.name,
            app_icon: `https://cdn.cloudflare.steamstatic.com/steamcommunity/public/images/apps/${addedGame.appid}/${addedGame.img_icon_url}`,
            tile_image: `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${addedGame.appid}/library_600x900.jpg`,
            account_specific_data: [accountData]
          });
      }
    }

    const combinedLibrary = Array.from(combinedLibraryMap.values());
    
    const total = combinedLibrary.length;
    const paginatedGames = combinedLibrary.slice(offset, offset + limit);

    return {
      game_count: total,
      games: paginatedGames
    } satisfies GetLibraryResultsDto;
  }
}
