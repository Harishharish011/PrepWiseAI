"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@/config");
const AppError_1 = require("@/utils/AppError");
const constants_1 = require("@/constants");
class AiService {
    apiKey;
    model;
    baseUrl = 'https://openrouter.ai/api/v1';
    constructor() {
        this.apiKey = config_1.env.OPENROUTER_API_KEY;
        this.model = config_1.env.OPENROUTER_MODEL;
    }
    async chat(messages, options = {}) {
        const { temperature = 0.7, maxTokens = 1024 } = options;
        try {
            const response = await fetch(`${this.baseUrl}/chat/completions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${this.apiKey}`,
                    'HTTP-Referer': config_1.env.FRONTEND_URL,
                    'X-Title': 'PrepWise AI',
                },
                body: JSON.stringify({
                    model: this.model,
                    messages,
                    temperature,
                    max_tokens: maxTokens,
                }),
            });
            if (!response.ok) {
                const errorBody = await response.text();
                console.error('[AI] OpenRouter API error:', response.status, errorBody);
                throw new AppError_1.AppError('AI service temporarily unavailable', constants_1.HTTP_STATUS.INTERNAL_ERROR);
            }
            const data = await response.json();
            if (!data.choices || data.choices.length === 0) {
                throw new AppError_1.AppError('No response from AI', constants_1.HTTP_STATUS.INTERNAL_ERROR);
            }
            return data.choices[0].message.content;
        }
        catch (error) {
            if (error instanceof AppError_1.AppError)
                throw error;
            console.error('[AI] Error calling OpenRouter:', error);
            throw new AppError_1.AppError('AI service temporarily unavailable', constants_1.HTTP_STATUS.INTERNAL_ERROR);
        }
    }
    async generateInterviewResponse(systemPrompt, conversationHistory) {
        const messages = [
            { role: 'system', content: systemPrompt },
            ...conversationHistory,
        ];
        return this.chat(messages, { temperature: 0.8, maxTokens: 1024 });
    }
    async generateReport(conversationHistory, systemPrompt) {
        const messages = [
            { role: 'system', content: systemPrompt },
            ...conversationHistory,
            { role: 'user', content: 'Please generate my final interview report now.' },
        ];
        return this.chat(messages, { temperature: 0.6, maxTokens: 2048 });
    }
}
exports.default = new AiService();
//# sourceMappingURL=AiService.js.map