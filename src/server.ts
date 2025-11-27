import app from './app';
import { appConfig } from './config/app';
import { logger } from './utils/logger';

const server = app.listen(appConfig.port, () => {
  logger.info(`Server running on port ${appConfig.port}`);
});

const shutdown = () => {
  logger.info('Shutting down gracefully');
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

export default server;
