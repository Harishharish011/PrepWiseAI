import type { AiMessage } from '@/types';
declare class AiService {
    private apiKey;
    private model;
    private baseUrl;
    constructor();
    chat(messages: AiMessage[], options?: {
        temperature?: number;
        maxTokens?: number;
    }): Promise<string>;
    generateInterviewResponse(systemPrompt: string, conversationHistory: AiMessage[]): Promise<string>;
    generateReport(conversationHistory: AiMessage[], systemPrompt: string): Promise<string>;
}
declare const _default: AiService;
export default _default;
//# sourceMappingURL=AiService.d.ts.map