export declare const requestLogger: (req: import("http").IncomingMessage, res: import("http").ServerResponse<import("http").IncomingMessage>, callback: (err?: Error) => void) => void;
export declare function logError(error: Error, context?: string): void;
export declare function logInfo(message: string, context?: string): void;
//# sourceMappingURL=logger.d.ts.map