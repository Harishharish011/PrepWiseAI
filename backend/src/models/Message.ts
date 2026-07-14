import mongoose, { Schema, Model } from 'mongoose'
import { IMessage } from '@/interfaces'

const messageSchema = new Schema<IMessage>(
  {
    interviewId: {
      type: Schema.Types.ObjectId,
      ref: 'Interview',
      required: [true, 'Interview ID is required'],
      index: true,
    },
    role: {
      type: String,
      enum: ['ai', 'user'],
      required: [true, 'Role is required'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: false,
  }
)

messageSchema.index({ interviewId: 1, timestamp: 1 })

const Message: Model<IMessage> = mongoose.model<IMessage>('Message', messageSchema)
export default Message
