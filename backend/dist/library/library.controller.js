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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibraryController = void 0;
const common_1 = require("@nestjs/common");
const library_service_1 = require("./library.service");
const swagger_1 = require("@nestjs/swagger");
const get_library_dto_1 = require("./dto/get-library.dto");
const get_library_results_dto_1 = require("./dto/get-library-results.dto");
const unauthorized_response_options_1 = require("../common/responses/unauthorized-response.options");
let LibraryController = class LibraryController {
    libraryService;
    constructor(libraryService) {
        this.libraryService = libraryService;
    }
    getLibrary(query) {
        return this.libraryService.getLibrary(query.steamIds, query.include_played_free_games, query.include_family_licenses, query.include_all_free_games, query.limit, query.offset);
    }
};
exports.LibraryController = LibraryController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({
        summary: "Get library matching query",
        description: "Retrieves the combined library of all provided steam accounts with parameters."
    }),
    (0, swagger_1.ApiOkResponse)({
        description: "Successfully retrieved the game library.",
        type: get_library_results_dto_1.GetLibraryResultsDto
    }),
    (0, swagger_1.ApiBadRequestResponse)({
        description: "Invalid query parameters."
    }),
    (0, swagger_1.ApiBadGatewayResponse)({
        description: ""
    }),
    (0, swagger_1.ApiUnauthorizedResponse)(unauthorized_response_options_1.UnauthorizedResponseOptions),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_library_dto_1.GetLibraryDto]),
    __metadata("design:returntype", void 0)
], LibraryController.prototype, "getLibrary", null);
exports.LibraryController = LibraryController = __decorate([
    (0, common_1.Controller)('library'),
    __metadata("design:paramtypes", [library_service_1.LibraryService])
], LibraryController);
//# sourceMappingURL=library.controller.js.map