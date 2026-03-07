import { Router } from 'express';
import exchangeSSOTokenAction from '@/controllers/internal/api/v1/sso/exchange-sso-token.js';

const router = Router();

router.post('/exchange', exchangeSSOTokenAction);

export default router;
