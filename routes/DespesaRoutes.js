import express from 'express';
import { createDespesa} from '../Controller/despesasController.js'
import { verifyToken } from './authMiddleware.js';
import { getDespesas } from '../Controller/despesasController.js';
import { getCategoriasDespesa } from '../Controller/despesasController.js';
import { createCatDespesa } from '../Controller/despesasController.js';

const router = express.Router();

router.post('/createDespesa', verifyToken, createDespesa);
router.get('/getDespesa', verifyToken, getDespesas);
router.get('/getCategoriasDespesa', verifyToken, getCategoriasDespesa);
router.post('/createCatDespesa', verifyToken, createCatDespesa);

export default router;