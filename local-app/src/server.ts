import express from 'express';
import session from 'express-session';
import path from 'path';
import fs from 'fs';
import authRouter from './routes/auth';
import dashboardRouter from './routes/dashboard';

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '../views'));

app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: 'playwright-poc-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 }, // 1 hour
}));

// API endpoints
app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/users', (_req, res) => {
  const usersFile = path.join(__dirname, '../data/users.json');
  const users = JSON.parse(fs.readFileSync(usersFile, 'utf-8'));
  res.json(users);
});

app.use(authRouter);
app.use(dashboardRouter);

app.get('/', (_req, res) => res.redirect('/login'));

app.listen(PORT, () => {
  console.log(`Local app running at http://localhost:${PORT}`);
});
