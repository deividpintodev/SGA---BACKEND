export default class PlanoService {
    constructor(planoRepository) {
        this.repo = planoRepository;
    }

    async create(data) {
        return this.repo.create(data);
    }

    async findAll() {
        return this.repo.findAll();
    }

    async findById(id) {
        return this.repo.findById(id);
    }

    async delete(id) {
        return this.repo.delete(id);
    }

    async update(id, data) {
        return this.repo.update(id, data);
    }
    
}