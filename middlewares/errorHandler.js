import AppError from '../errors/AppError.js';

export default function errorHandler(err, req, res, next) {
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }

    if (err.code === 'P2002') {
        return res.status(409).json({ error: 'Conflito de dados únicos' });
    }

    return res.status(500).json({ error: 'Erro interno no servidor' });
}
