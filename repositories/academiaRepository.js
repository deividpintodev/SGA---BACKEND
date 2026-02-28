export default class AcademiaRepositoryPrisma {
    constructor(prisma) {
        this.prisma = prisma;
    }
    
    async create(academia) {
        return this.prisma.academia.create({ data: academia });
    }

    async findAll() {
        return this.prisma.academia.findMany();
    }

    async findById(id) {
        return this.prisma.academia.findUnique({ where: { id: Number(id) } });
    }

    async delete(id) {
        return this.prisma.academia.delete({ where: { id: Number(id) } });
    }

    async update(id, data) {
        return this.prisma.academia.update({
            where: { id: Number(id) },
            data
        });
    }
}