import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Mail, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui'
import { authService } from '@/services/auth.service'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    try {
      await authService.forgotPassword(email)
      setSent(true)
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Failed to send reset email. Please try again.'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-warm-ivory flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <Link to="/login" className="flex items-center gap-2.5 mb-10">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold font-[Cormorant_Garamond]">
            <span className="text-gradient">PrepWise</span>
            <span className="text-surface-700"> AI</span>
          </span>
        </Link>

        {sent ? (
          <>
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-green-100 mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-surface-850 mb-2 font-[Cormorant_Garamond] text-center">Check Your Email</h1>
            <p className="text-surface-500 mb-8 text-center">
              We've sent a password reset link to <strong>{email}</strong>. Please check your inbox.
            </p>
            <Link to="/login" className="flex items-center justify-center gap-2 text-primary-600 hover:text-primary-700 font-medium">
              <ArrowLeft className="w-4 h-4" />
              Back to Sign In
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-bold text-surface-850 mb-2 font-[Cormorant_Garamond]">Reset Password</h1>
            <p className="text-surface-500 mb-8">Enter your email and we'll send you a reset link</p>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-surface-700">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex.morgan@gmail.com"
                    required
                    className="w-full h-12 pl-11 pr-4 rounded-xl bg-white/60 border border-warm-sand/40 text-surface-800 placeholder:text-surface-400 focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-300 transition-all duration-200"
                  />
                </div>
              </div>

              <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
                Send Reset Link
                <ArrowRight className="w-4 h-4" />
              </Button>
            </form>

            <p className="mt-8 text-center text-sm text-surface-500">
              Remember your password?{' '}
              <Link to="/login" className="font-medium text-primary-600 hover:text-primary-700 transition-colors">
                Sign in
              </Link>
            </p>
          </>
        )}
      </motion.div>
    </div>
  )
}
