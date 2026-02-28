export default class AlunoRepositoryPrisma {
    constructor(prisma) {
        this.prisma = prisma;
    }

    async findContatoByEmailOrTelefone(email, telefone) {
        return this.prisma.contato.findFirst({
            where: { OR: [{ email }, { telCelular: telefone }] },
            select: { id: true }
        });
    }

    async createWithContato({ nome, idade, email, telefone, academiaId }) {
        return this.prisma.aluno.create({
            data: {
                nome,
                idade,
                contato: {
                    create: {
                        email,
                        telCelular: telefone
                    }
                },
                academia: { connect: { id: academiaId } }
            },
            include: { contato: true }
        });
    }

    async findAll() {
        return this.prisma.aluno.findMany({
            include: { contato: true },
            orderBy: { dataCadastro: 'desc' }
        });
    }

    async findById(id) {
        return this.prisma.aluno.findUnique({
            where: { id: Number(id) },
            include: { contato: true }
        });
    }

    async update(id, data) {
        return this.prisma.aluno.update({
            where: { id: Number(id) },
            data
        });
    }

    async delete(id) {
        return this.prisma.aluno.delete({ where: { id: Number(id) } });
    }
}
