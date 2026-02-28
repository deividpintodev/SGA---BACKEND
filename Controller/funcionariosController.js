import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function getProf(req, res) {
  try {
    const profissoes = await prisma.profissao.findMany()
    res.status(200).json(profissoes)
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar profissões' })
  }
}
export async function getFunc(req, res) {
  try {
    let funcionarios = []

    if (Object.keys(req.query).length > 0) {
      funcionarios = await prisma.funcionario.findMany({
        include: {
          profissao: true
        },
        where: {
          name: req.query.name,
          age: req.query.age,
          email: req.query.email
        }
      })
    } else {

      funcionarios = await prisma.funcionario.findMany({
        include: {
          profissao: true
        }
      })
    }

    res.status(200).json(funcionarios)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Erro ao buscar funcionarios' })
  }
}
export async function createFunc(req, res) {

  await prisma.funcionario.create({
    data: {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
      profissaoId: req.body.profissaoId,
      userId: req.body.userId
    }
  })
  res.status(201).json(req.body)

}

export async function editFunc(req, res) {
  console.log(req)
  const id = parseInt(req.params.id)
  await prisma.funcionario.update({
    where: {
      id: id
    },
    data: {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age
    }
  })
  const funcionarios = await prisma.funcionario.findMany()

  res.status(201).json(req.body)

}

export async function deleteFunc(req, res) {

  await prisma.funcionario.delete({
    where: {
      id: parseInt(req.params.id)
    }
  })

  res.status(201).json({ message: ' Usuário deletado com sucesso! ' })
}