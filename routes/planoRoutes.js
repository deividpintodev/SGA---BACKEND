import express from 'express';
import { PrismaClient } from "@prisma/client";
import PlanoController from '../Controller/planoController.js';
import PlanoRepository from '../repositories/planoRepository.js';
import PlanoService from '../services/planoService.js';
import { verifyToken } from './authMiddleware.js';

const prisma = new PrismaClient();
const router = express.Router();

const planoRepository = new PlanoRepository(prisma);
const planoService = new PlanoService(planoRepository);
const planoController = new PlanoController(planoService);

router.post("/", verifyToken, planoController.create);
router.get("/", verifyToken, planoController.findAll);
router.get("/:id", verifyToken, planoController.findById);
router.put("/:id", verifyToken, planoController.update);
router.delete("/:id", verifyToken, planoController.delete);

export default router;