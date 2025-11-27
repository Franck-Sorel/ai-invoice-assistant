import OpenAI from 'openai';
import { appConfig } from './app';

export const openaiClient = new OpenAI({
  apiKey: appConfig.openai.apiKey,
});
