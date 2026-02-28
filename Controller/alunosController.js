// src/controllers/AlunoController.js
export default class AlunoController {
  constructor(alunoService) {
    this.alunoService = alunoService;
  }

  create = async (req, res, next) => {
    try {
      const aluno = await this.alunoService.createAluno(req.body);
      res.status(201).json(aluno);
    } catch (err) {
      next(err);
    }
  };

  findAll = async (req, res, next) => {
    try {
      const alunos = await this.alunoService.getAlunos();
      res.json(alunos);
    } catch (err) {
      next(err);
    }
  };

  findById = async (req, res, next) => {
    try {
      const aluno = await this.alunoService.getAlunoById(req.params.id);
      res.json(aluno);
    } catch (err) {
      next(err);
    }
  };

  update = async (req, res, next) => {
    try {
      const aluno = await this.alunoService.updateAluno(req.params.id, req.body);
      res.json(aluno);
    } catch (err) {
      next(err);
    }
  };

  delete = async (req, res, next) => {
    try {
      await this.alunoService.deleteAluno(req.params.id);
      res.json({ message: 'Aluno removido' });
    } catch (err) {
      next(err);
    }
  };
}
