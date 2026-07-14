import Message from '@/models/Message'
import { IMessage } from '@/interfaces'

class MessageRepository {
  async findByInterview(interviewId: string): Promise<IMessage[]> {
    return Message.find({ interviewId }).sort({ timestamp: 1 })
  }

  async create(data: Partial<IMessage>): Promise<IMessage> {
    const message = new Message(data)
    return message.save()
  }

  async createMany(data: Partial<IMessage>[]): Promise<IMessage[]> {
    const result = await Message.insertMany(data as any[])
    return result as unknown as IMessage[]
  }

  async countByInterview(interviewId: string): Promise<number> {
    return Message.countDocuments({ interviewId })
  }

  async deleteByInterview(interviewId: string): Promise<boolean> {
    const result = await Message.deleteMany({ interviewId })
    return result.deletedCount > 0
  }
}

export default new MessageRepository()
