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
exports.GetAccountResponseDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const swagger_examples_1 = require("../../common/constants/swagger-examples");
class GetAccountResponseDto {
    steamId;
    personaName;
    communityVisibilityState;
    profileUrl;
    avatar;
    avatarMedium;
    avatarFull;
    avatarHash;
    isLinked;
}
exports.GetAccountResponseDto = GetAccountResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.steamId),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "steamId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.personaName),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "personaName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.communityVisibilityState),
        type: Number
    }),
    __metadata("design:type", Number)
], GetAccountResponseDto.prototype, "communityVisibilityState", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.profileUrl),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "profileUrl", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.avatar),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "avatar", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.avatarMedium),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "avatarMedium", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.avatarFull),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "avatarFull", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.avatarHash),
        type: String
    }),
    __metadata("design:type", String)
], GetAccountResponseDto.prototype, "avatarHash", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: '',
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleSteamAccountInfos, (account) => account.isLinked),
        type: Boolean
    }),
    __metadata("design:type", Boolean)
], GetAccountResponseDto.prototype, "isLinked", void 0);
//# sourceMappingURL=get-account-response.dto.js.map