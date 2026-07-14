import { Request, Response, NextFunction } from 'express'
import { ZodSchema } from 'zod'
import { sendError } from '@/utils/apiResponse'
import { HTTP_STATUS } from '@/constants'

export function validate(schema: ZodSchema) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse({
      body: req.body,
      query: req.query,
      params: req.params,
    })

    if (!result.success) {
      const formattedErrors = result.error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }))
      sendError(res, 'Validation failed', HTTP_STATUS.BAD_REQUEST, formattedErrors)
      return
    }

    req.body = result.data.body
    req.query = result.data.query
    req.params = result.data.params
    next()
  }
}
