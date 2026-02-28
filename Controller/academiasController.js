export default class AcademiaController {
    constructor(academiaService){
        this.academiaService = academiaService;
    }

    create = async (req, res, next) => {
        try {
            const academia = await this.academiaService.create(req.body);
            res.status(201).json(academia);
        } catch (err) {
            next(err);
        }
    }

    findAll = async (req, res, next) => {
        try {
            const academias = await this.academiaService.findAll();
            res.json(academias);
        } catch (err) {
            next(err);
        }
    }

    findById = async (req, res, next) => {
        try {
            const academia = await this.academiaService.getAcademiaById(req.params.id);
            res.json(academia);
        } catch (err) {
            next(err);
        }
    }

    delete = async (req, res, next) => {
        try {
            const academia = await this.academiaService.deleteAcademia(req.params.id);
            res.json(academia);
        } catch (err) {
            next(err);
        }
    }

    update = async (req, res, next) => {
        try {
            const academia = await this.academiaService.updateAcademia(
                req.params.id,
                req.body
            );
            res.json(academia);
        } catch (err) {
            next(err);
        }
    }
}
