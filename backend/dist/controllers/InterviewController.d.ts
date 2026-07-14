import { Response } from 'express';
declare class InterviewController {
    startInterview: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
    sendMessage: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
    endInterview: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
    getHistory: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
    getInterview: (req: import("express").Request, res: Response, next: import("express").NextFunction) => void;
}
declare const _default: InterviewController;
export default _default;
//# sourceMappingURL=InterviewController.d.ts.map