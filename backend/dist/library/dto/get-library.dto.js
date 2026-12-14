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
exports.GetLibraryDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const transform_boolean_decorator_1 = require("../../common/decorators/transform-boolean.decorator");
const swagger_examples_1 = require("../../common/constants/swagger-examples");
const class_transformer_1 = require("class-transformer");
class GetLibraryDto {
    steamIds;
    include_family_licenses = true;
    include_played_free_games = true;
    include_all_free_games = true;
    limit = 36;
    offset = 0;
}
exports.GetLibraryDto = GetLibraryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "SteamId list defining which accounts games to include in the results.",
        example: swagger_examples_1.ExampleSteamIdList,
        type: [String]
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Transform)(({ value }) => {
        if (typeof value === 'string') {
            return [value];
        }
        return value;
    }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayNotEmpty)(),
    (0, class_validator_1.IsString)({ each: true }),
    (0, class_validator_1.Matches)(/^\d{17}$/, { each: true }),
    __metadata("design:type", Array)
], GetLibraryDto.prototype, "steamIds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Whether to include games accessed through family sharing. Such games are marked with `family_shared` in the corresponding account-specific data. Defaults to true.",
        type: Boolean
    }),
    (0, class_validator_1.IsOptional)(),
    (0, transform_boolean_decorator_1.TransformBoolean)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetLibraryDto.prototype, "include_family_licenses", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Whether to include free games the player has played. Defaults to true.",
        type: Boolean
    }),
    (0, class_validator_1.IsOptional)(),
    (0, transform_boolean_decorator_1.TransformBoolean)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetLibraryDto.prototype, "include_played_free_games", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Whether to include all free games, including unplayed ones. Defaults to true.",
        type: Boolean
    }),
    (0, class_validator_1.IsOptional)(),
    (0, transform_boolean_decorator_1.TransformBoolean)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], GetLibraryDto.prototype, "include_all_free_games", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Maximum number of unique games to return on one page. Must be between 6 and 72. Defaults to 36.",
        minimum: 6,
        maximum: 150,
        default: 36,
        example: 36
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(6),
    (0, class_validator_1.Max)(150),
    __metadata("design:type", Number)
], GetLibraryDto.prototype, "limit", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Number of unique games to skip before returning the requested page. Must be a non-negative integer. Defaults to 0.",
        minimum: 0,
        default: 0
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], GetLibraryDto.prototype, "offset", void 0);
//# sourceMappingURL=get-library.dto.js.map