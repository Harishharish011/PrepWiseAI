"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectDatabase = exports.connectDatabase = exports.env = void 0;
var env_1 = require("./env");
Object.defineProperty(exports, "env", { enumerable: true, get: function () { return env_1.env; } });
var db_1 = require("./db");
Object.defineProperty(exports, "connectDatabase", { enumerable: true, get: function () { return db_1.connectDatabase; } });
Object.defineProperty(exports, "disconnectDatabase", { enumerable: true, get: function () { return db_1.disconnectDatabase; } });
//# sourceMappingURL=index.js.map