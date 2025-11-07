"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.compareHash = exports.generateHash = void 0;
const bcrypt_1 = require("bcrypt");
const generateHash = (plainText, salt = parseInt(process.env.SALT || '8')) => {
    return (0, bcrypt_1.hashSync)(plainText, salt);
};
exports.generateHash = generateHash;
const compareHash = (plainText, hashValue) => {
    return (0, bcrypt_1.compareSync)(plainText, hashValue);
};
exports.compareHash = compareHash;
//# sourceMappingURL=hash.security.js.map