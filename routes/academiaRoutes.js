import express from 'express';
import { PrismaClient } from "@prisma/client";
import AcademiaController from '../Controller/academiasController.js';
import AcademiaRepositoryPrisma from '../repositories/academiaRepository.js';
import AcademiaService from '../services/academiaService.js';
import { verifyToken } from './authMiddleware.js';

const prisma = new PrismaClient();
const router = express.Router();

const academiaRepo = new AcademiaRepositoryPrisma(prisma);
const academiaService = new AcademiaService(academiaRepo);
const academiaController = new AcademiaController(academiaService);

router.post("/", verifyToken, academiaController.create);
router.get("/", verifyToken, academiaController.findAll);
router.get("/:id", verifyToken, academiaController.findById);
router.put("/:id", verifyToken, academiaController.update);
router.delete("/:id", verifyToken, academiaController.delete);

export default router;