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
const reportSchema = new mongoose_1.Schema({
    interviewId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'Interview',
        required: [true, 'Interview ID is required'],
        unique: true,
        index: true,
    },
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'User ID is required'],
        index: true,
    },
    overallScore: {
        type: Number,
        required: true,
        min: 0,
        max: 100,
    },
    technicalScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    communicationScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    confidenceScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    problemSolvingScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    timeManagementScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    behavioralScore: {
        type: Number,
        default: 0,
        min: 0,
        max: 100,
    },
    strengths: [{
            type: String,
        }],
    weaknesses: [{
            type: String,
        }],
    recommendations: [{
            type: String,
        }],
    hiringRecommendation: {
        type: String,
        enum: ['Strong Hire', 'Hire', 'Maybe', 'No Hire', 'Strong No Hire'],
        default: 'Maybe',
    },
    aiFeedback: {
        type: String,
        default: '',
    },
    categoryBreakdown: [{
            category: String,
            score: Number,
        }],
    improvementSuggestions: [{
            area: String,
            priority: String,
            impact: String,
        }],
    learningPath: [{
            type: String,
        }],
    totalDuration: {
        type: String,
        default: '0m 0s',
    },
    questionsAnswered: {
        type: Number,
        default: 0,
    },
    averageResponseTime: {
        type: String,
        default: '0m 0s',
    },
}, {
    timestamps: true,
});
reportSchema.index({ userId: 1, createdAt: -1 });
const Report = mongoose_1.default.model('Report', reportSchema);
exports.default = Report;
//# sourceMappingURL=Report.js.map