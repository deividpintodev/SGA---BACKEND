import express from 'express'
import {PrismaClient} from '@prisma/client'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'
import funcionarioRoutes from './routes/funcionarioRoutes.js'
import alunoRoutes  from './routes/alunoRoutes.js'
import DespesaRoutes  from './routes/DespesaRoutes.js'
import AcademiaRoutes  from './routes/academiaRoutes.js'
import PlanosRoutes  from './routes/planoRoutes.js'
import dotenv from 'dotenv';
dotenv.config();

const prisma = new PrismaClient()
const app = express()

app.use(express.json())
app.use(cors())

app.use('/api/user', userRoutes)
app.use('/api/funcionarios', funcionarioRoutes)
app.use('/api/alunos', alunoRoutes)
app.use('/api/despesas', DespesaRoutes)
app.use('/api/academias', AcademiaRoutes)
app.use('/api/planos', PlanosRoutes)

app.listen(3000)

