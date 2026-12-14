"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SteamIdPipe = void 0;
const common_1 = require("@nestjs/common");
class SteamIdPipe {
    transform(value, metadata) {
        if (!/^\d{17}$/.test(value))
            throw new common_1.BadRequestException('SteamID64 must consist of exactly 17 digits');
        return value;
    }
}
exports.SteamIdPipe = SteamIdPipe;
//# sourceMappingURL=steam-id.pipe.js.map