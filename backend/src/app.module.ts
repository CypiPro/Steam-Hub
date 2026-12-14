import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SteamAccountsModule } from './steam-accounts/steam-accounts.module';
import { LibraryModule } from './library/library.module';
import { AccountGroupsModule } from './account-groups/account-groups.module';
import { UsersService } from './users/users.service';
import { UsersController } from './users/users.controller';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { CacheModule } from '@nestjs/cache-manager'

export const CACHE_ENTRY_TTL = 10 * 60 * 1000;

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    CacheModule.register({
      isGlobal: true,
      ttl: CACHE_ENTRY_TTL
    }),
    PrismaModule,
    SteamAccountsModule, LibraryModule, AccountGroupsModule, UsersModule, AuthModule],
  controllers: [AppController, UsersController],
  providers: [AppService, UsersService],
})
export class AppModule {}
