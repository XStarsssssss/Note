
import app from './app.js';
import { env } from './config/env.js';

const server = app.listen(env.PORT, () => {
  console.log('================================');
  console.log('G12 Study Hub');
  console.log(`Server: http://localhost:${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
  console.log('================================');
});

process.on('SIGINT', () => {
  console.log('\nServer shutting down...');
  server.close(() => {
    process.exit(0);
  });
});
