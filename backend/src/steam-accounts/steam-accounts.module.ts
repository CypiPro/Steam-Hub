import { Module } from '@nestjs/common';
import { SteamAccountsController } from './steam-accounts.controller';
import { SteamAccountsService } from './steam-accounts.service';
import { SteamApiModule } from '../steam-api/steam-api.module';

@Module({
  controllers: [SteamAccountsController],
  providers: [SteamAccountsService],
  imports: [SteamApiModule]
})
export class SteamAccountsModule {}
