import express from 'express';
import { createUser } from './userController.js';

const router = express.Router();

router.get('/add', createUser);
router.get('/profile', (req, res) => {
  res.json({ message: 'User profile endpoint' });
});

export default router;
