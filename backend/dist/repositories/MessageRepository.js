"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const Message_1 = __importDefault(require("@/models/Message"));
class MessageRepository {
    async findByInterview(interviewId) {
        return Message_1.default.find({ interviewId }).sort({ timestamp: 1 });
    }
    async create(data) {
        const message = new Message_1.default(data);
        return message.save();
    }
    async createMany(data) {
        const result = await Message_1.default.insertMany(data);
        return result;
    }
    async countByInterview(interviewId) {
        return Message_1.default.countDocuments({ interviewId });
    }
    async deleteByInterview(interviewId) {
        const result = await Message_1.default.deleteMany({ interviewId });
        return result.deletedCount > 0;
    }
}
exports.default = new MessageRepository();
//# sourceMappingURL=MessageRepository.js.map