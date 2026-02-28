export default class PlanoRepositoryPrisma {
    constructor(prisma) {
        this.prisma = prisma;
    }

    create(plano) {
        return this.prisma.plano.create({ data: plano });
    }

    findAll() {
        return this.prisma.plano.findMany();
    }

    findById(id) {
        return this.prisma.plano.findUnique({ where: { id } });
    }

    delete(id) {
        return this.prisma.plano.delete({ where: { id } });
    }

    update(id, data) {
        return this.prisma.plano.update({ where: { id }, data });
    }

    
}