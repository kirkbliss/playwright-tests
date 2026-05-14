import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import fs from 'fs';
import path from 'path';

const router = Router();

interface User {
  id: number;
  username: string;
  password: string;
}

function loadUsers(): User[] {
  const file = path.join(__dirname, '../../data/users.json');
  return JSON.parse(fs.readFileSync(file, 'utf-8'));
}

router.get('/login', (req: Request, res: Response) => {
  if ((req.session as any).userId) return res.redirect('/dashboard');
  res.render('login', { error: null });
});

router.post('/login', async (req: Request, res: Response) => {
  const { username, password } = req.body;
  const users = loadUsers();
  const user = users.find((u) => u.username === username);

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.render('login', { error: 'Invalid username or password.' });
  }

  (req.session as any).userId = user.id;
  (req.session as any).username = user.username;
  res.redirect('/dashboard');
});

router.get('/logout', (req: Request, res: Response) => {
  req.session.destroy(() => {
    res.redirect('/login');
  });
});

export default router;
