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
const mongoose_1 = __importStar(require("mongoose"));
const interviewSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required'],
        index: true,
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['Software Engineering', 'Product Management', 'Data Science', 'UX Design', 'DevOps', 'Behavioral'],
    },
    difficulty: {
        type: String,
        enum: ['Easy', 'Medium', 'Hard'],
        default: 'Medium',
    },
    interviewType: {
        type: String,
        enum: ['behavioral', 'technical', 'system-design', 'coding'],
        default: 'technical',
    },
    questionCount: {
        type: Number,
        required: [true, 'Question count is required'],
        min: 1,
        max: 20,
    },
    language: {
        type: String,
        default: 'English',
    },
    status: {
        type: String,
        enum: ['configuring', 'in-progress', 'completed', 'cancelled'],
        default: 'configuring',
    },
    startedAt: {
        type: Date,
    },
    completedAt: {
        type: Date,
    },
    elapsedSeconds: {
        type: Number,
        default: 0,
    },
    currentQuestionIndex: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});
interviewSchema.index({ userId: 1, createdAt: -1 });
interviewSchema.index({ userId: 1, status: 1 });
const Interview = mongoose_1.default.model('Interview', interviewSchema);
exports.default = Interview;
//# sourceMappingURL=Interview.js.map