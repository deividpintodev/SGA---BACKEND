import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export default class UserRepositoryPrisma {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async create({ login, password, admin }) {

        const hashedPassword = await bcrypt.hash(password, 10)

        return this.prisma.user.create({
            data: {
                login,
                password: hashedPassword,
                admin: admin ?? 0
            }
        });
    }

    async userExist(login) {
        return this.prisma.user.findFirst({
            where: { login }
        })
    }
    async findAll() {
        return this.prisma.user.findMany({});
    }

    async findById(id) {
        return this.prisma.user.findUnique({
            where: { id: Number(id) }
        });
    }

    async update(id, data) {
        return this.prisma.user.update({
            where: { id: Number(id) },
            data
        });
    }

    async delete(id) {
        return this.prisma.user.delete({ where: { id: Number(id) } });
    }
}
