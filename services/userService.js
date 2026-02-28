import AppError from '../errors/AppError.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default class UserService {
    constructor(UserRepository) {
        this.repo = UserRepository;
    }

    async createUser(login, password, admin) {
        if (!login || !password ) {
            throw new AppError('Dados incompletos', 400);
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        userExist = await this.repo.userExist(login);

        if (userExist) {
            throw new AppError('Usuário já existe!', 400);
        }

        return this.repo.create({ login, hashedPassword, admin });
    }

    async login(login, password) {
       
        const user = await this.repo.userExist(login);
        
        if (!user) {
            throw new AppError('Usuário não encontrado', 404);
        }

        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            throw new AppError('Credenciais inválidas', 401);
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: '500min'
        })

        return { token, userId: user.id };
    }
}
