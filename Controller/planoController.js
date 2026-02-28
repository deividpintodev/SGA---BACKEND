export default class PlanoController {
    constructor(planoService) {
        this.planoService = planoService;
    }

    create = async (req, res) => {
        const { nome, preco, duracaoDias } = req.body;
        const plano = await this.planoService.create({ nome, preco, duracaoDias });
        return res.status(201).json(plano);
    }

    findAll = async (req, res) => {
        const planos = await this.planoService.findAll();
        return res.json(planos);
    }

    findById = async (req, res) => {
        const plano = await this.planoService.findById(req.params.id);
        return res.json(plano);
    }

    delete = async (req, res) => {
        const plano = await this.planoService.delete(req.params.id);
        return res.json(plano);
    }

    update = async (req, res) => {
        const plano = await this.planoService.update(req.params.id, req.body);
        return res.json(plano);
    }
}