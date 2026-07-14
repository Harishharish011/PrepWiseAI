import RefreshToken from '@/models/RefreshToken'
import { IRefreshToken } from '@/interfaces'

class RefreshTokenRepository {
  async findByToken(token: string): Promise<IRefreshToken | null> {
    return RefreshToken.findOne({ token })
  }

  async create(userId: string, token: string, expiresAt: Date): Promise<IRefreshToken> {
    const refreshToken = new RefreshToken({ userId, token, expiresAt })
    return refreshToken.save()
  }

  async deleteByToken(token: string): Promise<boolean> {
    const result = await RefreshToken.findOneAndDelete({ token })
    return !!result
  }

  async deleteByUser(userId: string): Promise<boolean> {
    const result = await RefreshToken.deleteMany({ userId })
    return result.deletedCount > 0
  }

  async deleteExpired(): Promise<number> {
    const result = await RefreshToken.deleteMany({
      expiresAt: { $lt: new Date() },
    })
    return result.deletedCount
  }
}

export default new RefreshTokenRepository()
