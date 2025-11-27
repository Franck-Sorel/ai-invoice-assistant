import type { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../utils/errorHandler';

// Mock extract invoice handler
export const extractInvoiceHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.file) {
      throw new AppError('File is required', 400);
    }

    // Mock response as per requirements
    const mockResponse = {
      amount: 123,
      client: 'Test Client',
      date: '2024-01-01',
    };

    res.status(200).json(mockResponse);
  } catch (error) {
    next(error);
  }
};

// Summarize schema validation
const summarizeSchema = z.object({
  text: z.string().min(1, 'text is required').optional(),
});

// Mock summarize handler
export const summarizeHandler = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    // Validate request body if text is provided
    if (req.body.text) {
      summarizeSchema.parse(req.body);
    }

    // Mock response as per requirements
    const mockSummary = 'This is a mock text summary of the invoice content.';

    res.status(200).json({ summary: mockSummary });
  } catch (error) {
    next(error);
  }
};
