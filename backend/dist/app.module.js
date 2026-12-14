"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = exports.CACHE_ENTRY_TTL = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const steam_accounts_module_1 = require("./steam-accounts/steam-accounts.module");
const library_module_1 = require("./library/library.module");
const account_groups_module_1 = require("./account-groups/account-groups.module");
const users_service_1 = require("./users/users.service");
const users_controller_1 = require("./users/users.controller");
const users_module_1 = require("./users/users.module");
const auth_module_1 = require("./auth/auth.module");
const prisma_module_1 = require("./prisma/prisma.module");
const cache_manager_1 = require("@nestjs/cache-manager");
exports.CACHE_ENTRY_TTL = 10 * 60 * 1000;
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            cache_manager_1.CacheModule.register({
                isGlobal: true,
                ttl: exports.CACHE_ENTRY_TTL
            }),
            prisma_module_1.PrismaModule,
            steam_accounts_module_1.SteamAccountsModule, library_module_1.LibraryModule, account_groups_module_1.AccountGroupsModule, users_module_1.UsersModule, auth_module_1.AuthModule
        ],
        controllers: [app_controller_1.AppController, users_controller_1.UsersController],
        providers: [app_service_1.AppService, users_service_1.UsersService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map