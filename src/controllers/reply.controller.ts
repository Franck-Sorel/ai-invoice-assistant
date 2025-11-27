import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { generateReplyTemplate } from '../services/reply.service';

const replySchema = z.object({
  context: z.string().min(1, 'context is required'),
});

export const replyTemplateHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const { context } = replySchema.parse(req.body);
    const template = await generateReplyTemplate(context);
    res.status(200).json({ template });
  } catch (error) {
    next(error);
  }
};
