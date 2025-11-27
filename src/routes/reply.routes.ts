import { Router } from 'express';
import { replyTemplateHandler } from '../controllers/reply.controller';

const router = Router();

router.post('/reply-template', replyTemplateHandler);

export default router;
