"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
exports.validatePasswordStrength = validatePasswordStrength;
const bcrypt = __importStar(require("bcryptjs"));
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || "12", 10);
/**
 * Password Utilities
 * Handles password hashing, verification, and strength validation
 */
/**
 * Hash password using bcryptjs
 * Uses 12 salt rounds for security (configurable via BCRYPT_ROUNDS env var)
 */
async function hashPassword(password) {
    return bcrypt.hash(password, BCRYPT_ROUNDS);
}
/**
 * Verify password against hash
 */
async function verifyPassword(password, hash) {
    return bcrypt.compare(password, hash);
}
function validatePasswordStrength(password) {
    const feedback = [];
    let isValid = true;
    if (password.length < 8) {
        isValid = false;
        feedback.push("Password must be at least 8 characters long");
    }
    if (!/[A-Z]/.test(password)) {
        isValid = false;
        feedback.push("Password must contain at least one uppercase letter");
    }
    if (!/[a-z]/.test(password)) {
        isValid = false;
        feedback.push("Password must contain at least one lowercase letter");
    }
    if (!/[0-9]/.test(password)) {
        isValid = false;
        feedback.push("Password must contain at least one number");
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
        isValid = false;
        feedback.push("Password must contain at least one special character");
    }
    return { isValid, feedback };
}
//# sourceMappingURL=password.js.map