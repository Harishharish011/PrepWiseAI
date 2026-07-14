import { IRefreshToken } from '@/interfaces';
declare class RefreshTokenRepository {
    findByToken(token: string): Promise<IRefreshToken | null>;
    create(userId: string, token: string, expiresAt: Date): Promise<IRefreshToken>;
    deleteByToken(token: string): Promise<boolean>;
    deleteByUser(userId: string): Promise<boolean>;
    deleteExpired(): Promise<number>;
}
declare const _default: RefreshTokenRepository;
export default _default;
//# sourceMappingURL=RefreshTokenRepository.d.ts.map