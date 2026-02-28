import express from 'express';
import { createFunc, deleteFunc, editFunc, getFunc, getProf } from '../Controller/funcionariosController.js'
import { verifyToken } from './authMiddleware.js';

const router = express.Router();

router.get('/getFunc', verifyToken, getFunc);
router.post('/createFunc', verifyToken, createFunc);
router.put('/editFunc/:id', verifyToken, editFunc);
router.delete('/:id', verifyToken, deleteFunc);
router.get('/getProf', verifyToken, getProf);

export default router;