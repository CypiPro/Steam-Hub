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
exports.PutAccountDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const swagger_examples_1 = require("../../common/constants/swagger-examples");
const class_validator_1 = require("class-validator");
class PutAccountDto {
    nameAlias;
    groupId;
}
exports.PutAccountDto = PutAccountDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "`nameAlias` to set in the update.",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleAliases),
        type: String
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(3, 50),
    __metadata("design:type", String)
], PutAccountDto.prototype, "nameAlias", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "`groupId` of the target account group after update.",
        examples: (0, swagger_examples_1.mapToSwaggerExamples)(swagger_examples_1.ExampleGroupIds),
        type: Number
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PutAccountDto.prototype, "groupId", void 0);
//# sourceMappingURL=put-account.dto.js.map