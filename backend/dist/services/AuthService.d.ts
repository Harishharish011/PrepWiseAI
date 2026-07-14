declare class AuthService {
    private generateAccessToken;
    private generateRefreshToken;
    private getRefreshTokenExpiry;
    register(data: {
        name: string;
        email: string;
        password: string;
    }): Promise<{
        user: import("../interfaces").IUser;
        accessToken: string;
        refreshToken: string;
    }>;
    login(data: {
        email: string;
        password: string;
    }): Promise<{
        user: import("../interfaces").IUser;
        accessToken: string;
        refreshToken: string;
    }>;
    logout(userId: string): Promise<void>;
    forgotPassword(email: string): Promise<void>;
    resetPassword(token: string, newPassword: string): Promise<void>;
    verifyEmail(token: string): Promise<void>;
    refreshToken(token: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    getMe(userId: string): Promise<import("../interfaces").IUser>;
}
declare const _default: AuthService;
export default _default;
//# sourceMappingURL=AuthService.d.ts.map