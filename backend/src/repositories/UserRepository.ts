import User from '@/models/User'
import { IUser } from '@/interfaces'

class UserRepository {
  async findById(id: string): Promise<IUser | null> {
    return User.findById(id)
  }

  async findByEmail(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase() })
  }

  async findByEmailWithPassword(email: string): Promise<IUser | null> {
    return User.findOne({ email: email.toLowerCase() }).select('+password')
  }

  async findByVerificationToken(token: string): Promise<IUser | null> {
    return User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() },
    }).select('+verificationToken +verificationTokenExpires')
  }

  async findByResetPasswordToken(token: string): Promise<IUser | null> {
    return User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    }).select('+resetPasswordToken +resetPasswordExpires')
  }

  async create(data: Partial<IUser>): Promise<IUser> {
    const user = new User(data)
    return user.save()
  }

  async update(id: string, data: Partial<IUser>): Promise<IUser | null> {
    return User.findByIdAndUpdate(id, data, { new: true, runValidators: true })
  }

  async delete(id: string): Promise<boolean> {
    const result = await User.findByIdAndDelete(id)
    return !!result
  }

  async exists(email: string): Promise<boolean> {
    const user = await User.findOne({ email: email.toLowerCase() })
    return !!user
  }
}

export default new UserRepository()
