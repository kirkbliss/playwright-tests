import { Router, Request, Response } from 'express';
import { requireAuth } from '../middleware/requireAuth';

const router = Router();

router.get('/dashboard', requireAuth, (req: Request, res: Response) => {
  res.render('dashboard', { username: (req.session as any).username });
});

export default router;
