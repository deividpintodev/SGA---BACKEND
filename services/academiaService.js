import AppError from '../errors/AppError.js';

export default class AcademiaService {
    constructor(AcademiaRepository) {
        this.repo = AcademiaRepository;
    }

    create = async (data) => {
        const academia = await this.repo.create(data);
        return academia;
    }

    findAll = async () => {
        const academias = await this.repo.findAll();
        return academias;
    }

    getAcademiaById = async (id) => {
        const academia = await this.repo.findById(id);
        return academia;
    }

    deleteAcademia = async (id) => {
        const academia = await this.repo.delete(id);
        return academia;
    }

    updateAcademia = async (id, data) => {
        const academia = await this.repo.update(id, data);
        return academia;
    }
}