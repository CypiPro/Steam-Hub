"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetLibraryResultsDto = exports.LibraryGameSimple = exports.LibraryGameAccountData = void 0;
const swagger_1 = require("@nestjs/swagger");
const swagger_examples_1 = require("../../common/constants/swagger-examples");
class LibraryGameAccountData {
    steam_id;
    playtime_combined;
    family_shared;
}
exports.LibraryGameAccountData = LibraryGameAccountData;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "SteamID64 of the account from which this game can be accessed.",
        example: swagger_examples_1.ExampleSteamIds.primary.value
    }),
    __metadata("design:type", String)
], LibraryGameAccountData.prototype, "steam_id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Combined playtime for this game on this Steam account, in minutes.",
        example: 11
    }),
    __metadata("design:type", Number)
], LibraryGameAccountData.prototype, "playtime_combined", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Indicates whether this game is accessed through family sharing. May be omitted when `false`.",
        example: false
    }),
    __metadata("design:type", Boolean)
], LibraryGameAccountData.prototype, "family_shared", void 0);
class LibraryGameSimple {
    appid;
    name;
    tile_image;
    app_icon;
    account_specific_data;
}
exports.LibraryGameSimple = LibraryGameSimple;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Steam application `appid`.",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleApps, (app) => app.appid)
    }),
    __metadata("design:type", Number)
], LibraryGameSimple.prototype, "appid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Steam application `name`.",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleApps, (app) => app.name)
    }),
    __metadata("design:type", String)
], LibraryGameSimple.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link to the application library tile image",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleApps, (app) => app.tile_image)
    }),
    __metadata("design:type", String)
], LibraryGameSimple.prototype, "tile_image", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Link to the application library app icon",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleApps, (app) => app.app_icon)
    }),
    __metadata("design:type", String)
], LibraryGameSimple.prototype, "app_icon", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "List of account specific data entries for the accounts this game can be accessed from"
    }),
    __metadata("design:type", Array)
], LibraryGameSimple.prototype, "account_specific_data", void 0);
class GetLibraryResultsDto {
    game_count;
    games;
}
exports.GetLibraryResultsDto = GetLibraryResultsDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "Total number of games matching the request.",
        example: swagger_examples_1.ExampleAppList.game_count
    }),
    __metadata("design:type", Number)
], GetLibraryResultsDto.prototype, "game_count", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: "List of games returned by the request.",
        example: swagger_examples_1.ExampleAppList.games
    }),
    __metadata("design:type", Array)
], GetLibraryResultsDto.prototype, "games", void 0);
//# sourceMappingURL=get-library-results.dto.js.map