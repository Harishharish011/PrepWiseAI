"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validate = validate;
const apiResponse_1 = require("@/utils/apiResponse");
const constants_1 = require("@/constants");
function validate(schema) {
    return (req, res, next) => {
        const result = schema.safeParse({
            body: req.body,
            query: req.query,
            params: req.params,
        });
        if (!result.success) {
            const formattedErrors = result.error.errors.map((err) => ({
                field: err.path.join('.'),
                message: err.message,
            }));
            (0, apiResponse_1.sendError)(res, 'Validation failed', constants_1.HTTP_STATUS.BAD_REQUEST, formattedErrors);
            return;
        }
        req.body = result.data.body;
        req.query = result.data.query;
        req.params = result.data.params;
        next();
    };
}
//# sourceMappingURL=validate.js.map