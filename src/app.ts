
import express from 'express';
import helmet from 'helmet';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { sessionMiddleware } from './config/session.js';
import authRoutes from './routes/auth.routes.js';

import healthRoutes from './routes/health.routes.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(sessionMiddleware);

app.use(express.static(path.join(__dirname, '../public')));

app.get('/', (req, res) => {
  res.render('home', {
    title: 'G12 Study Hub'
  });
});

app.use('/health', healthRoutes);
app.use('/auth', authRoutes);

app.use((req, res) => {
  res.status(404).send('Page Not Found');
});

export default app;
