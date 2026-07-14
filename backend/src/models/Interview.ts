import mongoose, { Schema, Model } from 'mongoose'
import { IInterview } from '@/interfaces'

const interviewSchema = new Schema<IInterview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Software Engineering', 'Product Management', 'Data Science', 'UX Design', 'DevOps', 'Behavioral'],
    },
    difficulty: {
      type: String,
      enum: ['Easy', 'Medium', 'Hard'],
      default: 'Medium',
    },
    interviewType: {
      type: String,
      enum: ['behavioral', 'technical', 'system-design', 'coding'],
      default: 'technical',
    },
    questionCount: {
      type: Number,
      required: [true, 'Question count is required'],
      min: 1,
      max: 20,
    },
    language: {
      type: String,
      default: 'English',
    },
    status: {
      type: String,
      enum: ['configuring', 'in-progress', 'completed', 'cancelled'],
      default: 'configuring',
    },
    startedAt: {
      type: Date,
    },
    completedAt: {
      type: Date,
    },
    elapsedSeconds: {
      type: Number,
      default: 0,
    },
    currentQuestionIndex: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

interviewSchema.index({ userId: 1, createdAt: -1 })
interviewSchema.index({ userId: 1, status: 1 })

const Interview: Model<IInterview> = mongoose.model<IInterview>('Interview', interviewSchema)
export default Interview
