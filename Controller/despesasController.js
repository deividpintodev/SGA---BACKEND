import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function createDespesa(req, res) {
    try {
        console.log('Recebido:', req.body);

        const despesa = await prisma.despesa.create({
            data: {
                categoriaId: req.body.categoriaId,
                descricao: req.body.descricao,
                valor: parseInt(req.body.valor),
                data: req.body.data,
            }
        });

        console.log('despesa criado:', despesa);
        res.status(201).json(despesa);
    } catch (error) {
        console.error('Erro ao criar despesa:', error);
        res.status(500).json({ error: 'Erro ao criar despesa', detalhe: error.message });
    }
}

export async function getDespesas(req, res) {
    try {

        const allDespesas = await prisma.despesa.findMany()
        res.status(200).json(allDespesas)

    } catch (error) {

        res.status(500).json({ error: 'Erro ao buscar despesas' })

    }
}

export async function createCatDespesa(req, res) {
    try {
        console.log('Recebido:', req.body);

        const categoria = await prisma.categoria.create({
            data: {
                nome: req.body.nome
            }
        });

        console.log('categoria criada:', categoria);
        res.status(201).json(categoria);
    } catch (error) {
        console.error('Erro ao criar categoria:', error);
        res.status(500).json({ error: 'Erro ao criar categoria', detalhe: error.message });
    }
}

export async function getCategoriasDespesa(req, res) {
    try {

        const categorias = await prisma.categoria.findMany({
            orderBy: { nome: 'asc' }
        });

        res.json(categorias);

    } catch (error) {
        console.error('Erro ao buscar categorias de despesas:', error);
        res.status(500).json({ error: 'Erro ao buscar Categoria de despesas' })

    }
}
