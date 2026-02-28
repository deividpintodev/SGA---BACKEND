import express from 'express';
import UserRepositoryPrisma from '../repositories/userRepository.js';
import UserService from '../services/userService.js';
import UserController from '../Controller/userController.js';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

const userRepo = new UserRepositoryPrisma(prisma);
const userService = new UserService(userRepo);
const userController = new UserController(userService);

router.post('/createUser', userController.create);
router.post('/login', userController.login);

export default router;