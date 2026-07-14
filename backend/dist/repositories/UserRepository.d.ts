import { IUser } from '@/interfaces';
declare class UserRepository {
    findById(id: string): Promise<IUser | null>;
    findByEmail(email: string): Promise<IUser | null>;
    findByEmailWithPassword(email: string): Promise<IUser | null>;
    findByVerificationToken(token: string): Promise<IUser | null>;
    findByResetPasswordToken(token: string): Promise<IUser | null>;
    create(data: Partial<IUser>): Promise<IUser>;
    update(id: string, data: Partial<IUser>): Promise<IUser | null>;
    delete(id: string): Promise<boolean>;
    exists(email: string): Promise<boolean>;
}
declare const _default: UserRepository;
export default _default;
//# sourceMappingURL=UserRepository.d.ts.map