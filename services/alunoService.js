import AppError from '../errors/AppError.js';

export default class AlunoService {
    constructor(alunoRepository) {
        this.repo = alunoRepository;
    }

    async createAluno({ nome, email, idade, telefone, academiaId }) {
        if (!nome || !email || !idade || !telefone || !academiaId) {
            throw new AppError('Dados incompletos', 400);
        }
        
        const idadeNum = Number(idade);
        if (Number.isNaN(idadeNum)) throw new AppError('Idade inválida', 400);

        const contatoExistente = await this.repo.findContatoByEmailOrTelefone(email, telefone);
        if (contatoExistente) throw new AppError('E-mail ou Telefone já existem', 409);

        return this.repo.createWithContato({ nome, idade: idadeNum, email, telefone, academiaId });
    }

    async getAlunos() {
        return this.repo.findAll();
    }

    async getAlunoById(id) {
        const aluno = await this.repo.findById(id);
        if (!aluno) throw new AppError('Aluno não encontrado', 404);
        return aluno;
    }

    async updateAluno(id, data) {
        const updated = await this.repo.update(id, data);
        if (!updated) throw new AppError('Aluno não encontrado', 404);
        return updated;
    }

    async deleteAluno(id) {
        const removed = await this.repo.delete(id);
        if (!removed) throw new AppError('Aluno não encontrado', 404);
        return removed;
    }
}
