import { openaiClient } from '../config/openai';
import { appConfig } from '../config/app';
import { AppError } from '../utils/errorHandler';
import { logger } from '../utils/logger';

const buildReplyPrompt = (context: string): string => {
  return [
    'You are an AI assistant that drafts professional reply email templates.',
    'Produce a structured template with greeting, acknowledgment, response, next steps, and closing.',
    'Keep the tone warm, confident, and concise.',
    'Context:',
    context,
  ].join('\n\n');
};

export const generateReplyTemplate = async (context: string): Promise<string> => {
  try {
    const response = await openaiClient.responses.create({
      model: appConfig.openai.model,
      input: buildReplyPrompt(context),
      temperature: 0.4,
    });

    const template = response.output_text;
    if (!template) {
      throw new AppError('Unable to generate reply template', 502);
    }

    return template.trim();
  } catch (error) {
    logger.error('Reply template generation failed', { error });
    throw AppError.from(error, 'Failed to generate reply template');
  }
};
