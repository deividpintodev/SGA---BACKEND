import express from 'express';
import { PrismaClient } from "@prisma/client";
import AlunoController from '../Controller/alunosController.js';
import AlunoRepositoryPrisma from '../repositories/alunoRepository.js';
import AlunoService from '../services/alunoService.js';
import { verifyToken } from './authMiddleware.js';

const prisma = new PrismaClient();
const router = express.Router();

const alunoRepo = new AlunoRepositoryPrisma(prisma);
const alunoService = new AlunoService(alunoRepo);
const alunoController = new AlunoController(alunoService);

router.post("/", verifyToken, alunoController.create);
router.get("/", verifyToken, alunoController.findAll);
router.get("/:id", verifyToken, alunoController.findById);
router.put("/:id", verifyToken, alunoController.update);
router.delete("/:id", verifyToken, alunoController.delete);

export default router;