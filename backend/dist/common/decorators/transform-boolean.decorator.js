"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransformBoolean = TransformBoolean;
const class_transformer_1 = require("class-transformer");
function TransformBoolean() {
    return (0, class_transformer_1.Transform)(({ value }) => {
        if (value === 'true')
            return true;
        if (value === 'false')
            return false;
        return value;
    });
}
//# sourceMappingURL=transform-boolean.decorator.js.map