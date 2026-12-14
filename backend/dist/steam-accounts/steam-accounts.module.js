"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SteamAccountsModule = void 0;
const common_1 = require("@nestjs/common");
const steam_accounts_controller_1 = require("./steam-accounts.controller");
const steam_accounts_service_1 = require("./steam-accounts.service");
const steam_api_module_1 = require("../steam-api/steam-api.module");
let SteamAccountsModule = class SteamAccountsModule {
};
exports.SteamAccountsModule = SteamAccountsModule;
exports.SteamAccountsModule = SteamAccountsModule = __decorate([
    (0, common_1.Module)({
        controllers: [steam_accounts_controller_1.SteamAccountsController],
        providers: [steam_accounts_service_1.SteamAccountsService],
        imports: [steam_api_module_1.SteamApiModule]
    })
], SteamAccountsModule);
//# sourceMappingURL=steam-accounts.module.js.map