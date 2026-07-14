import { IMessage } from '@/interfaces';
declare class MessageRepository {
    findByInterview(interviewId: string): Promise<IMessage[]>;
    create(data: Partial<IMessage>): Promise<IMessage>;
    createMany(data: Partial<IMessage>[]): Promise<IMessage[]>;
    countByInterview(interviewId: string): Promise<number>;
    deleteByInterview(interviewId: string): Promise<boolean>;
}
declare const _default: MessageRepository;
export default _default;
//# sourceMappingURL=MessageRepository.d.ts.map