import { Module } from '@nestjs/common';
import { LibraryController } from './library.controller';
import { LibraryService } from './library.service';
import { SteamApiService } from '../steam-api/steam-api.service';

@Module({
  controllers: [LibraryController],
  providers: [LibraryService, SteamApiService]
})
export class LibraryModule {}
