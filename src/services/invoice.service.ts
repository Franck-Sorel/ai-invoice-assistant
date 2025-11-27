import { openaiClient } from '../config/openai';
import { appConfig } from '../config/app';
import { AppError } from '../utils/errorHandler';
import { logger } from '../utils/logger';

const buildInvoicePrompt = (text: string): string => {
  return [
    'Summarize this invoice into: totals, items, dates, sender, client, important notes.',
    'Return a concise JSON-like paragraph suitable for business stakeholders.',
    'Invoice text:',
    text,
  ].join('\n\n');
};

export const summarizeInvoice = async (text: string): Promise<string> => {
  try {
    const response = await openaiClient.responses.create({
      model: appConfig.openai.model,
      input: buildInvoicePrompt(text),
      temperature: 0.3,
    });

    const summary = response.output_text;
    if (!summary) {
      throw new AppError('Unable to generate invoice summary', 502);
    }

    return summary.trim();
  } catch (error) {
    logger.error('Invoice summarization failed', { error });
    throw AppError.from(error, 'Failed to summarize invoice');
  }
};
