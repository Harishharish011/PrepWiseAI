import mongoose, { Schema, Model } from 'mongoose'
import { IReport } from '@/interfaces'

const reportSchema = new Schema<IReport>(
  {
    interviewId: {
      type: Schema.Types.ObjectId,
      ref: 'Interview',
      required: [true, 'Interview ID is required'],
      unique: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      index: true,
    },
    overallScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    technicalScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    communicationScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    confidenceScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    problemSolvingScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    timeManagementScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    behavioralScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    strengths: [{
      type: String,
    }],
    weaknesses: [{
      type: String,
    }],
    recommendations: [{
      type: String,
    }],
    hiringRecommendation: {
      type: String,
      enum: ['Strong Hire', 'Hire', 'Maybe', 'No Hire', 'Strong No Hire'],
      default: 'Maybe',
    },
    aiFeedback: {
      type: String,
      default: '',
    },
    categoryBreakdown: [{
      category: String,
      score: Number,
    }],
    improvementSuggestions: [{
      area: String,
      priority: String,
      impact: String,
    }],
    learningPath: [{
      type: String,
    }],
    totalDuration: {
      type: String,
      default: '0m 0s',
    },
    questionsAnswered: {
      type: Number,
      default: 0,
    },
    averageResponseTime: {
      type: String,
      default: '0m 0s',
    },
  },
  {
    timestamps: true,
  }
)

reportSchema.index({ userId: 1, createdAt: -1 })

const Report: Model<IReport> = mongoose.model<IReport>('Report', reportSchema)
export default Report
